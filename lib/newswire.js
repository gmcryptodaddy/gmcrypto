// lib/newswire.js
// Pulls headlines from a configurable list of crypto RSS feeds, de-duplicates
// (including near-identical stories from different outlets), and returns a clean
// list for the News Wire. Text + link only — no images/banners are rendered.
//
// To manage sources: add/remove a line below, or flip `enabled`.

export const NEWSWIRE_SOURCES = [
  { name: 'CoinDesk', feed: 'https://www.coindesk.com/arc/outboundfeeds/rss/', enabled: true },
  { name: 'Cointelegraph', feed: 'https://cointelegraph.com/rss', enabled: true },
  { name: 'Decrypt', feed: 'https://decrypt.co/feed', enabled: true },
  // Standard feeds — confirm they load for you, then flip to true:
  { name: 'The Block', feed: 'https://www.theblock.co/rss.xml', enabled: false },
  { name: 'CryptoSlate', feed: 'https://cryptoslate.com/feed/', enabled: false },
  { name: 'Bitcoin Magazine', feed: 'https://bitcoinmagazine.com/feed', enabled: false },
]

const MAX_ITEMS = 24
const MAX_AGE_HOURS = 48
const SUMMARY_LEN = 200
const SIMILARITY_THRESHOLD = 0.55 // 0–1; higher = only merge very similar headlines

// ---------- tiny XML helpers (no dependency) ----------
function decodeEntities(s) {
  return String(s)
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)))
}
function unwrapCdata(s) {
  const m = String(s).match(/<!\[CDATA\[([\s\S]*?)\]\]>/)
  return m ? m[1] : String(s)
}
function stripHtml(s) {
  return decodeEntities(unwrapCdata(s).replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim()
}
function getTag(block, name) {
  const re = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, 'i')
  const m = block.match(re)
  return m ? m[1].trim() : ''
}
function getAtomLink(block) {
  const links = [...block.matchAll(/<link\b([^>]*?)\/?>/gi)]
  let href = ''
  for (const l of links) {
    const attrs = l[1]
    const rel = (attrs.match(/rel="([^"]*)"/) || [])[1]
    const h = (attrs.match(/href="([^"]*)"/) || [])[1]
    if (h && (!rel || rel === 'alternate')) return h
    if (h && !href) href = h
  }
  return href
}

function parseFeed(xml, sourceName) {
  const isAtom = /<feed[\s>]/i.test(xml) && /<entry[\s>]/i.test(xml)
  const blocks = isAtom
    ? [...xml.matchAll(/<entry\b[\s\S]*?<\/entry>/gi)].map(m => m[0])
    : [...xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)].map(m => m[0])

  const out = []
  for (const b of blocks) {
    const title = stripHtml(getTag(b, 'title'))
    let link = isAtom
      ? getAtomLink(b)
      : stripHtml(getTag(b, 'link')) || (b.match(/<link[^>]*>([^<]+)/i) || [])[1] || ''
    const dateRaw = getTag(b, 'pubDate') || getTag(b, 'published') || getTag(b, 'updated') || getTag(b, 'dc:date')
    const descRaw = getTag(b, 'description') || getTag(b, 'summary') || getTag(b, 'content:encoded') || getTag(b, 'content')

    if (!title || !link) continue
    const ts = dateRaw ? Date.parse(dateRaw) : NaN
    out.push({
      title,
      link: String(link).trim(),
      source: sourceName,
      ts: isNaN(ts) ? null : ts,
      summary: stripHtml(descRaw),
    })
  }
  return out
}

async function fetchFeed(src) {
  try {
    const res = await fetch(src.feed, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; GMCryptoNewsBot/1.0; +https://www.gmcrypto.news)',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*',
      },
    })
    if (!res.ok) return []
    const xml = await res.text()
    return parseFeed(xml, src.name)
  } catch (e) {
    console.error('newswire fetch failed:', src.name, e.message)
    return []
  }
}

// ---------- de-duplication ----------
const STOP = new Set('the a an and or of to in on for with is are be as at by from that this it its has have will new'.split(' '))
function titleWords(t) {
  return t.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w))
}
function jaccard(a, b) {
  if (!a.length || !b.length) return 0
  const sa = new Set(a), sb = new Set(b)
  let inter = 0
  for (const w of sa) if (sb.has(w)) inter++
  return inter / new Set([...sa, ...sb]).size
}

export async function getNewsWire() {
  const enabled = NEWSWIRE_SOURCES.filter(s => s.enabled)
  const results = await Promise.all(enabled.map(fetchFeed))
  let items = results.flat()

  // recency filter (keep items with no date, just in case)
  const cutoff = Date.now() - MAX_AGE_HOURS * 3600 * 1000
  items = items.filter(i => i.ts == null || i.ts >= cutoff)

  // newest first (undated sink to the bottom)
  items.sort((a, b) => (b.ts || 0) - (a.ts || 0))

  // exact dedupe by canonical URL and by exact title
  const seenUrl = new Set(), seenTitle = new Set(), exact = []
  for (const i of items) {
    const u = i.link.split('#')[0].split('?')[0].toLowerCase()
    const t = i.title.toLowerCase().trim()
    if (!u || seenUrl.has(u) || seenTitle.has(t)) continue
    seenUrl.add(u); seenTitle.add(t)
    exact.push({ ...i, _words: titleWords(i.title) })
  }

  // near-duplicate dedupe: drop a later story whose headline is highly similar
  // to one we already kept within a 24h window (keeps the newest version).
  const kept = []
  for (const i of exact) {
    let dup = false
    for (const k of kept) {
      const dt = Math.abs((i.ts || 0) - (k.ts || 0))
      if (dt <= 24 * 3600 * 1000 && jaccard(i._words, k._words) >= SIMILARITY_THRESHOLD) { dup = true; break }
    }
    if (!dup) kept.push(i)
  }

  return kept.slice(0, MAX_ITEMS).map(({ _words, ...rest }) => ({
    ...rest,
    summary: rest.summary
      ? (rest.summary.length > SUMMARY_LEN ? rest.summary.slice(0, SUMMARY_LEN).trim() + '…' : rest.summary)
      : '',
  }))
}
