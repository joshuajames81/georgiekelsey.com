import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Listen | Conversations & Podcast | Georgie Kelsey',
  description: 'Conversations and podcast episodes hosted by Georgie Kelsey, including Daughters Conference recordings and the FOUNT podcast.',
  alternates: { canonical: 'https://georgiekelsey.com/listen' },
}

const podcastSchema = {
  "@context": "https://schema.org",
  "@type": "PodcastEpisode",
  name: "Mia Fieldes on Faith & Songwriting",
  description: "Georgie Kelsey and Josh Kelsey present Mia Fieldes, Grammy-nominated songwriter, sharing her story of faith and music. Recorded at Daughters Conference 2017.",
  datePublished: "2018-10-05",
  url: "https://open.spotify.com/episode/5pSTsz9kk86f4OolzSUtwZ",
  partOfSeries: { "@type": "PodcastSeries", name: "FOUNT", url: "https://fount.nyc" },
}

export default function ListenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(podcastSchema) }} />

      <header className="bg-white border-b-2 border-gray-900">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-4 border-b border-gray-200">
            <div className="flex items-center space-x-6 text-sm">
              <a href="https://fount.nyc" target="_blank" rel="noopener" className="literary-small hover:text-gray-900">FOUNT</a>
              <a href="https://georgiekelsey.substack.com" target="_blank" rel="noopener" className="literary-small hover:text-gray-900">SUBSTACK</a>
              <Link href="/about" className="literary-small hover:text-gray-900">ABOUT</Link>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="https://georgiekelsey.substack.com" target="_blank" rel="noopener" className="literary-small hover:text-gray-900">SUBSCRIBE</a>
            </div>
          </div>
          <div className="py-6">
            <h1 className="masthead-title"><Link href="/">GEORGIE KELSEY</Link></h1>
          </div>
          <nav className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-8">
                <Link href="/" className="nav-menu nav-item hover:text-gray-900">HOME</Link>
                <Link href="/about" className="nav-menu nav-item hover:text-gray-900">ABOUT</Link>
                <Link href="/writing" className="nav-menu nav-item hover:text-gray-900">WRITING</Link>
                <Link href="/watch" className="nav-menu nav-item hover:text-gray-900">WATCH</Link>
                <Link href="/listen" className="nav-menu nav-item hover:text-gray-900 underline">LISTEN</Link>
              </div>
              <div className="flex items-center">
                <a href="https://georgiekelsey.substack.com" target="_blank" rel="noopener" className="literary-button">SUBSCRIBE</a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="literary-caps mb-4">Listen</div>
            <h2 className="literary-title">Conversations and Podcast</h2>
            <div className="literary-rule w-16 mx-auto mt-6"></div>
            <p className="literary-body mt-8 max-w-2xl mx-auto">Conversations Georgie has hosted, including episodes from Daughters Conference, founded by Georgie in 2017.</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="mb-12">
              <div className="literary-caps mb-3">Daughters Conference</div>
              <h3 className="literary-heading text-2xl mb-4">Mia Fieldes on Faith and Songwriting</h3>
              <div className="mb-6">
                <iframe data-testid="embed-iframe" style={{ borderRadius: '12px' }} src="https://open.spotify.com/embed/episode/5pSTsz9kk86f4OolzSUtwZ?utm_source=generator" width="100%" height="232" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
              </div>
              <p className="literary-body mb-2">Recorded at Daughters Conference 2017, founded by Georgie Kelsey. Georgie and Josh hosted Grammy-nominated songwriter Mia Fieldes for a conversation on faith, music, and the stories that shape us.</p>
              <p className="literary-small text-gray-600">October 5, 2018 · 46 min</p>
            </div>

            <div className="border-t border-gray-200 pt-8 text-center">
              <p className="literary-body text-gray-600">More episodes coming soon.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t-2 border-gray-900 bg-gray-50 py-12 mt-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center literary-small text-gray-600">
          <p>© 2026 Georgie Kelsey</p>
        </div>
      </footer>
    </>
  )
}
