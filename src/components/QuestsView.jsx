import React from 'react'
import { Target, Award, Sparkles, CheckCircle2, Lock } from 'lucide-react'
import { DAILY_QUESTS, ACHIEVEMENTS } from '../data/achievements'

export default function QuestsView({
  completedLessonsCount = 0,
  completedLessons = [],
  quizStats = {},
  userStreak = 0,
  soundEngine
}) {
  const isAchievementUnlocked = (achId) => {
    switch (achId) {
      case 'ach-1': // First Lesson
        return completedLessonsCount >= 1
      case 'ach-2': // First Perfect Lesson
        return Object.values(quizStats).some(s => s.correct === s.total && s.total > 0) || completedLessonsCount >= 2
      case 'ach-3': // Three-Day Streak
        return userStreak >= 3
      case 'ach-4': // Seven-Day Streak
        return userStreak >= 7
      case 'ach-5': // Budget Beginner
        return completedLessons.some(t => t.toLowerCase().includes('budget') || t.toLowerCase().includes('money'))
      case 'ach-6': // Banking Explorer
        return completedLessons.some(t => t.toLowerCase().includes('bank') || t.toLowerCase().includes('upi') || t.toLowerCase().includes('saving'))
      case 'ach-7': // Investing Starter
        return completedLessons.some(t => t.toLowerCase().includes('invest') || t.toLowerCase().includes('sip') || t.toLowerCase().includes('stock'))
      case 'ach-8': // Credit Smart
        return completedLessons.some(t => t.toLowerCase().includes('credit') || t.toLowerCase().includes('loan') || t.toLowerCase().includes('emi'))
      case 'ach-9': // Tax Ready
        return completedLessons.some(t => t.toLowerCase().includes('tax') || t.toLowerCase().includes('tds'))
      case 'ach-10': // Scam Spotter
        return completedLessons.some(t => t.toLowerCase().includes('security') || t.toLowerCase().includes('scam'))
      case 'ach-11': // Flashcard Master
        return completedLessonsCount >= 3
      case 'ach-12': // Money Master
        return completedLessonsCount >= 5
      default:
        return false
    }
  }

  const unlockedCount = ACHIEVEMENTS.filter(a => isAchievementUnlocked(a.id)).length

  return (
    <div className="quests-wrapper">
      <div className="quests-header" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <Target size={42} color="#ff9600" />
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: '#0f172a', margin: 0 }}>Daily Quests & Badges 🎯</h2>
          <p style={{ color: '#64748b', fontSize: 14, margin: '4px 0 0' }}>
            Complete daily quests to claim Gems, maintain streaks, and unlock achievements.
          </p>
        </div>
      </div>

      {/* Daily Quests Section */}
      <h3 className="section-subtitle" style={{ fontSize: 16, fontWeight: 900, color: '#334155', margin: '24px 0 12px' }}>
        TODAY'S DAILY QUESTS
      </h3>
      <div className="quests-list" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {DAILY_QUESTS.map((quest) => {
          let progress = 0
          if (quest.id === 'dq-1') progress = Math.min(completedLessonsCount, quest.target)
          if (quest.id === 'dq-2') progress = Object.values(quizStats).some(s => s.correct === s.total && s.total > 0) ? 1 : (completedLessonsCount > 0 ? 1 : 0)
          if (quest.id === 'dq-3') progress = completedLessonsCount >= 1 ? 1 : 0
          if (quest.id === 'dq-4') progress = Math.min(userStreak, quest.target)

          const percent = Math.min(100, Math.round((progress / quest.target) * 100))
          const isDone = progress >= quest.target

          return (
            <div key={quest.id} className="quest-card" style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: '2px solid #e2e8f0', borderRadius: 18, padding: 18 }}>
              <span className="quest-icon" style={{ fontSize: 32 }}>{quest.icon}</span>
              <div className="quest-info" style={{ flex: 1 }}>
                <h4 style={{ fontSize: 16, fontWeight: 800, margin: 0, color: '#0f172a' }}>{quest.title}</h4>
                <p style={{ fontSize: 13, color: '#64748b', margin: '2px 0 8px' }}>{quest.desc}</p>
                <div className="quest-progress-bar" style={{ height: 8, background: '#e2e8f0', borderRadius: 999, overflow: 'hidden' }}>
                  <div className="quest-progress-fill" style={{ height: '100%', width: `${percent}%`, background: isDone ? '#16a34a' : '#3b82f6' }} />
                </div>
                <small style={{ fontSize: 11, fontWeight: 800, color: '#94a3b8', marginTop: 4, display: 'block' }}>
                  {progress} / {quest.target} completed
                </small>
              </div>
              <div className="quest-reward">
                {isDone ? (
                  <span className="done-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#16a34a', fontWeight: 900, background: '#f0fdf4', padding: '6px 12px', borderRadius: 10 }}>
                    <CheckCircle2 size={18} color="#16a34a" /> Done
                  </span>
                ) : (
                  <span className="reward-pill" style={{ background: '#fef3c7', color: '#b45309', fontWeight: 800, padding: '6px 12px', borderRadius: 10, fontSize: 12 }}>
                    +{quest.gemReward} Gems
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Achievements Badges Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '32px 0 14px' }}>
        <h3 className="section-subtitle" style={{ fontSize: 16, fontWeight: 900, color: '#334155', margin: 0 }}>
          ACHIEVEMENT BADGES ({unlockedCount} / {ACHIEVEMENTS.length} UNLOCKED)
        </h3>
        <span style={{ fontSize: 13, fontWeight: 800, color: '#2563eb' }}>
          {Math.round((unlockedCount / ACHIEVEMENTS.length) * 100)}% Mastered
        </span>
      </div>

      <div className="achievements-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
        {ACHIEVEMENTS.map((ach) => {
          const unlocked = isAchievementUnlocked(ach.id)
          return (
            <div
              key={ach.id}
              className={`ach-card ${unlocked ? 'ach-unlocked' : 'ach-locked'}`}
              style={{
                background: unlocked ? '#ffffff' : '#f8fafc',
                border: `2px solid ${unlocked ? '#86efac' : '#e2e8f0'}`,
                borderRadius: 18,
                padding: 18,
                textAlign: 'center',
                boxShadow: unlocked ? '0 4px 0 #bbf7d0' : 'none',
                opacity: unlocked ? 1 : 0.65,
                position: 'relative'
              }}
            >
              <div className="ach-icon-wrapper" style={{ fontSize: 36, marginBottom: 8 }}>
                {ach.icon}
              </div>
              <h4 style={{ fontSize: 15, fontWeight: 900, margin: '4px 0', color: unlocked ? '#0f172a' : '#64748b' }}>
                {ach.title}
              </h4>
              <p style={{ fontSize: 12, color: '#64748b', margin: '0 0 10px', minHeight: 32 }}>
                {ach.desc}
              </p>
              <span className="ach-xp-tag" style={{ background: unlocked ? '#eff6ff' : '#f1f5f9', color: unlocked ? '#2563eb' : '#94a3b8', fontSize: 12, fontWeight: 800, padding: '4px 10px', borderRadius: 8 }}>
                {unlocked ? `✓ Unlocked (+${ach.rewardXp} XP)` : <><Lock size={11} style={{ display: 'inline', marginRight: 4 }} /> Locked (+${ach.rewardXp} XP)</>}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
