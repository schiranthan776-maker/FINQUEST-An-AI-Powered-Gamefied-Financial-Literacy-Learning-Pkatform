import React, { useState } from 'react'
import { Heart, Volume2, CheckCircle, XCircle, Zap, Shield, Sparkles, RefreshCw, Trophy, ArrowRight, HelpCircle } from 'lucide-react'
import confetti from 'canvas-confetti'
import Mascot from './Mascot'

export default function QuizEngine({
  lessonTitle,
  questions = [],
  hearts = 5,
  onLoseHeart,
  onFinishQuiz,
  onExit,
  soundEngine
}) {
  const [qIndex, setQIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [combo, setCombo] = useState(0)
  const [score, setScore] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  // Question specific states
  const [wordBankSelected, setWordBankSelected] = useState('')
  const [matchingPairs, setMatchingPairs] = useState({})

  if (!questions || questions.length === 0) {
    return (
      <div className="quiz-empty-box">
        <p>No quiz questions available for this module.</p>
        <button className="duo-btn duo-btn-primary" onClick={onExit}>Return to Path</button>
      </div>
    )
  }

  const currentQ = questions[qIndex]

  const handleSpeakQuestion = () => {
    soundEngine.playClick()
    soundEngine.speak(`${currentQ.question}`)
  }

  const handleSelectMCQ = (index) => {
    if (selectedAnswer !== null) return
    soundEngine.playClick()
    setSelectedAnswer(index)

    const targetCorrect = currentQ.correct !== undefined ? currentQ.correct : currentQ.correctAnswer
    if (index === targetCorrect) {
      handleCorrectAnswer()
    } else {
      handleWrongAnswer()
    }
  }

  const handleWordBankSelect = (word) => {
    if (selectedAnswer !== null) return
    soundEngine.playClick()
    setWordBankSelected(word)
    setSelectedAnswer(word)

    if (word === currentQ.correctAnswer) {
      handleCorrectAnswer()
    } else {
      handleWrongAnswer()
    }
  }

  const handlePairClick = (item, match) => {
    if (selectedAnswer !== null) return
    soundEngine.playClick()
    const updated = { ...matchingPairs, [item]: match }
    setMatchingPairs(updated)

    // Check if all matched
    if (Object.keys(updated).length === currentQ.pairs.length) {
      const allCorrect = currentQ.pairs.every(p => updated[p.item] === p.match)
      setSelectedAnswer(allCorrect ? 'correct' : 'wrong')
      if (allCorrect) {
        handleCorrectAnswer()
      } else {
        handleWrongAnswer()
      }
    }
  }

  const handleCorrectAnswer = () => {
    const newCombo = combo + 1
    setCombo(newCombo)
    setScore(score + 1)
    soundEngine.playCorrect()
    soundEngine.playCombo(newCombo)
  }

  const handleWrongAnswer = () => {
    setCombo(0)
    soundEngine.playWrong()
    soundEngine.playHeartLost()
    onLoseHeart()
  }

  const handleNextQuestion = () => {
    soundEngine.playClick()
    setSelectedAnswer(null)
    setWordBankSelected('')
    setMatchingPairs({})

    if (qIndex < questions.length - 1) {
      setQIndex(qIndex + 1)
    } else {
      // Quiz complete!
      setIsCompleted(true)
      soundEngine.playVictory()
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      })
    }
  }

  // End victory summary screen
  if (isCompleted) {
    const accuracy = Math.round((score / questions.length) * 100)
    const xpEarned = score * 15 + (accuracy === 100 ? 50 : 0)
    const gemsEarned = Math.round(score * 5)

    return (
      <div className="quiz-victory-screen">
        <div className="victory-content">
          <Mascot mood="celebrate" size={140} outfit="scholar" />
          <span className="victory-tag">LESSON COMPLETE!</span>
          <h1 className="victory-title">{lessonTitle}</h1>

          <div className="victory-stats-grid">
            <div className="stat-card">
              <Zap size={30} color="#ff9600" />
              <div className="stat-num">+{xpEarned}</div>
              <div className="stat-label">TOTAL XP</div>
            </div>
            <div className="stat-card">
              <Sparkles size={30} color="#ffc800" />
              <div className="stat-num">+{gemsEarned}</div>
              <div className="stat-label">GEMS EARNED</div>
            </div>
            <div className="stat-card">
              <Trophy size={30} color="#58cc02" />
              <div className="stat-num">{accuracy}%</div>
              <div className="stat-label">ACCURACY</div>
            </div>
          </div>

          <p className="victory-quote">"Knowledge is the best compound investment you can make!"</p>

          <button
            className="duo-btn duo-btn-primary full-width-btn"
            onClick={() => onFinishQuiz({ xp: xpEarned, gems: gemsEarned, score, total: questions.length })}
          >
            CLAIM REWARDS & CONTINUE <ArrowRight size={20} />
          </button>
        </div>
      </div>
    )
  }

  const targetCorrect = currentQ.correct !== undefined ? currentQ.correct : currentQ.correctAnswer
  const isAnswered = selectedAnswer !== null
  const isCorrect =
    currentQ.type === 'mcq' || currentQ.type === 'tf' || !currentQ.type
      ? selectedAnswer === targetCorrect
      : currentQ.type === 'word_bank'
      ? selectedAnswer === currentQ.correctAnswer
      : selectedAnswer === 'correct'

  return (
    <div className="quiz-wrapper">
      {/* Top Header Bar */}
      <div className="quiz-top-bar">
        <button className="quiz-close-btn" onClick={onExit}>✕</button>
        <div className="quiz-progress-track">
          <div className="quiz-progress-fill" style={{ width: `${((qIndex + (isAnswered ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
        <div className="quiz-hearts-badge">
          <Heart size={20} fill="#ff4b4b" color="#ff4b4b" />
          <span className="hearts-count">{hearts}</span>
        </div>
      </div>

      {/* Combo Multiplier Alert */}
      {combo > 1 && (
        <div className="combo-banner animate-bounce">
          <Zap size={18} fill="#ff9600" color="#ff9600" />
          <span>{combo}x COMBO STREAK!</span>
        </div>
      )}

      {/* Main Question Section */}
      <div className="quiz-question-box">
        <div className="question-header-row">
          <small className="q-num">QUESTION {qIndex + 1} OF {questions.length}</small>
          <button className="speak-q-btn" onClick={handleSpeakQuestion} title="Read Question">
            <Volume2 size={20} color="#58cc02" />
          </button>
        </div>

        <h2 className="q-text">{currentQ.question}</h2>

        {/* Mascot Reaction */}
        <div className="q-mascot-row">
          <Mascot mood={!isAnswered ? 'thinking' : isCorrect ? 'excited' : 'sad'} size={65} />
        </div>

        {/* Multiple Choice & True/False Questions */}
        {(currentQ.type === 'mcq' || currentQ.type === 'tf' || !currentQ.type) && currentQ.options && (
          <div className="mcq-options-grid">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedAnswer === idx
              const isRightOption = idx === targetCorrect
              let btnClass = 'mcq-opt-btn'

              if (isAnswered) {
                if (isRightOption) btnClass += ' mcq-correct'
                else if (isSelected) btnClass += ' mcq-wrong'
              }

              return (
                <button
                  key={opt}
                  disabled={isAnswered}
                  className={btnClass}
                  onClick={() => handleSelectMCQ(idx)}
                >
                  <span className="opt-key">{String.fromCharCode(65 + idx)}</span>
                  <span className="opt-label">{opt}</span>
                </button>
              )
            })}
          </div>
        )}

        {/* Word Bank Sentence Builder Question */}
        {currentQ.type === 'word_bank' && (
          <div className="word-bank-container">
            <p className="prompt-sentence">{currentQ.promptText}</p>
            <div className="selected-slot">
              {wordBankSelected ? (
                <span className="word-chip chip-selected">{wordBankSelected}</span>
              ) : (
                <span className="slot-placeholder">[ Select word ]</span>
              )}
            </div>
            <div className="word-bank-chips">
              {currentQ.words.map(w => (
                <button
                  key={w}
                  disabled={isAnswered}
                  className={`word-chip ${wordBankSelected === w ? 'chip-active' : ''}`}
                  onClick={() => handleWordBankSelect(w)}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Pair Matching Question */}
        {currentQ.type === 'matching' && (
          <div className="matching-container">
            <p className="match-prompt">Match each term on the left with its correct definition on the right:</p>
            <div className="matching-grid">
              {currentQ.pairs.map((p, idx) => {
                const currentMatch = matchingPairs[p.item]
                return (
                  <div key={p.item} className="matching-row">
                    <div className="match-item-box">{p.item}</div>
                    <select
                      disabled={isAnswered}
                      className="match-select"
                      value={currentMatch || ''}
                      onChange={(e) => handlePairClick(p.item, e.target.value)}
                    >
                      <option value="" disabled>-- Select Match --</option>
                      {currentQ.pairs.map(m => (
                        <option key={m.match} value={m.match}>{m.match}</option>
                      ))}
                    </select>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Answer Feedback Modal / Banner */}
      {isAnswered && (
        <div className={`quiz-feedback-banner ${isCorrect ? 'fb-correct' : 'fb-wrong'}`}>
          <div className="fb-content">
            <div className="fb-title">
              {isCorrect ? (
                <>
                  <CheckCircle size={26} color="#43aa72" />
                  <span>Correct! Outstanding job.</span>
                </>
              ) : (
                <>
                  <XCircle size={26} color="#ff4b4b" />
                  <span>Not quite right... Learn from this:</span>
                </>
              )}
            </div>
            <p className="fb-explanation">{currentQ.explanation}</p>
            {currentQ.source && (
              <small className="fb-source-stamp">
                <Shield size={12} /> Verified Source: {currentQ.source}
              </small>
            )}
          </div>
          <button className="duo-btn duo-btn-primary fb-continue-btn" onClick={handleNextQuestion}>
            {qIndex === questions.length - 1 ? 'FINISH LESSON' : 'CONTINUE'} →
          </button>
        </div>
      )}
    </div>
  )
}
