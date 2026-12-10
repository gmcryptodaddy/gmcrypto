// components/LessonQuiz.js
import { useState } from 'react'
import Link from 'next/link'
import { completeLesson, BADGES } from '../lib/learn'

export default function LessonQuiz({ trackId, lesson, nextInfo }) {
  const quiz = lesson.quiz || []
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null) // completion result from engine

  const allAnswered = quiz.every((_, i) => answers[i] != null)
  const correct = quiz.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0)
  const submitted = result != null

  function pick(qi, oi) {
    if (submitted) return
    setAnswers(a => ({ ...a, [qi]: oi }))
  }

  function submit() {
    if (!allAnswered || submitted) return
    const r = completeLesson({
      trackId,
      lessonId: lesson.id,
      baseXp: lesson.xp,
      correct,
      totalQuestions: quiz.length,
    })
    setResult(r)
    if (typeof window !== 'undefined') window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }

  return (
    <div className="quiz">
      <h2 className="quiz-title">Quick quiz</h2>
      <p className="quiz-sub">Answer all {quiz.length} to finish the lesson and bank your XP.</p>

      {quiz.map((q, qi) => (
        <div key={qi} className="quiz-q">
          <div className="quiz-q-text">{qi + 1}. {q.q}</div>
          <div className="quiz-opts">
            {q.options.map((o, oi) => {
              let cls = 'quiz-opt'
              if (answers[qi] === oi) cls += ' picked'
              if (submitted) {
                if (oi === q.answer) cls += ' correct'
                else if (answers[qi] === oi) cls += ' wrong'
              }
              return (
                <button key={oi} className={cls} onClick={() => pick(qi, oi)} disabled={submitted}>
                  {o}
                </button>
              )
            })}
          </div>
          {submitted && (
            <div className={`quiz-explain ${answers[qi] === q.answer ? 'ok' : 'no'}`}>
              {answers[qi] === q.answer ? '✓ Correct. ' : '✗ '}{q.explain}
            </div>
          )}
        </div>
      ))}

      {!submitted ? (
        <button className="quiz-submit" onClick={submit} disabled={!allAnswered}>
          {allAnswered ? 'Submit & finish lesson' : 'Answer all questions to submit'}
        </button>
      ) : (
        <div className="quiz-result">
          <div className="quiz-result-score">
            You got {correct} / {quiz.length}{result.perfect ? ' — perfect! 💯' : ''}
          </div>
          {result.alreadyDone ? (
            <div className="quiz-result-xp">Lesson already completed — no new XP, but good review!</div>
          ) : (
            <div className="quiz-result-xp">+{result.gained} XP banked 🎉</div>
          )}
          {result.earnedBadges && result.earnedBadges.length > 0 && (
            <div className="quiz-result-badges">
              <div className="quiz-result-badges-label">Badge unlocked!</div>
              {result.earnedBadges.map(b => (
                <div key={b} className="quiz-result-badge">
                  <span className="quiz-result-badge-emoji">{BADGES[b]?.emoji}</span>
                  <span>
                    <strong>{BADGES[b]?.name}</strong>
                    <span className="quiz-result-badge-desc"> — {BADGES[b]?.desc}</span>
                  </span>
                </div>
              ))}
            </div>
          )}
          <div className="quiz-result-actions">
            {nextInfo ? (
              <Link href={`/learn/${nextInfo.trackId}/${nextInfo.lesson.id}`} className="quiz-next">
                Next: {nextInfo.lesson.title} →
              </Link>
            ) : (
              <Link href="/learn" className="quiz-next">Back to Academy →</Link>
            )}
            <Link href="/learn" className="quiz-back">Academy home</Link>
          </div>
        </div>
      )}
    </div>
  )
}
