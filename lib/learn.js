// lib/learn.js
// The GM Crypto Academy engine. All progress lives in the browser (no accounts),
// under one localStorage key, with a pub/sub so components stay in sync.

import { TRACKS } from './curriculum'

const KEY = 'gm_learn_v1'
const listeners = new Set()

// ---- Levels (XP thresholds) ----
export const LEVELS = [
  { name: 'NGMI', min: 0 },
  { name: 'Curious', min: 150 },
  { name: 'HODLer', min: 400 },
  { name: 'WAGMI', min: 800 },
  { name: 'Degen', min: 1400 },
  { name: 'Whale', min: 2200 },
]

// ---- Badges ----
export const BADGES = {
  'first-lesson': { emoji: '🌱', name: 'First Steps', desc: 'Completed your first lesson' },
  'perfect-quiz': { emoji: '💯', name: 'Perfect Score', desc: 'Aced a quiz with no mistakes' },
  'streak-3': { emoji: '🔥', name: 'On a Roll', desc: '3-day learning streak' },
  'streak-7': { emoji: '⚡', name: 'Committed', desc: '7-day learning streak' },
  'track-basics': { emoji: '🟢', name: 'Basics Done', desc: 'Finished Crypto Basics' },
  'track-mechanics': { emoji: '🔵', name: 'Under the Hood', desc: 'Finished How It Works' },
  'track-using': { emoji: '🟠', name: 'Hands On', desc: 'Finished Using Crypto' },
  'track-deeper': { emoji: '🔴', name: 'Deep Diver', desc: 'Finished Going Deeper' },
  'track-game': { emoji: '🟣', name: 'Narrative Native', desc: 'Finished The Game Itself' },
  'completionist': { emoji: '👑', name: 'Completionist', desc: 'Finished every lesson' },
}

function freshEmpty() {
  return { xp: 0, lessons: {}, badges: [], streak: { count: 0, last: null } }
}

function read() {
  if (typeof window === 'undefined') return freshEmpty()
  try {
    const raw = localStorage.getItem(KEY)
    const p = raw ? JSON.parse(raw) : null
    if (!p || typeof p !== 'object') return freshEmpty()
    // Build a fresh object (never share references with a module constant, or
    // mutations in completeLesson would corrupt future reads).
    return {
      xp: typeof p.xp === 'number' ? p.xp : 0,
      lessons: p.lessons && typeof p.lessons === 'object' ? p.lessons : {},
      badges: Array.isArray(p.badges) ? p.badges : [],
      streak: p.streak && typeof p.streak === 'object' ? p.streak : { count: 0, last: null },
    }
  } catch {
    return freshEmpty()
  }
}

function write(state) {
  if (typeof window === 'undefined') return
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch {}
  listeners.forEach(fn => { try { fn(state) } catch {} })
}

export function getState() { return read() }

export function subscribe(fn) {
  listeners.add(fn)
  const onStorage = (e) => { if (e.key === KEY) fn(read()) }
  if (typeof window !== 'undefined') window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(fn)
    if (typeof window !== 'undefined') window.removeEventListener('storage', onStorage)
  }
}

// ---- Levels ----
export function levelFor(xp) {
  let idx = 0
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) idx = i
  const current = LEVELS[idx]
  const next = LEVELS[idx + 1] || null
  const floor = current.min
  const ceil = next ? next.min : current.min
  const pct = next ? Math.min(100, Math.round(((xp - floor) / (ceil - floor)) * 100)) : 100
  return { index: idx, name: current.name, next, floor, ceil, pct }
}

// ---- Progress / unlocks ----
export function isLessonDone(id, state = read()) {
  return Boolean(state.lessons[id])
}

export function trackProgress(track, state = read()) {
  const total = track.lessons.length
  const done = track.lessons.filter(l => state.lessons[l.id]).length
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0, complete: total > 0 && done === total }
}

// A track is unlocked if it's the first, or the previous track is fully complete.
export function isTrackUnlocked(trackId, state = read()) {
  const idx = TRACKS.findIndex(t => t.id === trackId)
  if (idx <= 0) return true
  const prev = TRACKS[idx - 1]
  if (prev.comingSoon) return true
  return trackProgress(prev, state).complete
}

// A lesson is unlocked if its track is unlocked and the previous lesson in the
// track is done (first lesson of an unlocked track is always open).
export function isLessonUnlocked(trackId, lessonId, state = read()) {
  const track = TRACKS.find(t => t.id === trackId)
  if (!track || !isTrackUnlocked(trackId, state)) return false
  const i = track.lessons.findIndex(l => l.id === lessonId)
  if (i <= 0) return true
  return Boolean(state.lessons[track.lessons[i - 1].id])
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

function bumpStreak(state) {
  const today = todayStr()
  const last = state.streak.last
  if (last === today) return state.streak
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  const count = last === y ? state.streak.count + 1 : 1
  return { count, last: today }
}

function grant(state, badgeId) {
  if (BADGES[badgeId] && !state.badges.includes(badgeId)) state.badges.push(badgeId)
}

// Complete a lesson: award XP once, update streak + badges. Returns the new
// state plus what was newly earned (for the celebration screen).
export function completeLesson({ trackId, lessonId, baseXp, correct, totalQuestions }) {
  const state = read()
  const already = Boolean(state.lessons[lessonId])
  const quizXp = (correct || 0) * 10
  const perfect = totalQuestions > 0 && correct === totalQuestions
  const perfectBonus = perfect ? 25 : 0
  const gained = already ? 0 : (baseXp + quizXp + perfectBonus)

  const earnedBadges = []
  const before = new Set(state.badges)

  if (!already) {
    state.lessons[lessonId] = { correct, total: totalQuestions, perfect, ts: Date.now() }
    state.xp += gained
    if (Object.keys(state.lessons).length === 1) grant(state, 'first-lesson')
  }
  if (perfect) grant(state, 'perfect-quiz')

  state.streak = bumpStreak(state)
  if (state.streak.count >= 3) grant(state, 'streak-3')
  if (state.streak.count >= 7) grant(state, 'streak-7')

  // track completion badges
  const track = TRACKS.find(t => t.id === trackId)
  if (track && trackProgress(track, state).complete) grant(state, `track-${track.id}`)

  // completionist — only once the whole curriculum is live (no coming-soon tracks),
  // so finishing the only available track doesn't prematurely grant the crown.
  const curriculumComplete = TRACKS.every(t => !t.comingSoon)
  const allLessons = TRACKS.flatMap(t => t.lessons)
  if (curriculumComplete && allLessons.length && allLessons.every(l => state.lessons[l.id])) {
    grant(state, 'completionist')
  }

  for (const b of state.badges) if (!before.has(b)) earnedBadges.push(b)

  write(state)
  return { state, gained, perfect, earnedBadges, alreadyDone: already }
}

export function resetProgress() {
  write(freshEmpty())
}
