// pages/learn.js
import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Ticker from '../components/Ticker'
import Footer from '../components/Footer'
import LearnHeader from '../components/LearnHeader'
import { TRACKS } from '../lib/curriculum'
import {
  getState, subscribe, isTrackUnlocked, isLessonUnlocked,
  isLessonDone, trackProgress, resetProgress,
} from '../lib/learn'

const EMPTY = { xp: 0, lessons: {}, badges: [], streak: { count: 0, last: null } }

export default function LearnPage() {
  const [state, setState] = useState(EMPTY)
  useEffect(() => {
    setState(getState())
    return subscribe(setState)
  }, [])

  return (
    <>
      <Head>
        <title>GM Crypto Academy — Learn Crypto</title>
        <meta name="description" content="Learn crypto from zero to degen. Interactive lessons, quizzes, XP and badges — free, no account needed." />
      </Head>

      <Ticker />
      <Navbar />

      <div className="learn-page">
        <div className="markets-breadcrumbs">
          <Link href="/">Home</Link>
          <span className="sep">/</span>
          <span>Academy</span>
        </div>

        <div className="learn-hero">
          <h1 className="learn-hero-title">GM Crypto Academy</h1>
          <p className="learn-hero-sub">
            Learn crypto from zero to advanced with free interactive lessons, quizzes, and hands-on practice. From “what is Bitcoin?” to spotting narratives early.
          </p>
        </div>

        <LearnHeader />

        <div className="learn-tracks">
          {TRACKS.map(track => {
            const unlocked = isTrackUnlocked(track.id, state)
            const prog = track.comingSoon ? null : trackProgress(track, state)
            const locked = track.comingSoon || !unlocked
            return (
              <div key={track.id} className={`track-card${locked ? ' locked' : ''}`} style={{ '--track': track.color }}>
                <div className="track-head">
                  <span className="track-emoji">{track.emoji}</span>
                  <div className="track-head-text">
                    <div className="track-title">
                      {track.title}
                      {track.comingSoon && <span className="track-tag">Coming soon</span>}
                      {!track.comingSoon && !unlocked && <span className="track-tag">🔒 Locked</span>}
                    </div>
                    <div className="track-blurb">{track.blurb}</div>
                  </div>
                </div>

                {prog && prog.total > 0 && (
                  <div className="track-progress">
                    <div className="track-progress-bar"><div style={{ width: `${prog.pct}%` }} /></div>
                    <span className="track-progress-label">{prog.done}/{prog.total}</span>
                  </div>
                )}

                <div className="track-lessons">
                  {track.lessons.map(lesson => {
                    const done = isLessonDone(lesson.id, state)
                    const canOpen = !track.comingSoon && isLessonUnlocked(track.id, lesson.id, state)
                    const status = done ? '✓' : canOpen ? '→' : '🔒'
                    const inner = (
                      <>
                        <span className="lesson-row-emoji">{lesson.emoji}</span>
                        <span className="lesson-row-title">{lesson.title}</span>
                        {lesson.minutes ? <span className="lesson-row-min">{lesson.minutes}m</span> : null}
                        <span className="lesson-row-status">{status}</span>
                      </>
                    )
                    return canOpen ? (
                      <Link key={lesson.id} href={`/learn/${track.id}/${lesson.id}`} className={`lesson-row${done ? ' done' : ''}`}>
                        {inner}
                      </Link>
                    ) : (
                      <div key={lesson.id} className="lesson-row disabled">{inner}</div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        <button
          className="learn-reset"
          onClick={() => {
            if (window.confirm('Reset all Academy progress? This cannot be undone.')) resetProgress()
          }}
        >
          Reset progress
        </button>

        <Footer />
      </div>
    </>
  )
}
