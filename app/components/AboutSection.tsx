'use client'

import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { siteConfig } from '../../lib/site.config'

export default function AboutSection() {
  const { about, brand } = siteConfig

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden bg-alpha-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="section-label section-label--start">About Alpha Projects</span>
            <h2 className="display-bold text-4xl md:text-5xl text-alpha-white">
              {about.heading}
            </h2>
            {about.body.map((para, i) => (
              <p key={i} className="text-lg text-alpha-steel leading-relaxed">
                {para}
              </p>
            ))}
            <div className="flex items-center gap-3 pt-2">
              <div className="grid place-items-center h-12 w-12 rounded-lg bg-alpha-green/15 border border-alpha-green/30">
                <ShieldCheck className="w-6 h-6 text-alpha-green" />
              </div>
              <div>
                <p className="font-display uppercase tracking-wide text-alpha-white">
                  Built on Quality. Focused on You.
                </p>
                <p className="text-sm text-alpha-steel">{brand.tagline}</p>
              </div>
            </div>
          </motion.div>

          {/* Right stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            {about.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="card-alpha p-6 text-center"
              >
                <p className="font-display font-bold text-4xl md:text-5xl text-alpha-green">
                  {stat.value}
                </p>
                <p className="text-sm text-alpha-steel uppercase tracking-[0.12em] mt-2">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
