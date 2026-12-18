import React from 'react'
import {
  Flame,
  Heart,
  Sparkles,
  Volume2,
  VolumeX,
  ShieldCheck,
  Compass,
  Calculator,
  Bot,
  Trophy,
  Target,
  ShoppingBag,
  User,
  Globe
} from 'lucide-react'

export default function Navigation({
  activeTab,
  setActiveTab,
  currentWorld,
  setCurrentWorld,
  worldsList = [],
  xp = 0,
  gems = 0,
  hearts = 5,
  streak = 0,
  muted = false,
  onToggleMute,
  onOpenSources,
  soundEngine
}) {
  const handleNavClick = (tabId) => {
    soundEngine.playClick()
    setActiveTab(tabId)
  }

  return (
    <>
      {/* Top Header Bar */}
      <header className="duo-header">
        <div className="header-left">
          <div className="brand-logo" onClick={() => handleNavClick('learn')}>
            <span className="logo-icon">F</span>
            <span className="logo-text">FinQuest</span>
          </div>

          {/* World Selector Dropdown */}
          <div className="world-selector">
            <Globe size={18} color="#58cc02" />
            <select
              className="world-select-dropdown"
              value={currentWorld}
              onChange={(e) => {
                soundEngine.playClick()
                setCurrentWorld(e.target.value)
              }}
            >
              {worldsList.map(w => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Header Stats Pills */}
        <div className="header-right-stats">
          <div className="stat-pill pill-streak" title="Daily Learning Streak">
            <Flame size={20} color="#ff9600" fill="#ff9600" />
            <span>{streak}</span>
          </div>

          <div className="stat-pill pill-gems" title="Gems Balance">
            <Sparkles size={20} color="#ffc800" fill="#ffc800" />
            <span>{gems}</span>
          </div>

          <div className="stat-pill pill-hearts" title="Hearts Remaining">
            <Heart size={20} color="#ff4b4b" fill="#ff4b4b" />
            <span>{hearts}</span>
          </div>

          {/* Audio Sound FX Mute Toggle Button */}
          <button
            className="header-icon-btn"
            onClick={() => {
              const nowMuted = onToggleMute()
              soundEngine.playClick()
            }}
            title={muted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          >
            {muted ? <VolumeX size={20} color="#ff4b4b" /> : <Volume2 size={20} color="#58cc02" />}
          </button>

          {/* Regulatory Verification Source Button */}
          <button
            className="header-icon-btn"
            onClick={() => {
              soundEngine.playClick()
              onOpenSources()
            }}
            title="Verified Sources & Regulations"
          >
            <ShieldCheck size={20} color="#1cb0f6" />
          </button>
        </div>
      </header>

      {/* Sidebar Navigation for Desktop */}
      <aside className="duo-sidebar">
        <div className="sidebar-brand" onClick={() => handleNavClick('learn')}>
          <span className="logo-icon">F</span>
          <span className="logo-text">FinQuest</span>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === 'learn' ? 'nav-active' : ''}`}
            onClick={() => handleNavClick('learn')}
          >
            <Compass size={24} />
            <span>LEARN</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'calculators' ? 'nav-active' : ''}`}
            onClick={() => handleNavClick('calculators')}
          >
            <Calculator size={24} />
            <span>CALCULATORS</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'tutor' ? 'nav-active' : ''}`}
            onClick={() => handleNavClick('tutor')}
          >
            <Bot size={24} />
            <span>AI TUTOR</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'leaderboard' ? 'nav-active' : ''}`}
            onClick={() => handleNavClick('leaderboard')}
          >
            <Trophy size={24} />
            <span>LEADERBOARD</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'quests' ? 'nav-active' : ''}`}
            onClick={() => handleNavClick('quests')}
          >
            <Target size={24} />
            <span>QUESTS</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'shop' ? 'nav-active' : ''}`}
            onClick={() => handleNavClick('shop')}
          >
            <ShoppingBag size={24} />
            <span>SHOP</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'profile' ? 'nav-active' : ''}`}
            onClick={() => handleNavClick('profile')}
          >
            <User size={24} />
            <span>PROFILE</span>
          </button>
        </nav>
      </aside>

      {/* Bottom Mobile Navbar */}
      <nav className="duo-bottom-nav">
        <button
          className={`bnav-item ${activeTab === 'learn' ? 'bnav-active' : ''}`}
          onClick={() => handleNavClick('learn')}
        >
          <Compass size={22} />
          <span>Learn</span>
        </button>
        <button
          className={`bnav-item ${activeTab === 'calculators' ? 'bnav-active' : ''}`}
          onClick={() => handleNavClick('calculators')}
        >
          <Calculator size={22} />
          <span>Tools</span>
        </button>
        <button
          className={`bnav-item ${activeTab === 'tutor' ? 'bnav-active' : ''}`}
          onClick={() => handleNavClick('tutor')}
        >
          <Bot size={22} />
          <span>Tutor</span>
        </button>
        <button
          className={`bnav-item ${activeTab === 'leaderboard' ? 'bnav-active' : ''}`}
          onClick={() => handleNavClick('leaderboard')}
        >
          <Trophy size={22} />
          <span>Ranks</span>
        </button>
        <button
          className={`bnav-item ${activeTab === 'shop' ? 'bnav-active' : ''}`}
          onClick={() => handleNavClick('shop')}
        >
          <ShoppingBag size={22} />
          <span>Shop</span>
        </button>
      </nav>
    </>
  )
}
