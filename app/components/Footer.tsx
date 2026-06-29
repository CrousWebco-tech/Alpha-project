'use client'

import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa'
import { Phone, Mail } from 'lucide-react'
import AlphaLogo from './AlphaLogo'
import { siteConfig, whatsappUrl } from '../../lib/site.config'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const pathname = usePathname()
  const { contact, social, services, brand, agency } = siteConfig
  const wa = whatsappUrl()

  // Hide the public footer on admin pages.
  if (pathname?.startsWith('/admin')) return null

  return (
    <footer className="bg-alpha-ink text-alpha-white border-t border-alpha-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <AlphaLogo size="md" />
            <p className="text-alpha-steel text-sm leading-relaxed">
              Professional, reliable and affordable mechanical, electrical, plumbing and
              construction solutions. {brand.tagline}.
            </p>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-alpha-green">
              Services
            </h4>
            <ul className="space-y-2">
              {services.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="text-alpha-steel hover:text-alpha-green transition-alpha text-sm"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-alpha-green">
              Company
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'About Us', href: '/#about' },
                { label: 'Our Work', href: '/#gallery' },
                { label: 'Why Choose Us', href: '/#why' },
                { label: 'Terms & Conditions', href: '/terms' },
                { label: 'Contact', href: '/#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-alpha-steel hover:text-alpha-green transition-alpha text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-alpha-green">
              Get In Touch
            </h4>
            <a
              href={`tel:${contact.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-alpha-steel hover:text-alpha-green transition-alpha text-sm"
            >
              <Phone className="w-4 h-4" /> {contact.phone}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2 text-alpha-steel hover:text-alpha-green transition-alpha text-sm break-all"
            >
              <Mail className="w-4 h-4 shrink-0" /> {contact.email}
            </a>
            <div className="flex gap-3 pt-1">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                className="grid place-items-center h-10 w-10 rounded-lg bg-alpha-navy-light border border-alpha-line text-alpha-steel hover:text-alpha-green hover:border-alpha-green/40 transition-alpha"
              >
                <FaWhatsapp className="w-5 h-5" />
              </a>
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                className="grid place-items-center h-10 w-10 rounded-lg bg-alpha-navy-light border border-alpha-line text-alpha-steel hover:text-alpha-green hover:border-alpha-green/40 transition-alpha"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-alpha-line pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-alpha-steel-dark text-sm">
              © {currentYear} {brand.name}. All rights reserved.
            </p>
            <p className="text-alpha-steel-dark text-sm">
              Website by{' '}
              <span className="text-alpha-green font-semibold tracking-wide">{agency.name}</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
