import React, { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import DuolingoPath from './components/DuolingoPath'
import LessonIntroView from './components/LessonIntroView'
import FlashcardsView from './components/FlashcardsView'
import VideoSceneView from './components/VideoSceneView'
import PracticeActivityView from './components/PracticeActivityView'
import QuizEngine from './components/QuizEngine'
import Calculators from './components/Calculators'
import FinanceTutor from './components/FinanceTutor'
import LeaderboardView from './components/LeaderboardView'
import ShopView from './components/ShopView'
import QuestsView from './components/QuestsView'
import SourceRegistry from './components/SourceRegistry'
import Mascot from './components/Mascot'

import { CURRICULUM } from './data/curriculum'
import { getSmartRecommendation } from './services/mlEngine'
import { soundEngine } from './services/soundEngine'
import { supabaseService } from './services/supabaseClient'
import { User, Flame, Sparkles, Heart, Trophy, BookOpen, ShieldCheck, Play } from 'lucide-react'

const STORAGE_KEY = 'finquest_duolingo_v2026'

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    console.error('Failed to load storage state:', e)
  }
  return {
    xp: 250,
    gems: 120,
    hearts: 5,
    streak: 4,
    completed: ['What is Money?'],
    quizStats: {},
    outfit: 'default',
    muted: false,
    name: 'Financial Learner',
    email: 'learner@finquest.app'
  }
}

export default function App() {
  const initial = loadSavedState()

  // State
  const [activeTab, setActiveTab] = useState('learn')
  const [currentWorld, setCurrentWorld] = useState('Money Basics')
  const [activeLesson, setActiveLesson] = useState(null)
  const [lessonMode, setLessonMode] = useState(null) // 'flashcards' | 'story' | 'quiz'

  // User Stats
  const [xp, setXp] = useState(initial.xp ?? 250)
  const [gems, setGems] = useState(initial.gems ?? 120)
  const [hearts, setHearts] = useState(initial.hearts ?? 5)
  const [streak, setStreak] = useState(initial.streak ?? 4)
  const [completed, setCompleted] = useState(initial.completed ?? ['What is Money?'])
  const [quizStats, setQuizStats] = useState(initial.quizStats ?? {})
  const [outfit, setOutfit] = useState(initial.outfit ?? 'default')
  const [muted, setMuted] = useState(initial.muted ?? false)
  const [userName, setUserName] = useState(initial.name ?? 'Financial Learner')

  // Modals & UI
  const [sourcesOpen, setSourcesOpen] = useState(false)

  // Save State Effect
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        xp,
        gems,
        hearts,
        streak,
        completed,
        quizStats,
        outfit,
        muted,
        name: userName
      })
    )
  }, [xp, gems, hearts, streak, completed, quizStats, outfit, muted, userName])

  // ML Smart Recommendation
  const smartRec = getSmartRecommendation({ completed, quizStats, streak }, CURRICULUM)

  // Toggle Audio Mute
  const handleToggleMute = () => {
    const nowMuted = soundEngine.toggleMute()
    setMuted(nowMuted)
    return nowMuted
  }

  // Start Lesson Handler - Mandatory: Always begins at Step 1 Intro!
  const handleStartLesson = (title) => {
    // Find lesson in curriculum
    let foundLesson = null
    Object.values(CURRICULUM).forEach(w => {
      const match = w.lessons.find(l => l.title === title)
      if (match) foundLesson = match
    })

    if (!foundLesson) return

    setActiveLesson(foundLesson)
    setLessonMode('intro') // Step 1: Lesson Introduction!
  }

  // Quiz Finish Handler
  const handleFinishQuiz = (results) => {
    // Award rewards
    setXp(prev => prev + results.xp)
    setGems(prev => prev + results.gems)

    // Mark completed if not already completed
    if (activeLesson && !completed.includes(activeLesson.title)) {
      setCompleted(prev => [...prev, activeLesson.title])
    }

    // Update Quiz Stats
    if (activeLesson) {
      setQuizStats(prev => ({
        ...prev,
        [activeLesson.title]: {
          attempts: (prev[activeLesson.title]?.attempts || 0) + 1,
          correct: (prev[activeLesson.title]?.correct || 0) + results.score,
          total: results.total
        }
      }))
    }

    // Also notify cloud persistence
    supabaseService.recordQuizAttempt({
      lesson_title: activeLesson?.title,
      world_name: currentWorld,
      score: results.score,
      total_questions: results.total,
      accuracy_pct: Math.round((results.score / results.total) * 100),
      xp_awarded: results.xp,
      gems_awarded: results.gems
    })

    setActiveLesson(null)
    setLessonMode(null)
  }

  // Heart Lose Handler
  const handleLoseHeart = () => {
    setHearts(prev => {
      const next = Math.max(0, prev - 1)
      if (next === 0) {
        // Refill alert or notify
      }
      return next
    })
  }

  // Shop Buy Handler
  const handleBuyItem = (item) => {
    if (gems < item.price) return

    setGems(prev => prev - item.price)

    if (item.type === 'hearts') {
      setHearts(5)
    } else if (item.type === 'outfit') {
      setOutfit(item.id)
    } else if (item.type === 'freeze') {
      setStreak(prev => prev + 1)
    }
  }

  // Active Lesson View Render - Full 5-Step Teaching Loop
  if (activeLesson && lessonMode) {
    return (
      <div className="main-content-area" style={{ marginLeft: 'auto', marginRight: 'auto', maxWidth: 800 }}>
        {lessonMode === 'intro' && (
          <LessonIntroView
            lesson={activeLesson}
            worldName={currentWorld}
            onStart={() => setLessonMode('flashcards')}
            onExit={() => {
              setActiveLesson(null)
              setLessonMode(null)
            }}
            soundEngine={soundEngine}
          />
        )}

        {lessonMode === 'flashcards' && (
          <FlashcardsView
            lessonTitle={activeLesson.title}
            flashcards={activeLesson.flashcards}
            onComplete={() => setLessonMode('video')}
            onExit={() => {
              setActiveLesson(null)
              setLessonMode(null)
            }}
            soundEngine={soundEngine}
          />
        )}

        {lessonMode === 'video' && (
          <VideoSceneView
            lessonTitle={activeLesson.title}
            videoScene={activeLesson.videoScene}
            videoScenes={activeLesson.videoScenes}
            onComplete={() => setLessonMode('practice')}
            onExit={() => {
              setActiveLesson(null)
              setLessonMode(null)
            }}
            soundEngine={soundEngine}
          />
        )}

        {lessonMode === 'practice' && (
          <PracticeActivityView
            lesson={activeLesson}
            onComplete={() => setLessonMode('quiz')}
            soundEngine={soundEngine}
          />
        )}

        {lessonMode === 'quiz' && (
          <QuizEngine
            lessonTitle={activeLesson.title}
            questions={activeLesson.questions}
            hearts={hearts}
            onLoseHeart={handleLoseHeart}
            onFinishQuiz={handleFinishQuiz}
            onExit={() => {
              setActiveLesson(null)
              setLessonMode(null)
            }}
            soundEngine={soundEngine}
          />
        )}
      </div>
    )
  }

  return (
    <div className="app-layout">
      {/* Navigation Header & Sidebar */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentWorld={currentWorld}
        setCurrentWorld={setCurrentWorld}
        worldsList={Object.keys(CURRICULUM)}
        xp={xp}
        gems={gems}
        hearts={hearts}
        streak={streak}
        muted={muted}
        onToggleMute={handleToggleMute}
        onOpenSources={() => setSourcesOpen(true)}
        soundEngine={soundEngine}
      />

      {/* Main Content Area */}
      <main className="main-content-area">
        {activeTab === 'learn' && (
          <DuolingoPath
            currentWorld={currentWorld}
            worldsData={CURRICULUM}
            completedLessons={completed}
            onSelectLesson={handleStartLesson}
            onOpenWorld={(worldTitle) => setSourcesOpen(true)}
            smartRecommendation={smartRec}
            soundEngine={soundEngine}
          />
        )}

        {activeTab === 'calculators' && <Calculators soundEngine={soundEngine} />}

        {activeTab === 'tutor' && <FinanceTutor soundEngine={soundEngine} />}

        {activeTab === 'leaderboard' && (
          <LeaderboardView userXp={xp} userStreak={streak} userName={userName} />
        )}

        {activeTab === 'quests' && (
          <QuestsView
            completedLessonsCount={completed.length}
            completedLessons={completed}
            quizStats={quizStats}
            userStreak={streak}
            soundEngine={soundEngine}
          />
        )}

        {activeTab === 'shop' && (
          <ShopView
            gems={gems}
            hearts={hearts}
            activeOutfit={outfit}
            onBuyItem={handleBuyItem}
            soundEngine={soundEngine}
          />
        )}

        {activeTab === 'profile' && (
          <div className="profile-wrapper" style={{ background: '#fff', border: '2px solid #e5e5e5', borderRadius: 24, padding: 30 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
              <Mascot mood="celebrate" size={100} outfit={outfit} />
              <div>
                <h2>{userName}</h2>
                <p style={{ color: '#777' }}>Financial Knowledge Explorer</p>
                <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
                  <span className="stat-pill"><Flame size={18} color="#ff9600" fill="#ff9600" /> {streak} Days</span>
                  <span className="stat-pill"><Sparkles size={18} color="#ffc800" fill="#ffc800" /> {xp} XP</span>
                </div>
              </div>
            </div>

            <h3 style={{ marginBottom: 14 }}>Completed Quests ({completed.length})</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {completed.map(title => (
                <span key={title} style={{ background: '#eafaf1', border: '1.5px solid #58cc02', color: '#1e5200', padding: '6px 14px', borderRadius: 12, fontWeight: 800, fontSize: 13 }}>
                  ✓ {title}
                </span>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Regulatory Source Registry Modal */}
      <SourceRegistry isOpen={sourcesOpen} onClose={() => setSourcesOpen(false)} />
    </div>
  )
}
