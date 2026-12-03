// pages/news.js
import Head from 'next/head'
import Navbar from '../components/Navbar'
import Ticker from '../components/Ticker'
import Footer from '../components/Footer'
import NewsWire from '../components/NewsWire'
import { getNewsWire } from '../lib/newswire'

export default function NewsPage({ items }) {
  return (
    <>
      <Head>
        <title>Crypto News Wire — GM Crypto News</title>
        <meta name="description" content="The latest crypto headlines from across the industry, updated continuously. Tap any story to read it at the source." />
      </Head>

      <Ticker />
      <Navbar />

      <div className="wire-page">
        <div className="wire-page-header">
          <div className="wire-page-dot" />
          <h1 className="wire-page-title">Crypto News Wire</h1>
        </div>
        <p className="wire-page-sub">
          The latest headlines from across the crypto industry. Updated continuously — tap any story to read it in full at the source.
        </p>

        <NewsWire items={items} />

        <div className="wire-page-note">
          Headlines and summaries belong to their respective publishers. GM Crypto News links out to the original articles.
        </div>

        <Footer />
      </div>
    </>
  )
}

export async function getStaticProps() {
  let items = []
  try {
    items = await getNewsWire()
  } catch (error) {
    console.error('News wire page error:', error)
  }
  return { props: { items }, revalidate: 600 } // refresh every 10 minutes
}
