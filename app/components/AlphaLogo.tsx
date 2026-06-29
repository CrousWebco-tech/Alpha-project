'use client'

import { useState } from 'react'
import { siteConfig } from '../../lib/site.config'

type LogoProps = {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'light' | 'dark'
}

const sizeMap = {
  sm: { mark: 'h-9 w-9 text-lg', name: 'text-xl', tag: 'text-[0.5rem]' },
  md: { mark: 'h-12 w-12 text-2xl', name: 'text-2xl', tag: 'text-[0.55rem]' },
  lg: { mark: 'h-16 w-16 text-3xl', name: 'text-4xl', tag: 'text-[0.6rem]' },
}

/**
 * Renders the supplied logo image when /public/images/logo.png exists,
 * otherwise falls back to a clean text wordmark so the site never breaks.
 */
export default function AlphaLogo({ size = 'sm' }: LogoProps) {
  const [imgOk, setImgOk] = useState(true)
  const s = sizeMap[size]
  const showImage = siteConfig.brand.logoSrc && imgOk

  if (showImage) {
    return (
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteConfig.brand.logoSrc}
          alt={siteConfig.brand.name}
          onError={() => setImgOk(false)}
          className={`${s.mark} object-contain`}
        />
        <div className="leading-none">
          <p className={`${s.name} font-display font-bold uppercase tracking-wide text-alpha-white whitespace-nowrap`}>
            {siteConfig.brand.shortName}
            <span className="text-alpha-green"> Projects</span>
          </p>
          <p className={`${s.tag} uppercase tracking-[0.28em] text-alpha-steel mt-1`}>
            {siteConfig.brand.tagline}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <div
        className={`${s.mark} grid place-items-center rounded-lg bg-gradient-green font-display font-bold text-alpha-ink shadow-glow`}
      >
        A
      </div>
      <div className="leading-none">
        <p className={`${s.name} font-display font-bold uppercase tracking-wide text-alpha-white whitespace-nowrap`}>
          {siteConfig.brand.shortName}
          <span className="text-alpha-green"> Projects</span>
        </p>
        <p className={`${s.tag} uppercase tracking-[0.28em] text-alpha-steel mt-1`}>
          {siteConfig.brand.tagline}
        </p>
      </div>
    </div>
  )
}
