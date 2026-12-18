import React, { useState, useEffect, useRef } from 'react'
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Shield,
  Lightbulb
} from 'lucide-react'
import Mascot from './Mascot'

export default function VideoSceneView({ lessonTitle, videoScene, videoScenes, onComplete, onExit, soundEngine }) {
  // Normalize scenes array
  const scenes = React.useMemo(() => {
    if (Array.isArray(videoScenes) && videoScenes.length > 0) {
      return videoScenes
    }
    if (videoScene) {
      // Build an interactive 4-scene animated explainer from single scene object
      return [
        {
          id: 1,
          badge: 'Scene 1: Real-World Context',
          title: 'The Real-Life Dilemma',
          speaker: videoScene.speaker || 'Finny the Owl',
          dialogue: videoScene.dialogue,
          visualType: 'story',
          stat: 'Real-Life Impact',
          keyPoint: 'Making decisions without financial literacy leads to costly leaks.'
        },
        {
          id: 2,
          badge: 'Scene 2: Critical Question',
          title: 'The Choice You Must Make',
          speaker: videoScene.speaker || 'Finny the Owl',
          dialogue: videoScene.actionText || 'How do you analyze this financial situation wisely?',
          visualType: 'dilemma',
          stat: 'Rule of Thumb',
          keyPoint: 'Always calculate opportunity cost and verify terms before committing money.'
        },
        {
          id: 3,
          badge: 'Scene 3: The Golden Rule',
          title: 'Smart Money Strategy',
          speaker: 'FinQuest Strategy',
          dialogue: (videoScene.options && videoScene.options[0]?.feedback) || 'Always align spending and investments with long-term compound growth principles.',
          visualType: 'principle',
          stat: 'Compound Effect',
          keyPoint: 'Prudent decisions today secure compounding freedom tomorrow.'
        },
        {
          id: 4,
          badge: 'Scene 4: Key Takeaway',
          title: 'Summary & Practice Ready',
          speaker: 'Finny',
          dialogue: 'You now grasp the core logic behind this topic. Let us verify your skills in the quick practice activity!',
          visualType: 'celebrate',
          stat: '100% Ready',
          keyPoint: 'Ready to put theory into practice!'
        }
      ]
    }
    return [
      {
        id: 1,
        badge: 'Scene 1: Introduction',
        title: lessonTitle,
        speaker: 'Finny',
        dialogue: `Welcome to ${lessonTitle}! In this module, we break down foundational financial literacy concepts backed by official Indian regulatory standards.`,
        visualType: 'story',
        stat: 'Core Principle',
        keyPoint: 'Master the rules of money before money rules you.'
      },
      {
        id: 2,
        badge: 'Scene 2: Core Concept',
        title: 'How It Works in Everyday Life',
        speaker: 'Finny',
        dialogue: 'By applying disciplined budgeting, smart banking, and compounding early, you avoid high-interest traps and grow wealth.',
        visualType: 'principle',
        stat: 'Long-term Compounding',
        keyPoint: 'Small habits repeated consistently produce massive results.'
      }
    ]
  }, [videoScene, videoScenes, lessonTitle])

  const [sceneIndex, setSceneIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const autoPlayTimerRef = useRef(null)

  const currentScene = scenes[sceneIndex]

  // Play narration whenever scene changes if not muted
  useEffect(() => {
    if (!isMuted && currentScene) {
      soundEngine.speak(`${currentScene.title}. ${currentScene.dialogue}`)
    }
  }, [sceneIndex, isMuted, currentScene, soundEngine])

  // Autoplay progression timer
  useEffect(() => {
    if (isPlaying) {
      autoPlayTimerRef.current = setTimeout(() => {
        if (sceneIndex < scenes.length - 1) {
          setSceneIndex(prev => prev + 1)
        } else {
          setIsPlaying(false)
        }
      }, 7000) // 7 seconds per scene
    }
    return () => clearTimeout(autoPlayTimerRef.current)
  }, [isPlaying, sceneIndex, scenes.length])

  const handleTogglePlay = () => {
    soundEngine.playClick()
    setIsPlaying(prev => !prev)
  }

  const handlePrevScene = () => {
    soundEngine.playClick()
    setIsPlaying(false)
    if (sceneIndex > 0) {
      setSceneIndex(prev => prev - 1)
    }
  }

  const handleNextScene = () => {
    soundEngine.playClick()
    setIsPlaying(false)
    if (sceneIndex < scenes.length - 1) {
      setSceneIndex(prev => prev + 1)
    } else {
      onComplete()
    }
  }

  const handleReplay = () => {
    soundEngine.playClick()
    setSceneIndex(0)
    setIsPlaying(true)
  }

  const handleToggleMute = () => {
    soundEngine.playClick()
    setIsMuted(prev => !prev)
    if (!isMuted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }

  return (
    <div className="video-scene-wrapper" style={{ padding: 0, overflow: 'hidden', border: 'none', background: 'transparent' }}>
      <div style={{ marginBottom: 16 }}>
        <small className="step-tag" style={{ color: '#2563eb', fontWeight: 900, letterSpacing: '1px' }}>
          STEP 3 OF 5: ANIMATED VIDEO EXPLAINER
        </small>
        <h2 style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', margin: '4px 0 0' }}>{lessonTitle}</h2>
      </div>

      {/* Modern Animated Video Player Shell */}
      <div className="video-player-container">
        {/* Animated Scene Canvas / Stage */}
        <div className="video-scene-stage">
          <span className="video-scene-indicator">
            SCENE {sceneIndex + 1} / {scenes.length}
          </span>

          <span className="video-scene-badge">
            {currentScene.badge || `Scene ${sceneIndex + 1}`}
          </span>

          {/* Animated Mascot Character Expression */}
          <div style={{ margin: '8px 0' }}>
            <Mascot
              mood={
                currentScene.visualType === 'celebrate'
                  ? 'celebrate'
                  : currentScene.visualType === 'dilemma'
                  ? 'thinking'
                  : 'happy'
              }
              size={95}
              outfit="scholar"
            />
          </div>

          <h3 className="video-scene-title">{currentScene.title}</h3>

          <p className="video-scene-dialogue">
            "{currentScene.dialogue}"
          </p>

          {/* Visual Concept Banner / Key Point Callout */}
          <div className="video-scene-graphic">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontWeight: 800 }}>
              <Lightbulb size={18} color="#facc15" />
              <span>{currentScene.keyPoint || 'Key Principle of this lesson'}</span>
            </div>
            {currentScene.stat && (
              <div style={{ marginTop: 6, fontSize: 13, color: '#93c5fd', fontWeight: 700 }}>
                💡 Highlight: {currentScene.stat}
              </div>
            )}
          </div>
        </div>

        {/* Video Player Controls Bar */}
        <div className="video-controls-bar">
          <div className="video-playback-buttons">
            <button
              className="v-control-btn"
              disabled={sceneIndex === 0}
              onClick={handlePrevScene}
              title="Previous Scene"
            >
              <SkipBack size={18} />
            </button>

            <button
              className="v-control-btn"
              onClick={handleTogglePlay}
              title={isPlaying ? 'Pause' : 'Play'}
              style={{ background: isPlaying ? '#2563eb' : 'rgba(255,255,255,0.2)' }}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} fill="#fff" />}
            </button>

            <button
              className="v-control-btn"
              onClick={handleNextScene}
              title="Next Scene"
            >
              <SkipForward size={18} />
            </button>

            <button
              className="v-control-btn"
              onClick={handleReplay}
              title="Replay from Scene 1"
            >
              <RotateCcw size={16} />
            </button>

            <button
              className="v-control-btn"
              onClick={handleToggleMute}
              title={isMuted ? 'Unmute Audio Narration' : 'Mute Audio Narration'}
            >
              {isMuted ? <VolumeX size={18} color="#f87171" /> : <Volume2 size={18} color="#4ade80" />}
            </button>
          </div>

          {/* Scene Progress Dots */}
          <div className="v-progress-container">
            <div className="v-scene-dots">
              {scenes.map((s, idx) => (
                <div
                  key={s.id || idx}
                  className={`v-scene-dot ${idx === sceneIndex ? 'dot-active' : idx < sceneIndex ? 'dot-passed' : ''}`}
                  onClick={() => {
                    setIsPlaying(false)
                    setSceneIndex(idx)
                  }}
                  title={`Go to Scene ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Primary Action Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
        <button
          className="duo-btn duo-btn-primary"
          onClick={() => {
            soundEngine.playClick()
            onComplete()
          }}
        >
          {sceneIndex === scenes.length - 1 ? (
            <>Proceed to Interactive Practice <ArrowRight size={20} /></>
          ) : (
            <>Next Scene ({sceneIndex + 1}/{scenes.length}) <ArrowRight size={20} /></>
          )}
        </button>
      </div>
    </div>
  )
}
