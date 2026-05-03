import Link from "next/link"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-32 border-t border-cream-200 bg-cream-100/60 paper-texture">
      <div className="magazine-layout py-16">
        <div className="mb-14 pb-14 border-b border-cream-200 max-w-2xl">
          <h2 className="font-display text-3xl text-charcoal-900 mb-3 leading-tight">
            Weekly Notes
          </h2>
          <p className="text-charcoal-600 text-sm leading-relaxed mb-6 max-w-lg">
            Subscribe for weekly writing on community, cities, and authentic connection. Reflections from building life and community in New York City.
          </p>
          <div className="bg-cream-50 border border-cream-200 p-5 md:p-6">
            <iframe
              src="https://georgiekelsey.substack.com/embed"
              width="100%"
              height="150"
              style={{ border: "none", background: "transparent" }}
              frameBorder="0"
              scrolling="no"
            ></iframe>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          <div className="col-span-2 md:col-span-2 max-w-sm">
            <h2 className="font-display text-2xl leading-tight mb-3">Georgie Kelsey</h2>
            <p className="text-charcoal-600 text-sm leading-relaxed">
              Writer and community builder, co-founder of{" "}
              <a href="https://fount.nyc" className="editorial-link">
                FOUNT Church NYC
              </a>
              {" "}with{" "}
              <a href="https://joshkelsey.org" className="editorial-link">
                Josh Kelsey
              </a>
              . Writing on community, cities, and what it means to build authentic connection in a disconnected world.
            </p>
          </div>

          <div>
            <h3 className="editorial-byline mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="text-charcoal-700 hover:text-sage-600 transition-colors">About</Link></li>
              <li><Link href="/writing" className="text-charcoal-700 hover:text-sage-600 transition-colors">Writing</Link></li>
              <li><Link href="/training" className="text-charcoal-700 hover:text-sage-600 transition-colors">Training</Link></li>
              <li><Link href="/press" className="text-charcoal-700 hover:text-sage-600 transition-colors">Press</Link></li>
              <li><Link href="/newsletter" className="text-charcoal-700 hover:text-sage-600 transition-colors">Newsletter</Link></li>
              <li><Link href="/contact" className="text-charcoal-700 hover:text-sage-600 transition-colors">Contact</Link></li>
              <li><a href="https://joshkelsey.org" className="text-charcoal-700 hover:text-sage-600 transition-colors">Josh Kelsey</a></li>
            </ul>
          </div>

          <div>
            <h3 className="editorial-byline mb-4">Connect</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="https://georgiekelsey.substack.com" className="text-charcoal-700 hover:text-sage-600 transition-colors" target="_blank" rel="me noopener noreferrer">Substack</a></li>
              <li><a href="https://medium.com/@georgiekelsey" className="text-charcoal-700 hover:text-sage-600 transition-colors" target="_blank" rel="me noopener noreferrer">Medium</a></li>
              <li><a href="https://www.linkedin.com/in/georgie-kelsey/" className="text-charcoal-700 hover:text-sage-600 transition-colors" target="_blank" rel="me noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://twitter.com/georgiekelsey" className="text-charcoal-700 hover:text-sage-600 transition-colors" target="_blank" rel="me noopener noreferrer">Twitter</a></li>
              <li><a href="https://www.instagram.com/georgieclaire/" className="text-charcoal-700 hover:text-sage-600 transition-colors" target="_blank" rel="me noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.facebook.com/georgie.kelsey" className="text-charcoal-700 hover:text-sage-600 transition-colors" target="_blank" rel="me noopener noreferrer">Facebook</a></li>
              <li><a href="https://fount.nyc" className="text-charcoal-700 hover:text-sage-600 transition-colors" rel="me">FOUNT Church</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-cream-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-charcoal-500 font-sans">
          <p>© {year} Georgie Kelsey. All rights reserved.</p>
          <p className="italic font-serif text-sm text-sage-700">
            Building community, one story at a time.
          </p>
        </div>
      </div>
    </footer>
  )
}
