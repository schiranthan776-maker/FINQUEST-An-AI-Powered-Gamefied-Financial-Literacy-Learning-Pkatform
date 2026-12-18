import React, { useState } from 'react'
import { Sparkles, CheckCircle, XCircle, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react'
import Mascot from './Mascot'

export default function PracticeActivityView({ lesson, onComplete, soundEngine }) {
  // Derive practice activity from lesson or create a high-value real-world concept check
  const activity = React.useMemo(() => {
    if (lesson.practiceActivity) return lesson.practiceActivity

    if (lesson.flashcards && lesson.flashcards.length >= 2) {
      const card = lesson.flashcards[0]
      const distractor = lesson.flashcards[1]
      return {
        type: 'select_action',
        title: `Practical Application: ${card.term}`,
        prompt: `In an everyday financial situation, what is the best application of ${card.term}?`,
        options: [
          {
            text: card.example ? `Example: ${card.example}` : card.definition,
            isCorrect: true,
            feedback: `Exactly right! ${card.term}: ${card.definition}`
          },
          {
            text: `Ignore ${card.term} and spend money without any tracking or planning.`,
            isCorrect: false,
            feedback: 'Not recommended. Financial awareness is essential to avoid compounding debt.'
          },
          {
            text: distractor.example ? `Applying: ${distractor.example}` : `Confusing it with ${distractor.term}`,
            isCorrect: false,
            feedback: `Close, but that actually refers to ${distractor.term}!`
          }
        ]
      }
    }

    return {
      type: 'true_false',
      title: 'Warm-up Check',
      prompt: `True or False: Mastering ${lesson.title} helps you preserve wealth and make smarter financial decisions.`,
      options: [
        { text: 'True — Prudent financial planning protects and grows wealth.', isCorrect: true, feedback: 'Correct! Financial education is your highest-yield investment.' },
        { text: 'False — Money management is purely luck.', isCorrect: false, feedback: 'False. Proper money systems systematically build wealth over time.' }
      ]
    }
  }, [lesson])

  const [selectedIdx, setSelectedIdx] = useState(null)

  const handleSelect = (idx) => {
    if (selectedIdx !== null) return
    soundEngine.playClick()
    setSelectedIdx(idx)

    if (activity.options[idx].isCorrect) {
      soundEngine.playCorrect()
    } else {
      soundEngine.playWrong()
    }
  }

  const isAnswered = selectedIdx !== null
  const selectedOption = isAnswered ? activity.options[selectedIdx] : null

  return (
    <div className="practice-activity-wrapper">
      <div style={{ marginBottom: 16 }}>
        <small className="step-tag" style={{ color: '#2563eb', fontWeight: 900, letterSpacing: '1px' }}>
          STEP 4 OF 5: INTERACTIVE PRACTICE
        </small>
        <h2 style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', margin: '4px 0 0' }}>{activity.title}</h2>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#f8fafc', padding: 20, borderRadius: 18, marginBottom: 20, border: '2px solid #e2e8f0' }}>
        <Mascot mood={!isAnswered ? 'thinking' : selectedOption?.isCorrect ? 'celebrate' : 'sad'} size={70} outfit="scholar" />
        <div>
          <span style={{ fontSize: 12, fontWeight: 900, color: '#64748b', textTransform: 'uppercase' }}>
            SCENARIO DRILL
          </span>
          <p style={{ margin: '4px 0 0', fontSize: 16, fontWeight: 800, color: '#1e293b' }}>
            {activity.prompt}
          </p>
        </div>
      </div>

      {/* Options List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {activity.options.map((opt, i) => {
          const isChosen = selectedIdx === i
          let btnClass = 'scene-option-btn'
          if (isAnswered) {
            if (opt.isCorrect) btnClass += ' opt-correct'
            else if (isChosen) btnClass += ' opt-wrong'
          }

          return (
            <button
              key={i}
              disabled={isAnswered}
              className={btnClass}
              onClick={() => handleSelect(i)}
            >
              <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
              <span className="opt-text">{opt.text}</span>
              {isAnswered && opt.isCorrect && <CheckCircle size={22} color="#16a34a" style={{ marginLeft: 'auto' }} />}
              {isAnswered && isChosen && !opt.isCorrect && <XCircle size={22} color="#dc2626" style={{ marginLeft: 'auto' }} />}
            </button>
          )
        })}
      </div>

      {/* Immediate Feedback Banner */}
      {isAnswered && (
        <div className={`scene-feedback-banner ${selectedOption.isCorrect ? 'banner-correct' : 'banner-wrong'}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            {selectedOption.isCorrect ? (
              <span style={{ fontWeight: 900, fontSize: 16, color: '#15803d' }}>🎉 Excellent Understanding!</span>
            ) : (
              <span style={{ fontWeight: 900, fontSize: 16, color: '#b91c1c' }}>💡 Good Learning Opportunity</span>
            )}
          </div>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.4, color: selectedOption.isCorrect ? '#14532d' : '#991b1b' }}>
            {selectedOption.feedback}
          </p>
          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
            <button
              className="duo-btn duo-btn-primary"
              onClick={() => {
                soundEngine.playClick()
                onComplete()
              }}
            >
              Continue to Main Quiz <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
