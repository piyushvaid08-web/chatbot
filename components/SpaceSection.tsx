'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Sun, Moon, Sparkles, Eye } from 'lucide-react'

type AmbienceMode = 'day' | 'night'

const spacesDay = [
  { img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', label: 'Sunlit Atrium Dining', span: 'col-span-2' },
  { img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80', label: 'Morning Coffee Alcove', span: '' },
  { img: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&q=80', label: 'Daylight Mixology Counter', span: '' },
  { img: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80', label: 'Garden Veranda Lounge', span: '' },
  { img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', label: 'Highland Garden Pavilion', span: 'col-span-2' },
]

const spacesNight = [
  { img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', label: 'Candlelit Grand Salon', span: 'col-span-2' },
  { img: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&q=80', label: 'Dimmed Intimate Corner', span: '' },
  { img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80', label: 'The Cellar & Hearth Bar', span: '' },
  { img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80', label: 'Evening Leather Lounge', span: '' },
  { img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80', label: 'Fireside Chef Pavilion', span: 'col-span-2' },
]

const qualities = [
  { title: 'Acoustic Solitude', desc: 'Custom acoustical wood paneling calibrated for intimate, quiet conversation.' },
  { title: 'Artisanal Stonework', desc: 'Raw Himalayan river stone and reclaimed teak hand-hewn by regional artisans.' },
  { title: 'Circadian Illumination', desc: 'Warm amber lighting tuned precisely to natural sunset hues.' },
  { title: 'Handmade Tableware', desc: 'Bespoke hand-thrown black pottery and unpolished stone plates.' },
  { title: 'Botanical Micro-Climate', desc: 'Live indigenous mountain flora, wild orchids, and bamboo culms throughout.' },
  { title: 'Private Attendant Service', desc: 'Quiet, unhurried hospitality calibrated to your party’s natural pace.' },
]

export default function SpaceSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [ambience, setAmbience] = useState<AmbienceMode>('night')

  const activeSpaces = ambience === 'day' ? spacesDay : spacesNight

  return (
    <section id="space" className="py-28 lg:py-40 bg-espresso relative overflow-hidden scroll-mt-10" ref={ref}>
      {/* Dynamic ambient color glow */}
      <motion.div
        animate={{
          background:
            ambience === 'day'
              ? 'radial-gradient(circle at 50% 20%, rgba(216, 199, 163, 0.12) 0%, transparent 70%)'
              : 'radial-gradient(circle at 50% 20%, rgba(168, 139, 87, 0.08) 0%, transparent 70%)',
        }}
        transition={{ duration: 1 }}
        className="absolute inset-0 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass border border-gold/30 px-4 py-1 mb-6">
            <Sparkles size={13} className="text-gold" />
            <span className="font-dmsans text-[11px] tracking-[0.25em] uppercase text-champagne">
              Atmospheric Sanctuary
            </span>
          </div>
          <h2 className="font-cormorant text-5xl lg:text-7xl text-champagne font-light leading-tight">
            An Atmosphere<br />
            <span className="italic text-gold">Worth Staying For.</span>
          </h2>
          <div className="divider-gold w-24 mx-auto mt-6 mb-6" />
          <p className="font-inter text-stone text-base max-w-xl mx-auto leading-relaxed mb-8">
            Every surface, shadow, and reflection has been curated to remove the noise of the outside world, creating a sanctuary of warmth, elegance, and calm.
          </p>

          {/* Interactive Daylight vs Candlelight Ambience Switcher */}
          <div className="inline-flex items-center p-1.5 glass-dark border border-champagne/30 rounded-full shadow-lg">
            <button
              onClick={() => setAmbience('day')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-dmsans text-xs tracking-wider uppercase transition-all duration-500 ${
                ambience === 'day'
                  ? 'bg-champagne text-espresso font-semibold shadow-md'
                  : 'text-stone/70 hover:text-champagne'
              }`}
            >
              <Sun size={14} className={ambience === 'day' ? 'text-espresso' : 'text-stone/60'} />
              <span>Sunlit Luncheon (12:30 PM)</span>
            </button>
            <button
              onClick={() => setAmbience('night')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-dmsans text-xs tracking-wider uppercase transition-all duration-500 ${
                ambience === 'night'
                  ? 'bg-gold text-espresso font-semibold shadow-md'
                  : 'text-stone/70 hover:text-champagne'
              }`}
            >
              <Moon size={14} className={ambience === 'night' ? 'text-espresso' : 'text-stone/60'} />
              <span>Candlelit Evening (8:00 PM)</span>
            </button>
          </div>
        </motion.div>

        {/* Dynamic Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={ambience}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20"
          >
            {activeSpaces.map((s, i) => (
              <div
                key={s.label}
                className={`relative overflow-hidden group border border-champagne/20 ${s.span || ''} ${
                  i === 0 || i === 4 ? 'h-64 lg:h-96' : 'h-64 lg:h-80'
                }`}
              >
                <Image
                  src={s.img}
                  alt={s.label}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 transition-all duration-700 ${
                    ambience === 'day'
                      ? 'bg-gradient-to-t from-espresso/70 via-transparent to-transparent'
                      : 'bg-gradient-to-t from-espresso/90 via-espresso/30 to-espresso/20'
                  }`}
                />
                <div className="absolute bottom-5 left-5 right-5 flex justify-between items-center">
                  <span className="glass-dark border border-champagne/25 font-dmsans text-xs tracking-[0.15em] uppercase text-champagne px-4 py-2">
                    {s.label}
                  </span>
                  <span className="w-8 h-8 rounded-full glass border border-champagne/30 flex items-center justify-center text-champagne opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye size={13} />
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Architectural Qualities Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {qualities.map((q) => (
            <motion.div
              key={q.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="glass-dark border border-champagne/15 p-6 hover:border-gold/40 transition-colors"
            >
              <div className="w-6 h-px bg-gold mb-3" />
              <h4 className="font-dmsans text-xs tracking-[0.18em] uppercase text-champagne font-semibold mb-2">
                {q.title}
              </h4>
              <p className="font-inter text-stone/75 text-xs leading-relaxed">
                {q.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="text-center font-inter text-stone/40 text-xs mt-10">
          * Interior environments curated by our design studio. Concept imagery shown.
        </p>
      </div>
    </section>
  )
}
