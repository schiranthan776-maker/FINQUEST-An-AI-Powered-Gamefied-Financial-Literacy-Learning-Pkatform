import React from 'react'

export default function Mascot({ mood = 'happy', outfit = 'default', size = 100, className = '' }) {
  // Expressions: happy, excited, thinking, celebrate, sad, encouraging
  return (
    <div className={`mascot-container mood-${mood} ${className}`} style={{ width: size, height: size, display: 'inline-block', position: 'relative' }}>
      <svg viewBox="0 0 200 200" width="100%" height="100%">
        <defs>
          <linearGradient id="finnyBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#78de19" />
            <stop offset="100%" stopColor="#58cc02" />
          </linearGradient>
          <linearGradient id="finnyBelly" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f0f7e6" />
          </linearGradient>
          <linearGradient id="finnyWing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#46a302" />
            <stop offset="100%" stopColor="#378002" />
          </linearGradient>
        </defs>

        {/* Feet */}
        <ellipse cx="75" cy="178" rx="16" ry="8" fill="#ff9600" />
        <ellipse cx="125" cy="178" rx="16" ry="8" fill="#ff9600" />

        {/* Main Owl Body */}
        <path d="M 40 100 C 40 40, 160 40, 160 100 C 160 160, 150 175, 100 175 C 50 175, 40 160, 40 100 Z" fill="url(#finnyBody)" />

        {/* Ears / Tufts */}
        <polygon points="45,55 30,25 65,42" fill="#46a302" />
        <polygon points="155,55 170,25 135,42" fill="#46a302" />

        {/* White Belly */}
        <path d="M 65 110 C 65 85, 135 85, 135 110 C 135 155, 125 168, 100 168 C 75 168, 65 155, 65 110 Z" fill="url(#finnyBelly)" />

        {/* Left Eye Base */}
        <circle cx="75" cy="82" r="24" fill="#ffffff" stroke="#e5e5e5" strokeWidth="2" />
        {/* Right Eye Base */}
        <circle cx="125" cy="82" r="24" fill="#ffffff" stroke="#e5e5e5" strokeWidth="2" />

        {/* Pupils & Eye Expressions */}
        {mood === 'sad' ? (
          <>
            <circle cx="78" cy="85" r="10" fill="#3c3c3c" />
            <circle cx="122" cy="85" r="10" fill="#3c3c3c" />
            <path d="M 65 72 Q 75 67 85 72" fill="none" stroke="#3c3c3c" strokeWidth="3" strokeLinecap="round" />
            <path d="M 115 72 Q 125 67 135 72" fill="none" stroke="#3c3c3c" strokeWidth="3" strokeLinecap="round" />
            {/* Tear drop */}
            <path d="M 85 92 Q 83 98 85 102 Q 87 98 85 92" fill="#1cb0f6" />
          </>
        ) : mood === 'excited' || mood === 'celebrate' ? (
          <>
            {/* Star pupil left */}
            <polygon points="75,76 77,81 82,82 78,85 79,90 75,87 71,90 72,85 68,82 73,81" fill="#ffc800" />
            <polygon points="125,76 127,81 132,82 128,85 129,90 125,87 121,90 122,85 118,82 123,81" fill="#ffc800" />
          </>
        ) : mood === 'thinking' ? (
          <>
            <circle cx="80" cy="76" r="11" fill="#3c3c3c" />
            <circle cx="130" cy="76" r="11" fill="#3c3c3c" />
            <circle cx="83" cy="73" r="4" fill="#ffffff" />
            <circle cx="133" cy="73" r="4" fill="#ffffff" />
          </>
        ) : (
          <>
            {/* Happy pupils */}
            <circle cx="75" cy="82" r="11" fill="#3c3c3c" />
            <circle cx="125" cy="82" r="11" fill="#3c3c3c" />
            <circle cx="78" cy="79" r="4" fill="#ffffff" />
            <circle cx="128" cy="79" r="4" fill="#ffffff" />
          </>
        )}

        {/* Orange Beak */}
        <polygon points="100,88 90,102 110,102" fill="#ff9600" />

        {/* Wings */}
        {mood === 'excited' || mood === 'celebrate' ? (
          <>
            {/* Waving wings up */}
            <path d="M 45 100 C 20 80, 10 50, 30 45 C 45 55, 45 80, 48 95 Z" fill="url(#finnyWing)" />
            <path d="M 155 100 C 180 80, 190 50, 170 45 C 155 55, 155 80, 152 95 Z" fill="url(#finnyWing)" />
          </>
        ) : (
          <>
            {/* Wings at sides */}
            <path d="M 42 105 C 20 120, 25 150, 48 140 C 52 125, 48 115, 42 105 Z" fill="url(#finnyWing)" />
            <path d="M 158 105 C 180 120, 175 150, 152 140 C 148 125, 152 115, 158 105 Z" fill="url(#finnyWing)" />
          </>
        )}

        {/* Outfits */}
        {outfit === 'scholar' || outfit === 'shop-4' ? (
          <g id="graduation-cap">
            <polygon points="100,20 40,40 100,55 160,40" fill="#2c3e50" />
            <rect x="80" y="32" width="40" height="15" fill="#34495e" rx="3" />
            <circle cx="100" cy="20" r="4" fill="#f1c40f" />
            <path d="M 100 20 Q 140 25 145 50" fill="none" stroke="#f1c40f" strokeWidth="3" />
            {/* Glasses */}
            <circle cx="75" cy="82" r="26" fill="none" stroke="#2c3e50" strokeWidth="4" />
            <circle cx="125" cy="82" r="26" fill="none" stroke="#2c3e50" strokeWidth="4" />
            <line x1="101" y1="82" x2="99" y2="82" stroke="#2c3e50" strokeWidth="5" />
          </g>
        ) : outfit === 'banker' || outfit === 'shop-5' ? (
          <g id="banker-tie">
            <polygon points="100,105 108,115 100,165 92,115" fill="#ff4b4b" />
            <polygon points="95,102 105,102 103,110 97,110" fill="#d03030" />
          </g>
        ) : null}

        {/* Crown for celebrate */}
        {mood === 'celebrate' && outfit === 'default' && (
          <path d="M 70 38 L 82 50 L 100 25 L 118 50 L 130 38 L 125 58 L 75 58 Z" fill="#ffc800" stroke="#e0a800" strokeWidth="2" />
        )}
      </svg>
    </div>
  )
}
