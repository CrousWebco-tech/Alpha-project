'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { siteConfig, whatsappUrl } from '../../lib/site.config'

export default function WhyUsSection() {
  const { whyUs } = siteConfig
  const wa = whatsappUrl()

  return (
    <section id="why" className="relative py-24 md:py-32 overflow-hidden bg-gradient-alpha">
      <div className="absolute inset-0 bg-grid opacity-40 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <span className="section-label">Why Choose Us</span>
          <h2 className="display-bold text-4xl md:text-5xl text-alpha-white">
            Quality workmanship. <span className="accent-green">On time. Every time.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-alpha p-6 space-y-3"
            >
              <CheckCircle2 className="w-9 h-9 text-alpha-green" />
              <h3 className="font-display font-semibold uppercase tracking-wide text-lg text-alpha-white">
                {item.title}
              </h3>
              <p className="text-sm text-alpha-steel leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl bg-gradient-green p-8 md:p-12 text-center shadow-glow"
        >
          <h3 className="font-display font-bold uppercase text-3xl md:text-4xl text-alpha-ink">
            Ready to start your next project?
          </h3>
          <p className="text-alpha-ink/80 mt-3 max-w-2xl mx-auto">
            Get a free, no-obligation quote today. No job too big or too small — we do it all.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-alpha-ink text-alpha-white font-semibold text-xs uppercase tracking-[0.14em] rounded-lg hover:bg-alpha-navy transition-alpha"
            >
              Message Us on WhatsApp
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-alpha-ink/10 border border-alpha-ink/30 text-alpha-ink font-semibold text-xs uppercase tracking-[0.14em] rounded-lg hover:bg-alpha-ink/20 transition-alpha"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
