// lib/curriculum.js
// The GM Crypto Academy curriculum. Track 1 is fully written; Tracks 2–5 are the
// roadmap (comingSoon) and get filled in later batches.
//
// Lesson block types used by the lesson player:
//   { type: 'p',       text }                              paragraph
//   { type: 'h',       text }                              sub-heading
//   { type: 'callout', variant: 'tip'|'warn'|'info', text} highlighted note
//   { type: 'term',    term, text }                        key-term definition
//   { type: 'example', title, text }                       worked example / case
//   { type: 'check',   q, options:[], answer, explain }    inline gut-check
// Quiz question: { q, options:[], answer, explain }

export const TRACKS = [
  {
    id: 'basics',
    title: 'Crypto Basics',
    emoji: '🟢',
    color: '#4caf50',
    blurb: 'Start here. What crypto is, why it exists, and how to not lose your money on day one.',
    lessons: [
      {
        id: 'what-is-money',
        title: 'What Is Money, Really?',
        emoji: '💰',
        minutes: 4,
        xp: 50,
        blocks: [
          { type: 'p', text: "Before we touch crypto, a quick question most people never ask: what actually *is* money? A $20 bill isn't valuable because of the paper. It's valuable because everyone agrees it is. That's it. Money is a shared story." },
          { type: 'p', text: "Throughout history money has been shells, salt, gold, and paper. What they share is that a group of people agreed to treat them as a way to store value and trade. Money really does three jobs: a way to pay (medium of exchange), a way to price things (unit of account), and a way to hold value over time (store of value)." },
          { type: 'term', term: 'Fiat money', text: "Government-issued money (like the US dollar or euro) that isn't backed by a physical commodity. Its value comes from trust in the government and the fact that everyone accepts it. 'Fiat' is Latin for 'let it be done.'" },
          { type: 'callout', variant: 'info', text: "Fiat money can be printed. When a lot more is printed, each unit tends to buy less over time — that's inflation. This is a big part of *why* Bitcoin was invented." },
          { type: 'check', q: "Why is a $20 bill worth $20?", options: ["The paper is rare and expensive", "Because everyone agrees to accept it as money", "It's backed by gold in a vault"], answer: 1, explain: "Modern money works on collective trust and acceptance, not a physical backing." },
          { type: 'p', text: "Hold onto this idea: money is whatever a group agrees to use. Crypto is a group agreeing to use a new kind — one that no single government controls. Whether that's a good idea is exactly what the rest of this track will help you judge for yourself." },
        ],
        quiz: [
          { q: "What are the three classic jobs of money?", options: ["Spend, save, invest", "Medium of exchange, unit of account, store of value", "Print, lend, tax"], answer: 1, explain: "Money is a way to pay, a way to price, and a way to store value." },
          { q: "What does 'fiat' money mean?", options: ["Money backed by gold", "Government-issued money not backed by a commodity", "Digital-only money"], answer: 1, explain: "Fiat is government money whose value rests on trust and acceptance, not a physical backing." },
          { q: "Inflation means…", options: ["Each unit of money tends to buy less over time", "Money becomes rarer", "The government runs out of paper"], answer: 0, explain: "When money supply grows faster than the economy, purchasing power tends to fall." },
        ],
      },
      {
        id: 'what-is-bitcoin',
        title: 'What Is Bitcoin?',
        emoji: '₿',
        minutes: 5,
        xp: 50,
        blocks: [
          { type: 'p', text: "In 2008, an anonymous person (or group) called Satoshi Nakamoto published a 9-page paper describing Bitcoin: digital money that works without a bank in the middle. In January 2009 the software went live. Nobody knows who Satoshi is to this day." },
          { type: 'p', text: "The big idea: instead of a bank keeping the ledger of who owns what, thousands of computers around the world keep identical copies of the ledger and agree on it together. No CEO, no headquarters, no off switch." },
          { type: 'h', text: "Why people care about it" },
          { type: 'p', text: "Two properties get the attention. First, it's *scarce* — the code says there will only ever be 21 million bitcoin, period. You can't print more. Second, it's *permissionless* — anyone with an internet connection can hold it and send it, without asking anyone's permission." },
          { type: 'callout', variant: 'tip', text: "'Bitcoin' (capital B) usually means the network. 'bitcoin' or BTC (lowercase) means the coin itself. And you don't have to buy a whole one — each bitcoin splits into 100 million tiny units called 'sats'." },
          { type: 'term', term: 'Decentralized', text: "No single person, company, or government is in control. The network runs on many independent computers that have to agree. This makes it hard to censor or shut down — but also means there's no customer-support line if you mess up." },
          { type: 'callout', variant: 'warn', text: "Decentralization cuts both ways. Nobody can freeze your bitcoin — but nobody can recover it for you either. If you lose access, it's gone. We'll cover how to not do that in the Wallets lesson." },
          { type: 'check', q: "How many bitcoin will ever exist?", options: ["Unlimited — more are printed each year", "21 million, fixed in the code", "1 billion"], answer: 1, explain: "Bitcoin's fixed 21 million supply is one of its core selling points." },
        ],
        quiz: [
          { q: "Who created Bitcoin?", options: ["The US Federal Reserve", "An anonymous figure called Satoshi Nakamoto", "Elon Musk"], answer: 1, explain: "Satoshi Nakamoto's identity remains unknown." },
          { q: "What makes Bitcoin 'decentralized'?", options: ["It's run by one big company", "Many independent computers keep the ledger and must agree — no single controller", "It's controlled by a government"], answer: 1, explain: "No single party is in charge; the network is run collectively." },
          { q: "What's a 'sat'?", options: ["A type of wallet", "The smallest unit of a bitcoin (1/100,000,000)", "A Bitcoin competitor"], answer: 1, explain: "You can own a tiny fraction of a bitcoin — sats make that possible." },
        ],
      },
      {
        id: 'blockchain-plain',
        title: 'Blockchain in Plain English',
        emoji: '⛓️',
        minutes: 5,
        xp: 50,
        blocks: [
          { type: 'p', text: "'Blockchain' sounds intimidating. It's really just a shared record book that everyone can see and nobody can secretly edit. Let's build the idea from scratch." },
          { type: 'p', text: "Imagine a notebook where every crypto transaction gets written down: 'Alice sent Bob 1 coin.' Now imagine that notebook is copied across thousands of computers worldwide, and they constantly check each other's copies match. To cheat, you'd have to change the notebook on thousands of machines at once, faster than they can catch you. In practice, that's not feasible." },
          { type: 'h', text: "Why 'block' and 'chain'?" },
          { type: 'p', text: "Transactions are bundled into 'blocks' (think: a page of the notebook). Each new block is mathematically linked to the one before it, forming a 'chain.' If someone tampered with an old page, the link breaks and everyone instantly notices. That's what makes the history tamper-evident." },
          { type: 'term', term: 'Ledger', text: "A record of transactions. A blockchain is a 'distributed ledger' — the same record held by many participants at once, instead of one bank holding the only copy." },
          { type: 'callout', variant: 'info', text: "Public blockchains are transparent: anyone can look up any transaction. Addresses are pseudonymous (random-looking strings, not your name) — but the money flows are visible to everyone forever. Crypto is far less 'anonymous' than people assume." },
          { type: 'check', q: "Why is it hard to cheat a blockchain?", options: ["A bank reviews every transaction", "You'd have to alter the record on thousands of computers at once", "The police monitor it"], answer: 1, explain: "The distributed, cross-checked copies make tampering impractical." },
          { type: 'p', text: "That's the whole magic trick: no trusted middleman, because the system is designed so cheating is caught automatically. Bitcoin was the first blockchain; thousands exist now, and most crypto you'll hear about lives on one." },
        ],
        quiz: [
          { q: "A blockchain is basically…", options: ["A private database owned by one company", "A shared, tamper-evident record copied across many computers", "A type of cryptocurrency wallet"], answer: 1, explain: "It's a distributed ledger that's very hard to secretly change." },
          { q: "Transactions are bundled into…", options: ["Folders", "Blocks that link together into a chain", "Wallets"], answer: 1, explain: "Blocks of transactions are chained together, making history tamper-evident." },
          { q: "Are public blockchain transactions private?", options: ["Yes, fully anonymous and hidden", "No — they're visible to everyone, tied to pseudonymous addresses", "Only the government can see them"], answer: 1, explain: "Activity is public and permanent; addresses are pseudonymous, not secret." },
        ],
      },
      {
        id: 'wallets-keys',
        title: 'Wallets & Keys',
        emoji: '🔑',
        minutes: 6,
        xp: 50,
        blocks: [
          { type: 'p', text: "This is the most important lesson in this track. Get this right and you avoid the mistake that costs beginners the most money: losing their own crypto." },
          { type: 'p', text: "A crypto 'wallet' doesn't actually hold coins — the coins live on the blockchain. Your wallet holds the *keys* that prove the coins are yours and let you move them. Think of it like a keychain, not a money box." },
          { type: 'term', term: 'Public key / address', text: "Like your email address or account number. You share it so people can send you crypto. Safe to give out." },
          { type: 'term', term: 'Private key / seed phrase', text: "Like the master password to your funds. Usually shown as 12 or 24 random words (a 'seed phrase'). Anyone who has it controls your crypto. NEVER share it, ever." },
          { type: 'callout', variant: 'warn', text: "Rule #1 of crypto: never share your seed phrase or type it into any website. No legitimate app, support agent, or giveaway will ever ask for it. If someone asks, it's a scam — 100% of the time." },
          { type: 'h', text: "Not your keys, not your coins" },
          { type: 'p', text: "There are two ways to hold crypto. On an exchange (like Coinbase), *they* hold the keys for you — convenient, but you're trusting them. In a self-custody wallet (like MetaMask or a hardware wallet), *you* hold the keys — full control, full responsibility. The phrase 'not your keys, not your coins' means: if you don't control the keys, you don't truly own the crypto." },
          { type: 'callout', variant: 'tip', text: "Write your seed phrase on paper and store it somewhere safe and private. Don't screenshot it, don't put it in your notes app, don't email it to yourself. Digital copies get stolen." },
          { type: 'check', q: "A support agent DMs you asking for your 12-word seed phrase to 'fix' your wallet. You…", options: ["Send it — they need it to help", "Never send it; this is always a scam", "Send only half of it to be safe"], answer: 1, explain: "No legitimate party ever needs your seed phrase. This is the #1 scam." },
        ],
        quiz: [
          { q: "Where do your coins actually live?", options: ["Inside the wallet app on your phone", "On the blockchain — the wallet holds the keys", "On the exchange's server only"], answer: 1, explain: "Coins live on-chain; your wallet holds the keys that control them." },
          { q: "Which can you safely share?", options: ["Your seed phrase", "Your public address", "Your private key"], answer: 1, explain: "Your public address is shareable; keys and seed phrases must stay secret." },
          { q: "'Not your keys, not your coins' means…", options: ["You should buy more coins", "If you don't control the private keys, you don't truly own the crypto", "Keys are optional"], answer: 1, explain: "Custody of the keys equals control of the funds." },
          { q: "The correct way to store a seed phrase is…", options: ["A screenshot in your photos", "Written on paper, stored privately and offline", "A note emailed to yourself"], answer: 1, explain: "Keep it offline and private; digital copies are a theft risk." },
        ],
      },
      {
        id: 'first-crypto',
        title: 'Buying Your First Crypto',
        emoji: '🛒',
        minutes: 5,
        xp: 50,
        blocks: [
          { type: 'p', text: "Okay, you understand the basics. Here's how buying actually works — and the mindset that keeps beginners from getting hurt." },
          { type: 'h', text: "The usual path" },
          { type: 'p', text: "Most people start on a centralized exchange — Coinbase, Kraken, Binance, etc. You sign up, verify your identity (this is legally required almost everywhere), link a bank card, and buy. The exchange holds it for you at first, which is fine while you're learning." },
          { type: 'term', term: 'Exchange', text: "A company where you can convert cash to crypto and back, and trade one coin for another. 'Centralized' exchanges are run by a company; 'decentralized' exchanges (DEXs) run on code — we cover those later." },
          { type: 'callout', variant: 'tip', text: "Start tiny. Buy an amount you'd be genuinely fine losing — like the cost of a coffee or a pizza — just to learn the mechanics of buying, holding, and sending. Experience beats theory." },
          { type: 'callout', variant: 'warn', text: "Only invest what you can afford to lose. Crypto is volatile — 20–30% swings in a week are normal. Never use rent money, never use money you'll need soon, and be extremely skeptical of anyone promising guaranteed returns. That's always a scam." },
          { type: 'h', text: "A healthier way to think about it" },
          { type: 'p', text: "Trying to perfectly time the bottom is a losing game even for pros. A common beginner-friendly approach is DCA — dollar-cost averaging — buying a small fixed amount on a schedule (say weekly) regardless of price. It removes the emotion and the guesswork." },
          { type: 'term', term: 'DCA (Dollar-Cost Averaging)', text: "Buying a fixed dollar amount at regular intervals instead of all at once. Smooths out the price you pay over time and takes emotion out of the decision." },
          { type: 'check', q: "What's a sensible first purchase?", options: ["Your entire savings, to maximize gains", "A tiny amount you're fine losing, to learn the ropes", "Money you need for rent next week"], answer: 1, explain: "Start small; the goal is learning, not getting rich on day one." },
        ],
        quiz: [
          { q: "Why do exchanges ask for your ID?", options: ["To steal your identity", "It's a legal requirement in most places", "It's optional and you can skip it"], answer: 1, explain: "Identity verification (KYC) is legally required at regulated exchanges." },
          { q: "What does DCA mean?", options: ["Don't Count Anything", "Dollar-Cost Averaging — buying fixed amounts on a schedule", "Digital Crypto Account"], answer: 1, explain: "DCA spreads purchases over time to reduce timing risk and emotion." },
          { q: "Someone guarantees you'll double your money in a month. This is…", options: ["A great opportunity", "Almost certainly a scam", "Normal for crypto"], answer: 1, explain: "Guaranteed returns don't exist. Promises like this are classic scams." },
        ],
      },
      {
        id: 'staying-safe',
        title: 'Staying Safe: Scams & Security',
        emoji: '🛡️',
        minutes: 6,
        xp: 50,
        blocks: [
          { type: 'p', text: "Crypto is a self-service world, which means you're your own bank — and your own security guard. The good news: almost all beginner losses come from a short list of scams. Learn them once and you dodge the vast majority." },
          { type: 'h', text: "The classics" },
          { type: 'p', text: "Fake support: someone DMs pretending to be support and asks for your seed phrase or to 'verify' your wallet on a site. Giveaway scams: 'send 1 ETH, get 2 back' — nobody gives away free money. Phishing sites: a fake copy of a real site that steals your keys when you connect. Pig butchering: a stranger (often via a 'wrong number' text or dating app) slowly builds trust, then lures you into a fake investment platform." },
          { type: 'callout', variant: 'warn', text: "If it's urgent, exclusive, or too good to be true, it's a scam. Scammers manufacture urgency ('act now or miss out') to stop you thinking. Slow down. Real opportunities don't evaporate in 10 minutes." },
          { type: 'h', text: "Your security checklist" },
          { type: 'p', text: "Never share your seed phrase. Bookmark real sites and only use the bookmark (don't click links in DMs or ads). Turn on two-factor authentication (2FA) using an authenticator app, not SMS. Double-check wallet addresses before sending — malware can swap what's on your clipboard. For larger amounts, use a hardware wallet (a physical device that keeps keys offline)." },
          { type: 'term', term: '2FA (Two-Factor Authentication)', text: "A second step to log in — usually a code from an app like Google Authenticator. Prefer app-based 2FA over text-message codes, which can be hijacked via 'SIM-swapping.'" },
          { type: 'callout', variant: 'tip', text: "A simple mental model: your seed phrase is like the keys to a house with no locksmith. Guard it like the most important password you own — because it is." },
          { type: 'check', q: "A 'wrong number' text turns into a friendly chat, then they mention a crypto platform making them rich. This is…", options: ["A lucky connection", "A 'pig butchering' scam — disengage", "A normal way to find investments"], answer: 1, explain: "This is a well-known long-con. Stop engaging and block." },
        ],
        quiz: [
          { q: "'Send 1 ETH and we'll send you 2 back' is…", options: ["A generous giveaway", "A scam — free-money offers are fake", "A staking reward"], answer: 1, explain: "Nobody doubles your money for free. It's always a scam." },
          { q: "Best type of 2FA to use?", options: ["SMS text codes", "An authenticator app", "No 2FA needed"], answer: 1, explain: "App-based 2FA avoids SIM-swap attacks that defeat SMS codes." },
          { q: "What's a hardware wallet?", options: ["An app on your phone", "A physical device that keeps your keys offline", "A type of exchange"], answer: 1, explain: "Hardware wallets store keys offline, protecting larger holdings." },
          { q: "Scammers create urgency because…", options: ["Good deals really are time-limited", "Pressure stops you from thinking clearly", "They're being helpful"], answer: 1, explain: "Manufactured urgency is a manipulation tactic — slow down." },
        ],
      },
    ],
  },

  // ---------- Roadmap (filled in later batches) ----------
  {
    id: 'mechanics', title: 'How It Works', emoji: '🔵', color: '#3b82f6', comingSoon: true,
    blurb: 'Under the hood: transactions, fees, mining vs staking, Ethereum, tokens, stablecoins.',
    lessons: [
      { id: 'tx-fees', title: 'Transactions & Fees', emoji: '⚙️' },
      { id: 'mining-staking', title: 'Mining vs Staking', emoji: '⛏️' },
      { id: 'what-is-ethereum', title: 'What Is Ethereum?', emoji: '💠' },
      { id: 'coins-tokens', title: 'Coins vs Tokens', emoji: '🪙' },
      { id: 'stablecoins', title: 'Stablecoins Explained', emoji: '🏦' },
    ],
  },
  {
    id: 'using', title: 'Using Crypto', emoji: '🟠', color: '#FF6B00', comingSoon: true,
    blurb: 'Putting it to work: exchanges, reading charts, market cap, DeFi basics, NFTs.',
    lessons: [
      { id: 'cex-dex', title: 'CEX vs DEX', emoji: '🔁' },
      { id: 'reading-charts', title: 'Reading a Price Chart', emoji: '📈' },
      { id: 'mcap-supply', title: 'Market Cap, Supply & Dominance', emoji: '📊' },
      { id: 'defi-basics', title: 'DeFi Basics', emoji: '🏛️' },
      { id: 'nfts-briefly', title: 'NFTs, Briefly', emoji: '🖼️' },
    ],
  },
  {
    id: 'deeper', title: 'Going Deeper', emoji: '🔴', color: '#ef4444', comingSoon: true,
    blurb: 'Level up: on-chain basics, Layer 2s, yield & risk, market cycles, managing risk.',
    lessons: [
      { id: 'onchain-basics', title: 'On-Chain Basics', emoji: '🔍' },
      { id: 'layer-2s', title: 'Layer 2s & Scaling', emoji: '🧱' },
      { id: 'yield-risk', title: 'Yield, Liquidity & Risk', emoji: '🌾' },
      { id: 'market-cycles', title: 'Market Cycles & Narratives', emoji: '🔄' },
      { id: 'managing-risk', title: 'Managing Risk Like an Adult', emoji: '🧠' },
    ],
  },
  {
    id: 'game', title: 'The Game Itself', emoji: '🟣', color: '#a855f7', comingSoon: true,
    blurb: 'How crypto actually moves: narratives, memecoins, airdrops, spotting alpha early, and not getting played by shills.',
    lessons: [
      { id: 'narratives-cycles', title: 'Narratives & Market Cycles', emoji: '🌊' },
      { id: 'memecoin-era', title: 'The Memecoin & Launchpad Era', emoji: '🐸' },
      { id: 'airdrop-seasons', title: 'Airdrop Seasons', emoji: '🪂' },
      { id: 'spotting-early', title: 'Spotting Narratives Early', emoji: '🔭' },
      { id: 'kols-shills', title: 'KOLs, Shills & Paid Promo', emoji: '📢' },
      { id: 'info-bubble', title: 'Building a Healthy Info Bubble', emoji: '🫧' },
    ],
  },
]

export function getTrack(id) {
  return TRACKS.find(t => t.id === id) || null
}
export function getLesson(trackId, lessonId) {
  const t = getTrack(trackId)
  if (!t) return null
  return (t.lessons || []).find(l => l.id === lessonId) || null
}
export function nextLesson(trackId, lessonId) {
  const t = getTrack(trackId)
  if (!t) return null
  const i = t.lessons.findIndex(l => l.id === lessonId)
  if (i >= 0 && i < t.lessons.length - 1) return { trackId, lesson: t.lessons[i + 1] }
  return null
}
