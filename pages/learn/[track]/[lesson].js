// pages/learn/[track]/[lesson].js
import Head from 'next/head'
import Link from 'next/link'
import Navbar from '../../../components/Navbar'
import Ticker from '../../../components/Ticker'
import Footer from '../../../components/Footer'
import LearnHeader from '../../../components/LearnHeader'
import LessonContent from '../../../components/LessonContent'
import LessonQuiz from '../../../components/LessonQuiz'
import { getTrack, getLesson, nextLesson, TRACKS } from '../../../lib/curriculum'

export default function LessonPlayer({ trackId, lessonId }) {
  const track = getTrack(trackId)
  const lesson = getLesson(trackId, lessonId)

  if (!lesson || !lesson.blocks) {
    return (
      <>
        <Ticker />
        <Navbar />
        <div className="lesson-page">
          <p className="lesson-notfound">This lesson isn’t available yet. <Link href="/learn">Back to the Academy →</Link></p>
          <Footer />
        </div>
      </>
    )
  }

  const nxt = nextLesson(trackId, lessonId)

  return (
    <>
      <Head>
        <title>{lesson.title} — GM Crypto Academy</title>
        <meta name="description" content={`${lesson.title}: a GM Crypto Academy lesson.`} />
      </Head>

      <Ticker />
      <Navbar />

      <div className="lesson-page">
        <div className="markets-breadcrumbs">
          <Link href="/">Home</Link>
          <span className="sep">/</span>
          <Link href="/learn">Academy</Link>
          <span className="sep">/</span>
          <span>{track.title}</span>
        </div>

        <LearnHeader />

        <div className="lesson-hero">
          <span className="lesson-hero-emoji">{lesson.emoji}</span>
          <h1 className="lesson-hero-title">{lesson.title}</h1>
          <div className="lesson-hero-meta">{track.title} · {lesson.minutes} min read · {lesson.xp} XP</div>
        </div>

        <LessonContent key={`c-${lessonId}`} blocks={lesson.blocks} />

        <LessonQuiz key={`q-${lessonId}`} trackId={trackId} lesson={lesson} nextInfo={nxt} />

        <Footer />
      </div>
    </>
  )
}

export async function getStaticPaths() {
  const paths = []
  for (const t of TRACKS) {
    if (t.comingSoon) continue
    for (const l of t.lessons) {
      if (l.blocks) paths.push({ params: { track: t.id, lesson: l.id } })
    }
  }
  return { paths, fallback: false }
}

export async function getStaticProps({ params }) {
  return { props: { trackId: params.track, lessonId: params.lesson } }
}
