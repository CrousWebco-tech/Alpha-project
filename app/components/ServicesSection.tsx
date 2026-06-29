'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { siteConfig, whatsappUrl } from '../../lib/site.config'

export default function ServicesSection() {
  const [expanded, setExpanded] = useState<number | null>(null)
  const { services } = siteConfig

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section
      id="services"
      className="relative py-24 md:py-32 overflow-hidden bg-gradient-alpha"
    >
      <div className="absolute inset-0 bg-grid opacity-40 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <span className="section-label">Our Services</span>
          <h2 className="display-bold text-4xl md:text-5xl lg:text-6xl text-alpha-white">
            One team. <span className="accent-green">Complete solutions.</span>
          </h2>
          <p className="text-lg text-alpha-steel max-w-2xl mx-auto">
            Seven specialist divisions under one roof — for industrial, commercial and
            residential projects of every size.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            const isOpen = expanded === index
            const wa = whatsappUrl(`Hi Alpha Projects, I'd like a quote for ${service.title}.`)
            return (
              <motion.div key={service.title} variants={itemVariants}>
                <div className="relative h-full card-alpha overflow-hidden flex flex-col">
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-alpha-green/0 via-alpha-green to-alpha-green/0" />

                  <div className="p-6 space-y-4 flex-1 flex flex-col">
                    <div className="grid place-items-center h-14 w-14 rounded-lg bg-alpha-green/15 border border-alpha-green/30">
                      <Icon className="w-7 h-7 text-alpha-green" />
                    </div>

                    <h3 className="font-display font-semibold uppercase tracking-wide text-xl text-alpha-white">
                      {service.title}
                    </h3>

                    <p className="text-alpha-steel text-sm flex-1 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-3 pt-4 border-t border-alpha-line">
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-center w-full px-4 py-2.5 bg-alpha-green text-alpha-ink font-semibold text-xs uppercase tracking-[0.14em] rounded-lg hover:bg-alpha-green-light transition-alpha"
                      >
                        Request a Quote
                      </a>

                      <button
                        className="w-full px-4 py-2 border border-alpha-line text-alpha-steel text-sm rounded-lg hover:border-alpha-green/40 hover:text-alpha-white transition-alpha flex items-center justify-between"
                        onClick={() => setExpanded(isOpen ? null : index)}
                      >
                        <span>What we do</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="border-t border-alpha-line px-6 py-4 bg-alpha-navy/40"
                    >
                      <ul className="space-y-2">
                        {service.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-alpha-green mt-0.5 shrink-0" />
                            <span className="text-sm text-alpha-steel">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-alpha-steel mb-4">
            Don&apos;t see exactly what you need? We take on a wide range of work — just ask.
          </p>
          <a href="#contact" className="btn-outline-light">
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  )
}
