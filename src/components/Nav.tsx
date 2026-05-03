"use client"

import Link from 'next/link'
import { useState } from 'react'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="border-b border-cream-200 bg-cream-50/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="magazine-layout py-6">
        <div className="flex items-center justify-between">
          {/* Logo/Name */}
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              className="font-display text-2xl md:text-3xl font-medium text-charcoal-900 hover:text-sage-700 transition-colors"
            >
              Georgie Kelsey
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/about" className="magazine-nav">
              About
            </Link>
            <Link href="/writing" className="magazine-nav">
              Writing
            </Link>
            <Link href="/training" className="magazine-nav">
              Training
            </Link>
            <Link href="/press" className="magazine-nav">
              Press
            </Link>
            <Link href="/newsletter" className="magazine-nav">
              Newsletter
            </Link>
            <Link href="/contact" className="magazine-nav">
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-charcoal-700 hover:text-sage-600 focus:outline-none focus:text-sage-600 transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-6 pt-6 border-t border-cream-200">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/about" 
                className="magazine-nav block py-2"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/writing" 
                className="magazine-nav block py-2"
                onClick={() => setIsOpen(false)}
              >
                Writing
              </Link>
              <Link 
                href="/training" 
                className="magazine-nav block py-2"
                onClick={() => setIsOpen(false)}
              >
                Training
              </Link>
              <Link 
                href="/press" 
                className="magazine-nav block py-2"
                onClick={() => setIsOpen(false)}
              >
                Press
              </Link>
              <Link 
                href="/newsletter" 
                className="magazine-nav block py-2"
                onClick={() => setIsOpen(false)}
              >
                Newsletter
              </Link>
              <Link 
                href="/contact" 
                className="magazine-nav block py-2"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
