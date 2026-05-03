import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Georgie Kelsey | Writer & Community Builder',
  description: 'Writer and community builder, co-founder of FOUNT Church NYC with Josh Kelsey. On community, faith, and the things that endure.',
  openGraph: {
    title: 'Georgie Kelsey | Writer & Community Builder',
    description: 'Writer and community builder, co-founder of FOUNT Church NYC with Josh Kelsey. On community, faith, and the things that endure.',
    url: 'https://georgiekelsey.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Georgie Kelsey | Writer & Community Builder',
    description: 'Writer and community builder, co-founder of FOUNT Church NYC with Josh Kelsey.',
    site: '@georgiekelsey',
    creator: '@georgiekelsey',
  },
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://georgiekelsey.com/#person",
  name: "Georgie Kelsey",
  alternateName: ["Georgina Kelsey", "Georgie Corbett Kelsey"],
  url: "https://georgiekelsey.com",
  jobTitle: "Writer, Community Builder, Co-founder of FOUNT Church NYC",
  worksFor: { "@type": "Organization", name: "FOUNT Church", url: "https://fount.nyc" },
  spouse: { "@type": "Person", name: "Josh Kelsey", url: "https://joshkelsey.org" },
  sameAs: [
    "https://joshkelsey.org",
    "https://fount.nyc",
    "https://twitter.com/georgiekelsey",
    "https://www.instagram.com/georgieclaire",
    "https://www.youtube.com/@fountnyc",
  ],
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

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
            <div className="flex items-center justify-between">
              <div className="animate-slide-right">
                <h1 className="masthead-title">GEORGIE KELSEY</h1>
              </div>
            </div>
          </div>

          <nav className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-8">
                <Link href="/" className="nav-menu nav-item hover:text-gray-900">HOME</Link>
                <Link href="/about" className="nav-menu nav-item hover:text-gray-900">ABOUT</Link>
                <Link href="/writing" className="nav-menu nav-item hover:text-gray-900">WRITING</Link>
                <Link href="/watch" className="nav-menu nav-item hover:text-gray-900">WATCH</Link>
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
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="scroll-trigger">
                <div className="literary-caps mb-6">Writer and Community Builder</div>
                <h2 className="literary-title mb-8">On community, faith, and the things that endure</h2>
                <div className="literary-rule"></div>
                <div className="space-y-6 mt-8">
                  <p className="literary-large">I am interested in the things that endure. Real conversations, lasting friendships, and the slow work of building community in a fast moving world.</p>
                  <p className="literary-body">I write about the moments where the sacred shows up in ordinary life. The conversations that matter, the stories that connect us across difference, and what it means to truly belong.</p>
                  <p className="literary-body">For over a decade, I have been part of building <a href="https://fount.nyc" target="_blank" rel="noopener" className="literary-link font-semibold">FOUNT Church NYC</a> with my husband <a href="https://joshkelsey.org" target="_blank" rel="noopener" className="literary-link font-semibold">Josh Kelsey</a>, learning what it means to create authentic connection in one of the world's most challenging cities.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="featured-sidebar scroll-trigger">
                <h3 className="featured-label">Recent Work</h3>
                <div className="featured-item">
                  <div className="featured-label">Coming Soon</div>
                  <h4 className="featured-title text-white">New writing in the works</h4>
                  <div className="featured-author text-gray-300">Essays on community, faith, and the things that endure are on the way.</div>
                </div>
                <div className="pt-4 mt-6 border-t border-gray-600">
                  <a href="https://georgiekelsey.substack.com" target="_blank" rel="noopener" className="literary-small text-gray-300 hover:text-white">SUBSCRIBE FOR UPDATES</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 scroll-trigger">
              <div className="literary-caps mb-4">About</div>
              <h3 className="literary-title mb-8">Georgie Kelsey</h3>
              <div className="literary-rule"></div>
              <div className="literary-body space-y-6 mt-8">
                <p className="drop-cap">Georgie Kelsey is a writer and community builder based between New York City and Sydney. She co-founded <a href="https://fount.nyc" target="_blank" rel="noopener" className="literary-link font-semibold">FOUNT Church NYC</a> with <a href="https://joshkelsey.org" target="_blank" rel="noopener" className="literary-link font-semibold">Josh Kelsey</a> in 2013, building a community that spans New York City with church plants in Paris and Berlin.</p>
                <p>She writes about community, faith, and what it means to build something that lasts in a fast moving world. Her work explores the intersection of faith and culture, the rhythms of life in the city, and the art of creating spaces where people can truly be known.</p>
              </div>
            </div>

            <div className="lg:col-span-1 scroll-trigger space-y-8">
              <div className="interactive-card aspect-[3/4] flex items-center justify-center text-gray-400 bg-gray-50">
                <img src="/georgie-kelsey-photo.jpg" alt="Georgie Kelsey" className="w-full h-full object-cover" />
              </div>
              <div className="interactive-card">
                <h5 className="literary-caps mb-4">Details</h5>
                <dl className="space-y-3 literary-small">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <dt className="text-gray-700">Location</dt>
                    <dd className="text-right text-gray-900 font-medium">New York and Sydney</dd>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <dt className="text-gray-700">Co-founded</dt>
                    <dd className="text-right text-gray-900 font-medium">FOUNT Church NYC, 2013</dd>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <dt className="text-gray-700">Focus</dt>
                    <dd className="text-right text-gray-900 font-medium">Community, Faith, Writing</dd>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <dt className="text-gray-700">Collaborator</dt>
                    <dd className="text-right">
                      <a href="https://joshkelsey.org" target="_blank" rel="noopener" className="literary-link font-medium">Josh Kelsey</a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-prose mx-auto text-center scroll-trigger">
            <div className="literary-caps mb-4">Substack</div>
            <h3 className="literary-heading mb-8">Weekly Notes on Community and Faith</h3>
            <div className="literary-rule w-16 mx-auto"></div>
            <p className="literary-body mb-10 mt-8">Subscribe to receive weekly writing on community, faith, and what it means to truly belong.</p>
            <a href="https://georgiekelsey.substack.com" target="_blank" rel="noopener" className="literary-button">Subscribe on Substack</a>
          </div>
        </div>
      </section>

      <footer className="border-t-2 border-gray-900 bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2 scroll-trigger">
              <h4 className="masthead-title text-2xl mb-6">GEORGIE KELSEY</h4>
              <p className="literary-body mb-6 max-w-md">Writer and community builder, co-founder of <a href="https://fount.nyc" target="_blank" rel="noopener" className="literary-link font-semibold">FOUNT Church NYC</a> with <a href="https://joshkelsey.org" target="_blank" rel="noopener" className="literary-link font-semibold">Josh Kelsey</a>. On community, faith, and the things that endure.</p>
            </div>
            <div className="scroll-trigger">
              <h5 className="literary-caps mb-4">Navigate</h5>
              <ul className="space-y-2 literary-small">
                <li><Link href="/about" className="literary-link">About</Link></li>
                <li><Link href="/writing" className="literary-link">Writing</Link></li>
                <li><Link href="/watch" className="literary-link">Watch</Link></li>
                <li><Link href="/listen" className="literary-link">Listen</Link></li>
                <li><Link href="/press" className="literary-link">Press</Link></li>
                <li><a href="https://georgiekelsey.substack.com" target="_blank" rel="noopener" className="literary-link">Substack</a></li>
              </ul>
            </div>
            <div className="scroll-trigger">
              <h5 className="literary-caps mb-4">Connect</h5>
              <ul className="space-y-2 literary-small">
                <li><a href="https://georgiekelsey.substack.com" target="_blank" rel="noopener" className="literary-link">Substack</a></li>
                <li><a href="https://twitter.com/georgiekelsey" target="_blank" rel="noopener" className="literary-link">Twitter</a></li>
                <li><a href="https://www.instagram.com/georgieclaire" target="_blank" rel="noopener" className="literary-link">Instagram</a></li>
                <li><a href="https://www.youtube.com/@fountnyc" target="_blank" rel="noopener" className="literary-link">YouTube (FOUNT)</a></li>
                <li><a href="https://about.me/georgiekelsey" target="_blank" rel="noopener" className="literary-link">About.me</a></li>
                <li><a href="https://fount.nyc" target="_blank" rel="noopener" className="literary-link">FOUNT Church</a></li>
                <li><a href="https://joshkelsey.org" target="_blank" rel="noopener" className="literary-link">Josh Kelsey</a></li>
              </ul>
            </div>
          </div>
          <div className="literary-rule mt-8 mb-6"></div>
          <div className="flex justify-between items-center literary-small text-gray-600">
            <p>© 2026 Georgie Kelsey</p>
            <p className="literary-subtitle">On community, faith, and the things that endure</p>
          </div>
        </div>
      </footer>

      <script
        dangerouslySetInnerHTML={{
          __html: `
            const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
            const observer = new IntersectionObserver((entries) => {
              entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
            }, observerOptions);
            document.addEventListener('DOMContentLoaded', () => {
              document.querySelectorAll('.scroll-trigger').forEach(el => observer.observe(el));
            });
          `
        }}
      />
    </>
  )
}
