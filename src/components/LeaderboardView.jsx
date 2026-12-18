import React from 'react'
import { Trophy, Flame, Shield, Award, Crown } from 'lucide-react'
import { LEADERBOARD_BOTS } from '../data/achievements'

export default function LeaderboardView({ userXp = 0, userStreak = 0, userName = 'You' }) {
  // Combine user into leaderboard and sort by XP
  const allPlayers = [
    { id: 'user', name: userName, xp: userXp, streak: userStreak, avatar: '👨‍🎓', isUser: true },
    ...LEADERBOARD_BOTS
  ].sort((a, b) => b.xp - a.xp)

  return (
    <div className="leaderboard-wrapper">
      <div className="league-header-card">
        <Crown size={50} color="#ffc800" className="league-crown" />
        <h2>Diamond League 💎</h2>
        <p>Top 5 learners move up to the Master League at the end of the week!</p>
        <small className="league-timer">⏰ 3 days remaining in current tournament</small>
      </div>

      <div className="leaderboard-list">
        {allPlayers.map((player, idx) => {
          const rank = idx + 1
          const isTop3 = rank <= 3
          return (
            <div key={player.id} className={`leaderboard-item ${player.isUser ? 'user-rank-highlight' : ''}`}>
              <div className="rank-badge-col">
                {rank === 1 ? (
                  <span className="medal medal-gold">🥇 1</span>
                ) : rank === 2 ? (
                  <span className="medal medal-silver">🥈 2</span>
                ) : rank === 3 ? (
                  <span className="medal medal-bronze">🥉 3</span>
                ) : (
                  <span className="rank-num">#{rank}</span>
                )}
              </div>

              <div className="player-avatar">{player.avatar}</div>

              <div className="player-details">
                <strong className="player-name">
                  {player.name} {player.isUser && '(You)'}
                  {player.isDemo && (
                    <span style={{ fontSize: 10, background: '#f1f5f9', color: '#64748b', padding: '2px 6px', borderRadius: 4, marginLeft: 6, fontWeight: 800 }}>
                      Demo Data
                    </span>
                  )}
                </strong>
                <span className="player-sub">
                  <Flame size={14} color="#ff9600" /> {player.streak} day streak
                </span>
              </div>

              <div className="player-xp">
                <strong>{player.xp} XP</strong>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
