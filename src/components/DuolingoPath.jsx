import React from 'react'
import { Play, Lock, Check, Crown, Gift, Star, BookOpen, Volume2 } from 'lucide-react'
import Mascot from './Mascot'

export default function DuolingoPath({
  currentWorld,
  worldsData,
  completedLessons = [],
  onSelectLesson,
  onOpenWorld,
  smartRecommendation,
  soundEngine
}) {
  const world = worldsData[currentWorld]
  if (!world) return null

  // Calculate sine-wave offset X for snake path
  const getOffset = (index) => {
    const offsets = [0, 45, 80, 45, 0, -45, -80, -45]
    return offsets[index % offsets.length]
  }

  const lessons = world.lessons

  return (
    <div className="duo-path-wrapper">
      {/* World Unit Banner */}
      <div className="unit-header-card" style={{ backgroundColor: world.color }}>
        <div className="unit-header-info">
          <div className="unit-subtitle">{world.source}</div>
          <h2 className="unit-title">{world.title}</h2>
          <p className="unit-desc">{world.description}</p>
        </div>
        <button className="unit-guide-btn" onClick={() => onOpenWorld(world.title)}>
          <BookOpen size={18} /> Guidebook
        </button>
      </div>

      {/* Smart Recommendation Card */}
      {smartRecommendation && (
        <div className="smart-rec-card">
          <div className="rec-badge">{smartRecommendation.badge}</div>
          <div className="rec-content">
            <Mascot mood="excited" size={55} />
            <div className="rec-text">
              <h4>{smartRecommendation.lesson.title}</h4>
              <p>{smartRecommendation.reason}</p>
            </div>
            <button
              className="rec-start-btn"
              onClick={() => {
                soundEngine.playClick()
                onSelectLesson(smartRecommendation.lesson.title)
              }}
            >
              <Play size={18} fill="#fff" /> Start
            </button>
          </div>
        </div>
      )}

      {/* Vertical Duolingo Snake Path */}
      <div className="snake-path-container">
        {lessons.map((lesson, idx) => {
          const isCompleted = completedLessons.includes(lesson.title)
          // Unlocked if previous lesson completed or first lesson in world
          const isUnlocked = idx === 0 || completedLessons.includes(lessons[idx - 1]?.title)
          const isNextTarget = isUnlocked && !isCompleted
          const offsetX = getOffset(idx)

          return (
            <div key={lesson.id} className="path-node-row" style={{ transform: `translateX(${offsetX}px)` }}>
              {/* Active Mascot Floating next to current target node */}
              {isNextTarget && (
                <div className="mascot-path-bubble animate-bounce">
                  <span className="bubble-text">START!</span>
                  <Mascot mood="encouraging" size={60} />
                </div>
              )}

              {/* Node Button */}
              <div className="node-outer-ring">
                <button
                  className={`duo-node-btn ${isCompleted ? 'node-completed' : ''} ${isNextTarget ? 'node-active pulse-green' : ''} ${!isUnlocked ? 'node-locked' : ''}`}
                  disabled={!isUnlocked}
                  style={{ backgroundColor: isCompleted || isNextTarget ? world.color : '#e5e5e5' }}
                  onClick={() => {
                    soundEngine.playClick()
                    soundEngine.speak(lesson.title)
                    onSelectLesson(lesson.title)
                  }}
                >
                  <div className="node-inner-icon">
                    {isCompleted ? (
                      <Check size={32} strokeWidth={4} color="#ffffff" />
                    ) : !isUnlocked ? (
                      <Lock size={26} color="#afafaf" />
                    ) : (
                      <span className="node-emoji-icon">{lesson.icon}</span>
                    )}
                  </div>
                </button>
              </div>

              {/* Node Label */}
              <div className="node-label-box">
                <span className="node-lesson-num">LESSON {idx + 1}</span>
                <span className="node-lesson-title">{lesson.title}</span>
                {isCompleted && <span className="crown-badge"><Crown size={12} fill="#ffc800" color="#e0a800" /> Crowned</span>}
              </div>

              {/* Chest Bonus Node every 3rd lesson */}
              {(idx + 1) % 3 === 0 && (
                <div className="chest-node-container" style={{ transform: `translateX(${-offsetX * 1.2}px)` }}>
                  <div className="chest-box">
                    <Gift size={28} color="#ff9600" className="chest-icon" />
                    <span className="chest-text">+25 Gems Chest</span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
