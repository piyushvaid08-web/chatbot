'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Sparkles, Compass, Volume2, ArrowDown } from 'lucide-react'

const stats = [
  { num: '8', label: 'Northeastern States' },
  { num: '34+', label: 'Rare Indigenous Ingredients' },
  { num: '100%', label: 'Farm-to-Table Provenance' },
  { num: '25+', label: 'Age-Curated Cellar' },
]

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-espresso pt-24 pb-12">
      {/* Background Image with layered cinematic film grain & warm lighting */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85"
          alt="IKI & GAI luxury dining experience"
          fill
          className="object-cover object-center opacity-45 scale-105 transition-transform duration-1000"
          priority
        />
        {/* Multi-layered luxury vignette & glass gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/50 to-espresso" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-transparent to-espresso/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(33,28,24,0.6)_100%)]" />
      </div>

      {/* Floating Sensory / Atmospheric Pill (Top right) */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full flex justify-between items-center text-xs font-dmsans"
      >
        <div className="flex items-center gap-2 glass border border-champagne/20 px-4 py-1.5 text-champagne/80 tracking-widest uppercase">
          <Compass size={13} className="text-gold animate-spin" style={{ animationDuration: '18s' }} />
          <span>Latitude 26°N · Northeast Highlands</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 glass border border-champagne/20 px-4 py-1.5 text-champagne/80 tracking-widest uppercase">
          <Volume2 size={13} className="text-gold animate-pulse" />
          <span>Ambient: Mountain Pine & Rain</span>
        </div>
      </motion.div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center my-auto py-10">
        {/* Curated Category Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-flex items-center gap-2 glass border border-gold/30 px-6 py-2 mb-8"
        >
          <Sparkles size={13} className="text-gold" />
          <span className="font-dmsans text-xs tracking-[0.25em] uppercase text-champagne font-medium">
            Contemporary Luxury Dining & Café
          </span>
        </motion.div>

        {/* Wordmark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-cormorant text-7xl sm:text-9xl lg:text-[10rem] xl:text-[12rem] font-light text-white leading-none tracking-tight">
            IKI <span className="text-gold-gradient italic font-normal">&</span> GAI
          </h1>
        </motion.div>

        {/* Gold Luxury Divider with Center Diamond */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="flex items-center justify-center gap-3 my-6 max-w-sm mx-auto"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/70" />
          <div className="w-1.5 h-1.5 rotate-45 bg-gold" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/70" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="font-playfair text-xl sm:text-2xl lg:text-3xl text-champagne font-light tracking-wide mb-4"
        >
          Where Heritage Meets Indulgence.
        </motion.p>

        {/* Supporting Editorial Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="font-inter text-stone text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-12"
        >
          Discover the soul of Northeast India through thoughtfully crafted cuisine, exceptional beverages and an atmosphere designed for unforgettable moments.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <button
            onClick={() => scrollTo('menu')}
            className="w-full sm:w-auto bg-gold text-espresso font-dmsans text-xs tracking-[0.25em] uppercase px-10 py-4.5 hover:bg-champagne hover:shadow-[0_0_25px_rgba(216,199,163,0.35)] transition-all duration-300 font-semibold"
          >
            Explore Our Menu
          </button>
          <button
            onClick={() => scrollTo('reservations')}
            className="w-full sm:w-auto glass border border-champagne/40 text-champagne font-dmsans text-xs tracking-[0.25em] uppercase px-10 py-4.5 hover:bg-champagne/15 hover:border-gold transition-all duration-300"
          >
            Reserve Your Experience
          </button>
        </motion.div>
      </div>

      {/* Gastronomic Impact Stats Strip (Bottom of Hero) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.9 }}
        className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-8 border-t border-champagne/15"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label} className="space-y-1">
              <span className="font-playfair text-2xl sm:text-3xl text-gold font-light block">
                {s.num}
              </span>
              <span className="font-dmsans text-[11px] text-stone tracking-[0.18em] uppercase block">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => scrollTo('philosophy')}
            className="flex items-center gap-2 text-stone/50 hover:text-champagne transition-colors text-xs font-dmsans tracking-widest uppercase"
          >
            <span>Descend</span>
            <ArrowDown size={13} className="animate-bounce" />
          </button>
        </div>
      </motion.div>
    </section>
  )
}
