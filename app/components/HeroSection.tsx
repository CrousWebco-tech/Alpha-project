'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { siteConfig, whatsappUrl } from '../../lib/site.config'

export default function HeroSection() {
  const { hero, brand, contact } = siteConfig
  const wa = whatsappUrl()

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 bg-gradient-hero"
    >
      {/* Circuit-style grid texture */}
      <div className="absolute inset-0 bg-grid opacity-60 -z-10" />

      {/* Decorative green glows */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-alpha-green/10 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-96 h-96 bg-alpha-green/5 rounded-full blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center py-12 lg:py-0">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="section-label section-label--start">{brand.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="display-bold text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] text-alpha-white"
            >
              {hero.headline}
              <span className="block accent-green">{hero.headlineAccent}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-xl text-alpha-steel leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              {hero.subheadline}
            </motion.p>

            {/* Sector chips */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="grid gap-3 sm:grid-cols-3 max-w-xl mx-auto lg:mx-0"
            >
              {hero.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg bg-alpha-navy-light border border-alpha-line px-4 py-3.5"
                >
                  <p className="font-display font-semibold uppercase tracking-wide text-base text-alpha-green">
                    {item.title}
                  </p>
                  <p className="text-alpha-steel text-sm mt-0.5">{item.description}</p>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-green">
                {hero.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#services" className="btn-outline-light">
                {hero.secondaryCta}
              </a>
            </motion.div>

            {/* Phone CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="flex items-center gap-2 justify-center lg:justify-start pt-2 text-alpha-steel"
            >
              <Phone className="w-4 h-4 text-alpha-green" />
              <span className="text-sm">Call us today</span>
              <a
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                className="font-display font-semibold text-lg text-alpha-white hover:text-alpha-green transition-alpha"
              >
                {contact.phone}
              </a>
            </motion.div>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-80 sm:h-96 lg:h-[34rem]"
          >
            <div className="absolute -inset-3 rounded-2xl bg-alpha-green/10 -z-10 lg:rotate-2" />

            {/* Experience badge */}
            <div className="absolute -top-4 -right-2 z-20 bg-gradient-green rounded-xl px-5 py-3 shadow-glow rotate-3 hidden sm:block">
              <p className="font-display font-bold text-2xl text-alpha-ink leading-none">
                {brand.yearsExperience}
              </p>
              <p className="text-[0.55rem] uppercase tracking-[0.2em] text-alpha-ink/80 text-center mt-1">
                Years Exp.
              </p>
            </div>

            <div
              className="relative w-full h-full rounded-2xl overflow-hidden shadow-alpha group bg-alpha-navy-light bg-cover bg-center"
              style={hero.image ? { backgroundImage: `url(${hero.image})` } : undefined}
            >
              {/* Placeholder content shown until a hero image is dropped in */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-grid">
                <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full border border-alpha-green/15" />
                <div className="absolute -bottom-20 -left-12 w-80 h-80 rounded-full border border-alpha-green/10" />
                <div className="relative text-center px-8">
                  <p className="font-display uppercase tracking-[0.2em] text-alpha-green text-sm mb-2">
                    One Team
                  </p>
                  <p className="font-display font-bold text-4xl md:text-5xl text-alpha-white leading-none uppercase">
                    Complete
                    <br />
                    Solutions
                  </p>
                  <div className="mx-auto my-4 h-px w-24 bg-gradient-to-r from-transparent via-alpha-green to-transparent" />
                  <p className="uppercase tracking-[0.25em] text-xs text-alpha-steel">
                    {brand.tagline}
                  </p>
                </div>
              </div>

              <div className="absolute inset-0 border-2 border-alpha-green/15 rounded-2xl group-hover:border-alpha-green/40 transition-alpha" />

              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute bottom-6 left-6 right-6 bg-alpha-navy/90 backdrop-blur rounded-xl p-4 border border-alpha-line"
              >
                <p className="font-display uppercase tracking-wide text-alpha-white text-center text-base">
                  No job too big or too small — <span className="accent-green">we do it all.</span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
