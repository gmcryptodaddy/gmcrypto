// components/NewsWire.js
// Renders the news wire as text-only cards (no images) that link out to the
// original article at its source.

import { useState, useEffect } from 'react'

function timeAgo(ts) {
  if (!ts) return ''
  const diff = (Date.now() - ts) / 1000
  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

export default function NewsWire({ items }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!items || items.length === 0) {
    return <div className="wire-empty">The wire is quiet right now — check back shortly.</div>
  }

  return (
    <div className="wire">
      {items.map((it, i) => (
        <a
          key={it.link + i}
          href={it.link}
          target="_blank"
          rel="noopener noreferrer"
          className="wire-item"
        >
          <div className="wire-item-top">
            <span className="wire-source">{it.source}</span>
            {mounted && it.ts && <span className="wire-time">{timeAgo(it.ts)}</span>}
          </div>
          <div className="wire-headline">{it.title}</div>
          {it.summary && <div className="wire-summary">{it.summary}</div>}
          <span className="wire-readmore">Read on {it.source} →</span>
        </a>
      ))}
    </div>
  )
}
