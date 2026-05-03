import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Watch | Worship from FOUNT | Georgie Kelsey',
  description: 'Worship recordings hosted by Georgie and Josh Kelsey at FOUNT Church NYC, featuring Victory Boyd and other artists.',
  alternates: { canonical: 'https://georgiekelsey.com/watch' },
}

const psalm91Schema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Pastors Josh & Georgie Kelsey present Psalm 91 (Victory Boyd)",
  description: "Pastors Josh and Georgie Kelsey of FOUNT Church NYC present Victory Boyd's powerful rendition of Psalm 91.",
  thumbnailUrl: "https://i.ytimg.com/vi/Ma_SMyiEApc/maxresdefault.jpg",
  uploadDate: "2020-03-31",
  contentUrl: "https://www.youtube.com/watch?v=Ma_SMyiEApc",
  embedUrl: "https://www.youtube.com/embed/Ma_SMyiEApc",
}

const sparrowSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Pastors Josh & Georgie Kelsey present His Eye Is on the Sparrow (Victory Boyd)",
  description: "Pastors Josh and Georgie Kelsey of FOUNT Church NYC present Victory Boyd's powerful rendition of His Eye Is on the Sparrow.",
  thumbnailUrl: "https://i.ytimg.com/vi/pdOz5sxZlXU/maxresdefault.jpg",
  uploadDate: "2020-04-08",
  contentUrl: "https://www.youtube.com/watch?v=pdOz5sxZlXU",
  embedUrl: "https://www.youtube.com/embed/pdOz5sxZlXU",
}

export default function WatchPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(psalm91Schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sparrowSchema) }} />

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
                <Link href="/watch" className="nav-menu nav-item hover:text-gray-900 underline">WATCH</Link>
                <Link href="/listen" className="nav-menu nav-item hover:text-gray-900">LISTEN</Link>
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
            <div className="literary-caps mb-4">Watch</div>
            <h2 className="literary-title">Worship from FOUNT</h2>
            <div className="literary-rule w-16 mx-auto mt-6"></div>
            <p className="literary-body mt-8 max-w-2xl mx-auto">During COVID, Georgie and Josh hosted worship artists at FOUNT to bring hope and life to a world in darkness. These recordings have reached millions.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <div className="aspect-video w-full mb-4">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/Ma_SMyiEApc" title="Psalm 91 (Victory Boyd)" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
              </div>
              <h3 className="literary-heading text-xl mb-2">Psalm 91 with Victory Boyd</h3>
              <p className="literary-small text-gray-600 mb-2">Recorded March 2020 · 4.4M+ views</p>
              <p className="literary-body">A worship moment Georgie and Josh hosted at FOUNT, recorded with Victory Boyd during COVID to bring hope to a world in darkness.</p>
            </div>

            <div>
              <div className="aspect-video w-full mb-4">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/pdOz5sxZlXU" title="His Eye Is on the Sparrow (Victory Boyd)" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
              </div>
              <h3 className="literary-heading text-xl mb-2">His Eye Is on the Sparrow with Victory Boyd</h3>
              <p className="literary-small text-gray-600 mb-2">Recorded April 2020 · 565K+ views</p>
              <p className="literary-body">A timeless reminder that the God who watches over the sparrow watches over you. Hosted by Georgie and Josh at FOUNT.</p>
            </div>
          </div>

          <div className="text-center">
            <a href="https://www.youtube.com/@fountnyc" target="_blank" rel="noopener" className="literary-button">More on the FOUNT YouTube channel</a>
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
