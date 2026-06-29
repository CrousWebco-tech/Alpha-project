'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import AlphaLogo from './AlphaLogo'
import { whatsappUrl } from '../../lib/site.config'

const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Our Work', href: '/#gallery' },
  { label: 'Why Us', href: '/#why' },
  { label: 'Terms', href: '/terms' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const wa = whatsappUrl()

  // Hide the public navigation on admin pages.
  if (pathname?.startsWith('/admin')) return null

  const toggleMenu = () => setIsOpen(!isOpen)

  const menuVariants = {
    closed: { opacity: 0, y: -20 },
    open: { opacity: 1, y: 0 },
  }
  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 },
  }

  return (
    <nav className="sticky top-0 z-50 bg-alpha-navy/90 backdrop-blur-lg border-b border-alpha-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link href="/" className="flex items-center group">
            <AlphaLogo size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-alpha-steel hover:text-alpha-green transition-alpha"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green !px-6 !py-2.5"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 text-alpha-white hover:text-alpha-green transition-alpha"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            className="lg:hidden pb-4 space-y-2 border-t border-alpha-line"
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                variants={itemVariants}
                initial="closed"
                animate="open"
                transition={{ delay: index * 0.05 }}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-alpha-steel hover:text-alpha-green hover:bg-alpha-navy-light transition-alpha rounded-md"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              initial="closed"
              animate="open"
              transition={{ delay: navLinks.length * 0.05 }}
              onClick={() => setIsOpen(false)}
              className="btn-green w-full mt-4"
            >
              Get a Quote
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>
        )}
      </div>
    </nav>
  )
}
