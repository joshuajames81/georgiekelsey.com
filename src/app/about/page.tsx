import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Georgie Kelsey | Writer & Community Builder',
  description: 'Georgie Kelsey is a writer and community builder, co-founder of FOUNT Church NYC with Josh Kelsey. Featured in RELEVANT Magazine and Yahoo Finance for innovative community building.',
  openGraph: {
    title: 'About Georgie Kelsey | Writer & Community Builder', 
    description: 'Writer and community builder, co-founder of FOUNT Church NYC. Featured in RELEVANT Magazine and Yahoo Finance.',
    url: 'https://georgiekelsey.com/about',
  },
}

export default function AboutPage() {
  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section className="hero-gradient pt-16 md:pt-24 pb-16">
        <div className="magazine-layout">
          <div className="max-w-4xl">
            <div className="editorial-byline">
              About
            </div>
            <h1 className="editorial-header mb-8">
              Building authentic connection
              <br />
              <span className="text-sage-700">in disconnected cities</span>
            </h1>
            <p className="editorial-body text-xl leading-relaxed max-w-prose">
              I&rsquo;m Georgie Kelsey, a writer and community builder who has spent over a decade learning 
              what it means to create authentic connection in one of the world&rsquo;s most challenging cities.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-20">
        <div className="magazine-layout">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="prose prose-lg prose-sage max-w-none">
                <p className="text-xl leading-relaxed text-charcoal-700 mb-8">
                  In February 2013, Josh Kelsey and I moved from Sydney, Australia, to New York City with our 
                  six-month-old son, two suitcases, and a conviction we couldn&rsquo;t shake: that authentic 
                  community could be built even in the most anonymous places.
                </p>

                <h2 className="font-display text-2xl text-charcoal-900 mt-12 mb-6">The Beginning</h2>
                <p>
                  We arrived knowing hardly anyone. No building, no team, just an idea about launching something 
                  we called a &ldquo;Dinner Party&rdquo; in Williamsburg, Brooklyn. What we had was a burden for this city 
                  and a calling to build something that would last.
                </p>
                
                <p>
                  Thirteen years later, that idea has become FOUNT Church—a multi-location community spanning 
                  New York&rsquo;s five boroughs, with church plants in Paris and Berlin. But more than organizational 
                  growth, we&rsquo;ve learned what it means to create spaces where people can be known, where authentic 
                  relationships can flourish, and where community becomes the antidote to urban isolation.
                </p>

                <div className="pull-quote my-12">
                  The dinner table has become a form of resistance in a culture that values 
                  efficiency over depth, speed over presence.
                </div>

                <h2 className="font-display text-2xl text-charcoal-900 mt-12 mb-6">The Work</h2>
                <p>
                  Over 700 churches worldwide have now implemented our &ldquo;Dinner Party&rdquo; model for community building. 
                  There&rsquo;s something powerful in not having to explain what a connect group or cell group is—everyone 
                  knows what happens at a dinner party. You share food, you have real conversation, you connect.
                </p>

                <p>
                  My writing explores the intersection of faith and culture, the challenges of motherhood in the city, 
                  and what it looks like to build something meaningful in a fast-moving world. I&rsquo;m interested in the 
                  spaces between—the conversations that happen while cleaning up after dinner, the way people naturally 
                  cluster in kitchens, the art of lingering.
                </p>

                <h2 className="font-display text-2xl text-charcoal-900 mt-12 mb-6">Recognition</h2>
                <p>
                  Our approach to community building has been featured in{" "}
                  <a href="https://relevantmagazine.com/magazine/features/empire-state-of-change/" className="editorial-link">
                    RELEVANT Magazine
                  </a>
                  {" "}(alongside Tim Keller),{" "}
                  <a href="https://finance.yahoo.com/news/fount-churchs-josh-georgie-kelsey-144500826.html" className="editorial-link">
                    Yahoo Finance
                  </a>
                  ,{" "}
                  <a href="https://bmmagazine.co.uk/business/fount-church-on-building-community-in-a-fast-moving-city/" className="editorial-link">
                    Business Matters Magazine
                  </a>
                  , and{" "}
                  <a href="https://ceoworld.biz/2026/01/28/fount-church-building-a-people-first-movement-in-nyc/" className="editorial-link">
                    CEOWorld Magazine
                  </a>
                  {" "}for our innovative approach to building authentic community in urban environments.
                </p>

                <h2 className="font-display text-2xl text-charcoal-900 mt-12 mb-6">Life Between Cities</h2>
                <p>
                  I split my time between New York City and Sydney, writing about the challenges and joys of building 
                  community across cultures and continents. When I&rsquo;m not writing, you&rsquo;ll find me around a dinner table 
                  somewhere, probably asking too many questions and staying too late for the conversation.
                </p>

                <p>
                  I believe that some of the most important work in the world happens in the margins—in homes, 
                  around tables, in the quiet spaces where people feel safe enough to be known. My writing is an 
                  exploration of what it means to create and protect those spaces.
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                {/* Photo placeholder */}
                <div className="bg-cream-200 aspect-[3/4] flex items-center justify-center text-charcoal-400 mb-8">
                  <span className="font-sans text-sm">Photo Coming Soon</span>
                </div>

                {/* Quick Facts */}
                <div className="bg-cream-100 p-6 border border-cream-200">
                  <h3 className="editorial-byline mb-4">Quick Facts</h3>
                  <ul className="space-y-3 text-sm text-charcoal-700">
                    <li><strong>Based:</strong> New York City & Sydney</li>
                    <li><strong>Co-founded:</strong> FOUNT Church NYC (2013)</li>
                    <li><strong>Training:</strong> 700+ churches worldwide</li>
                    <li><strong>Focus:</strong> Community building, writing</li>
                    <li><strong>Family:</strong> Married to{" "}
                      <a href="https://joshkelsey.org" className="editorial-link">Josh Kelsey</a>
                    </li>
                  </ul>
                </div>

                {/* Press Coverage */}
                <div className="bg-sage-50 p-6 border border-sage-200">
                  <h3 className="editorial-byline mb-4">Press Coverage</h3>
                  <ul className="space-y-3 text-sm">
                    <li>
                      <a href="https://relevantmagazine.com/magazine/features/empire-state-of-change/" className="editorial-link">
                        RELEVANT Magazine
                      </a>
                      <div className="text-charcoal-500 text-xs">Empire State of Change (2018)</div>
                    </li>
                    <li>
                      <a href="https://finance.yahoo.com/news/fount-churchs-josh-georgie-kelsey-144500826.html" className="editorial-link">
                        Yahoo Finance
                      </a>
                      <div className="text-charcoal-500 text-xs">Community & Loneliness (2026)</div>
                    </li>
                    <li>
                      <a href="https://bmmagazine.co.uk/business/fount-church-on-building-community-in-a-fast-moving-city/" className="editorial-link">
                        Business Matters
                      </a>
                      <div className="text-charcoal-500 text-xs">Building Community (2026)</div>
                    </li>
                    <li>
                      <a href="https://ceoworld.biz/2026/01/28/fount-church-building-a-people-first-movement-in-nyc/" className="editorial-link">
                        CEOWorld Magazine
                      </a>
                      <div className="text-charcoal-500 text-xs">People-First Movement (2026)</div>
                    </li>
                  </ul>
                  <div className="mt-4">
                    <Link href="/press" className="magazine-nav text-sage-700">
                      View All Press →
                    </Link>
                  </div>
                </div>

                {/* Connect */}
                <div>
                  <h3 className="editorial-byline mb-4">Connect</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <a href="/newsletter" className="editorial-link">Subscribe to Newsletter</a>
                    </div>
                    <div>
                      <a href="https://georgiekelsey.substack.com" className="editorial-link">Substack</a>
                    </div>
                    <div>
                      <a href="https://medium.com/@georgiekelsey" className="editorial-link">Medium</a>
                    </div>
                    <div>
                      <a href="https://twitter.com/georgiekelsey" className="editorial-link">Twitter</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
