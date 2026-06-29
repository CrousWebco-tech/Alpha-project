'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { siteConfig } from '../../lib/site.config'
import { getProjects } from '../../lib/supabase'

type Pair = { title: string; before: string; after: string }

function BeforeAfter({
  title,
  before,
  after,
}: {
  title: string
  before: string
  after: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="card-alpha overflow-hidden"
    >
      <div className="grid grid-cols-2 relative">
        <Frame label="Before" src={before} />
        {/* Center arrow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 grid place-items-center h-10 w-10 rounded-full bg-alpha-green shadow-glow">
          <ArrowRight className="w-5 h-5 text-alpha-ink" />
        </div>
        <Frame label="After" src={after} highlight />
      </div>
      <div className="px-6 py-4 border-t border-alpha-line">
        <p className="font-display uppercase tracking-wide text-alpha-white">{title}</p>
        <p className="text-sm text-alpha-steel mt-0.5">Another successful renovation by Alpha Projects</p>
      </div>
    </motion.div>
  )
}

function Frame({
  label,
  src,
  highlight,
}: {
  label: string
  src: string
  highlight?: boolean
}) {
  const [imgOk, setImgOk] = useState(true)
  const showImg = src && imgOk
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-alpha-navy">
      {showImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={label}
          onError={() => setImgOk(false)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className={`w-full h-full grid place-items-center bg-grid ${
            highlight ? 'bg-alpha-navy-light' : 'bg-alpha-navy'
          }`}
        >
          <span className="text-alpha-steel-dark text-xs uppercase tracking-[0.2em]">
            {label} photo
          </span>
        </div>
      )}
      <span
        className={`absolute top-3 ${
          label === 'Before' ? 'left-3' : 'right-3'
        } px-3 py-1 rounded text-[0.65rem] font-bold uppercase tracking-[0.18em] ${
          highlight ? 'bg-alpha-green text-alpha-ink' : 'bg-alpha-navy/90 text-alpha-white border border-alpha-line'
        }`}
      >
        {label}
      </span>
    </div>
  )
}

export default function GallerySection() {
  const { gallery } = siteConfig
  // Start with the config placeholders; if the owner has uploaded projects via
  // the admin panel (Supabase), swap those in automatically.
  const [pairs, setPairs] = useState<Pair[]>(gallery.pairs as unknown as Pair[])

  useEffect(() => {
    let mounted = true
    getProjects().then((res) => {
      if (mounted && res.success && res.data.length > 0) {
        setPairs(
          res.data.map((p) => ({ title: p.title, before: p.before_url, after: p.after_url }))
        )
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <section id="gallery" className="relative py-24 md:py-32 overflow-hidden bg-alpha-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <span className="section-label">Our Work</span>
          <h2 className="display-bold text-4xl md:text-5xl lg:text-6xl text-alpha-white">
            Transforming spaces. <span className="accent-green">Delivering results.</span>
          </h2>
          <p className="text-lg text-alpha-steel max-w-2xl mx-auto">{gallery.intro}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {pairs.map((pair) => (
            <BeforeAfter key={pair.title} {...pair} />
          ))}
        </div>
      </div>
    </section>
  )
}
