import React from 'react'
import { Sparkles, Zap, Clock, Target, ArrowRight, Volume2, ShieldCheck, CheckCircle } from 'lucide-react'
import Mascot from './Mascot'

export default function LessonIntroView({ lesson, worldName, onStart, onExit, soundEngine }) {
  if (!lesson) return null

  const handleSpeak = () => {
    soundEngine.playClick()
    const textToSpeak = `${lesson.title}. ${lesson.description || 'Learn key financial concepts.'} Learning objectives: ${(lesson.objectives || []).join('. ')}`
    soundEngine.speak(textToSpeak)
  }

  const objectives = lesson.objectives || [
    'Understand fundamental financial terminology and practical applications',
    'Evaluate real-world scenarios and avoid common predatory pitfalls',
    'Test your knowledge with scenario-based practice questions'
  ]

  return (
    <div className="lesson-intro-card">
      <div className="intro-badge-row">
        <span className="intro-badge badge-world">🌍 {worldName || 'Financial Literacy'}</span>
        <span className="intro-badge badge-difficulty">⚡ {lesson.difficulty || 'Beginner'}</span>
        <span className="intro-badge badge-duration"><Clock size={14} /> {lesson.duration || '4 mins'}</span>
      </div>

      <div style={{ margin: '14px 0' }}>
        <Mascot mood="encouraging" size={110} />
      </div>

      <h1 className="intro-title">{lesson.title}</h1>
      <p className="intro-desc">{lesson.description || 'Master practical money rules with interactive flashcards, video lessons, and real-world quizzes.'}</p>

      {/* Audio narration button */}
      <div style={{ marginBottom: 20 }}>
        <button
          className="header-icon-btn"
          style={{ width: 'auto', padding: '8px 16px', display: 'inline-flex', gap: 8, margin: '0 auto' }}
          onClick={handleSpeak}
          title="Listen to lesson overview"
        >
          <Volume2 size={18} color="#58cc02" />
          <span style={{ fontSize: 13, fontWeight: 800, color: '#334155' }}>Listen Overview</span>
        </button>
      </div>

      {/* Learning Objectives */}
      <div className="intro-objectives-box">
        <h4><Target size={18} color="#2563eb" /> Learning Objectives:</h4>
        <ul className="intro-objectives-list">
          {objectives.map((obj, i) => (
            <li key={i}>
              <CheckCircle size={16} color="#16a34a" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Rewards Grid */}
      <div className="intro-rewards-grid">
        <div className="intro-reward-card">
          <Zap size={28} color="#f59e0b" fill="#f59e0b" />
          <div>
            <strong>+{lesson.xpReward || 50} XP</strong>
            <small>Knowledge Reward</small>
          </div>
        </div>
        <div className="intro-reward-card">
          <Sparkles size={28} color="#eab308" fill="#eab308" />
          <div>
            <strong>+{lesson.gemReward || 20} Gems</strong>
            <small>Treasury Bonus</small>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: 14 }}>
        <button
          className="duo-btn duo-btn-secondary"
          style={{ flex: 1 }}
          onClick={() => {
            soundEngine.playClick()
            onExit()
          }}
        >
          Back to Path
        </button>
        <button
          className="duo-btn duo-btn-primary"
          style={{ flex: 2 }}
          onClick={() => {
            soundEngine.playClick()
            onStart()
          }}
        >
          Start Lesson <ArrowRight size={20} />
        </button>
      </div>
    </div>
  )
}
