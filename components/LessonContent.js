// components/LessonContent.js
import { useState } from 'react'

function InlineCheck({ q, options, answer, explain }) {
  const [picked, setPicked] = useState(null)
  return (
    <div className="lc-check">
      <div className="lc-check-q"><span aria-hidden="true">🤔</span> {q}</div>
      <div className="lc-check-opts">
        {options.map((o, i) => {
          let cls = 'lc-check-opt'
          if (picked != null) {
            if (i === answer) cls += ' correct'
            else if (i === picked) cls += ' wrong'
          }
          return (
            <button key={i} className={cls} disabled={picked != null} onClick={() => setPicked(i)}>
              {o}
            </button>
          )
        })}
      </div>
      {picked != null && (
        <div className={`lc-check-fb ${picked === answer ? 'ok' : 'no'}`}>
          {picked === answer ? '✓ ' : '✗ '}{explain}
        </div>
      )}
    </div>
  )
}

export default function LessonContent({ blocks }) {
  return (
    <div className="lesson-content">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h':
            return <h2 key={i} className="lc-h">{b.text}</h2>
          case 'callout':
            return (
              <div key={i} className={`lc-callout lc-${b.variant}`}>
                <span className="lc-callout-icon" aria-hidden="true">
                  {b.variant === 'warn' ? '⚠️' : b.variant === 'tip' ? '💡' : 'ℹ️'}
                </span>
                <p>{b.text}</p>
              </div>
            )
          case 'term':
            return (
              <div key={i} className="lc-term">
                <span className="lc-term-word">{b.term}</span>
                <p>{b.text}</p>
              </div>
            )
          case 'example':
            return (
              <div key={i} className="lc-example">
                {b.title && <div className="lc-example-title">{b.title}</div>}
                <p>{b.text}</p>
              </div>
            )
          case 'check':
            return <InlineCheck key={i} {...b} />
          case 'p':
          default:
            return <p key={i} className="lc-p">{b.text}</p>
        }
      })}
    </div>
  )
}
