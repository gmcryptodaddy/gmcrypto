// components/LearnHeader.js
import { useState, useEffect } from 'react'
import { getState, subscribe, levelFor } from '../lib/learn'

const EMPTY = { xp: 0, lessons: {}, badges: [], streak: { count: 0, last: null } }

export default function LearnHeader() {
  // Start from EMPTY so server + first client render match, then hydrate.
  const [state, setState] = useState(EMPTY)
  useEffect(() => {
    setState(getState())
    return subscribe(setState)
  }, [])

  const lvl = levelFor(state.xp)
  return (
    <div className="lh">
      <div className="lh-main">
        <div className="lh-level">
          <span className="lh-level-name">{lvl.name}</span>
          <span className="lh-xp">{state.xp.toLocaleString()} XP</span>
        </div>
        <div className="lh-stats">
          <span className="lh-stat" title="Daily streak">🔥 {state.streak.count}</span>
          <span className="lh-stat" title="Badges earned">🏅 {state.badges.length}</span>
        </div>
      </div>
      <div className="lh-bar">
        <div className="lh-bar-fill" style={{ width: `${lvl.pct}%` }} />
      </div>
      <div className="lh-next">
        {lvl.next ? `${(lvl.ceil - state.xp).toLocaleString()} XP to ${lvl.next.name}` : 'Max level — Whale status 🐋'}
      </div>
    </div>
  )
}
