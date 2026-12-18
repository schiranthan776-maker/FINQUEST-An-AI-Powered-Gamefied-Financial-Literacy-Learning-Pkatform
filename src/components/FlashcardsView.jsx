import React, { useState } from 'react'
import { Volume2, RotateCw, ArrowRight, ArrowLeft, CheckCircle, Bookmark, BookmarkCheck, Lightbulb } from 'lucide-react'
import Mascot from './Mascot'

export default function FlashcardsView({ lessonTitle, flashcards = [], onComplete, onExit, soundEngine }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [flaggedCards, setFlaggedCards] = useState({})

  if (!flashcards || flashcards.length === 0) {
    return (
      <div className="flashcard-empty" style={{ textAlign: 'center', padding: 40, background: '#fff', borderRadius: 24 }}>
        <p>No flashcards loaded for this lesson.</p>
        <button className="duo-btn duo-btn-primary" onClick={onComplete}>
          Continue to Explainer Video
        </button>
      </div>
    )
  }

  const current = flashcards[index]
  const isFlagged = !!flaggedCards[index]

  const handleSpeak = (e) => {
    e.stopPropagation()
    soundEngine.playClick()
    const speechText = `${current.term}. ${current.definition}. Example: ${current.example || ''}. Key takeaway: ${current.takeaway || current.narration || ''}`
    soundEngine.speak(speechText)
  }

  const toggleFlag = (e) => {
    e.stopPropagation()
    soundEngine.playClick()
    setFlaggedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const handleNext = () => {
    soundEngine.playClick()
    setFlipped(false)
    if (index < flashcards.length - 1) {
      setIndex(index + 1)
    } else {
      onComplete()
    }
  }

  const handlePrev = () => {
    soundEngine.playClick()
    setFlipped(false)
    if (index > 0) {
      setIndex(index - 1)
    }
  }

  return (
    <div className="flashcards-wrapper">
      <div className="flashcards-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div>
          <small className="step-tag" style={{ color: '#2563eb', fontWeight: 900, letterSpacing: '1px' }}>
            STEP 2 OF 5: CONCEPT FLASHCARDS
          </small>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', margin: '4px 0 0' }}>{lessonTitle}</h2>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: '#64748b' }}>
            Card {index + 1} of {flashcards.length}
          </span>
          {Object.values(flaggedCards).filter(Boolean).length > 0 && (
            <div style={{ fontSize: 11, fontWeight: 800, color: '#ea580c' }}>
              ★ {Object.values(flaggedCards).filter(Boolean).length} flagged for review
            </div>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="duo-progress-track">
        <div className="duo-progress-fill" style={{ width: `${((index + 1) / flashcards.length) * 100}%` }} />
      </div>

      {/* Flip Flashcard with 3D Effect */}
      <div className={`flashcard-3d-scene ${flipped ? 'is-flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
        <div className="flashcard-inner">
          {/* Card Front */}
          <div className="flashcard-face flashcard-front">
            <button
              className={`review-flag-btn ${isFlagged ? 'is-flagged' : ''}`}
              onClick={toggleFlag}
              title="Flag for extra review"
            >
              {isFlagged ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
              <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
            </button>

            <button className="speak-btn" onClick={handleSpeak} title="Listen Audio Narration">
              <Volume2 size={22} color="#16a34a" />
            </button>

            <Mascot mood={isFlagged ? 'thinking' : 'encouraging'} size={75} />
            <span style={{ fontSize: 12, fontWeight: 900, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1, marginTop: 8 }}>
              CONCEPT #{index + 1}
            </span>
            <h3 className="card-term">{current.term}</h3>
            <span className="tap-hint"><RotateCw size={16} /> Tap card to reveal definition & example</span>
          </div>

          {/* Card Back */}
          <div className="flashcard-face flashcard-back">
            <button
              className={`review-flag-btn ${isFlagged ? 'is-flagged' : ''}`}
              style={{ background: 'rgba(255, 255, 255, 0.2)', color: '#fff', borderColor: 'rgba(255, 255, 255, 0.4)' }}
              onClick={toggleFlag}
              title="Flag for extra review"
            >
              {isFlagged ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
              <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
            </button>

            <button className="speak-btn" onClick={handleSpeak} title="Listen Audio Narration">
              <Volume2 size={22} color="#2563eb" />
            </button>

            <h4 className="card-term-back" style={{ fontSize: 22, fontWeight: 900, marginBottom: 8 }}>{current.term}</h4>
            <p className="card-def" style={{ fontSize: 16, lineHeight: 1.4, margin: '6px 0 12px' }}>{current.definition}</p>

            {current.example && (
              <div className="card-example-box" style={{ textAlign: 'left', width: '100%' }}>
                <strong style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, marginBottom: 4 }}>
                  <Lightbulb size={16} color="#facc15" /> Real-World Example:
                </strong>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.4 }}>{current.example}</p>
              </div>
            )}

            {(current.takeaway || current.formula) && (
              <div style={{ marginTop: 8, fontSize: 12, fontWeight: 800, background: 'rgba(0, 0, 0, 0.2)', padding: '6px 12px', borderRadius: 8, width: '100%' }}>
                {current.formula ? `📐 Formula: ${current.formula}` : `✨ Key Takeaway: ${current.takeaway}`}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flashcard-controls">
        <button className="duo-btn duo-btn-secondary" disabled={index === 0} onClick={handlePrev}>
          <ArrowLeft size={18} /> Back
        </button>
        <button className="duo-btn duo-btn-primary" onClick={handleNext}>
          {index === flashcards.length - 1 ? (
            <>Continue to Video Explainer <CheckCircle size={18} /></>
          ) : (
            <>Next Flashcard <ArrowRight size={18} /></>
          )}
        </button>
      </div>
    </div>
  )
}
