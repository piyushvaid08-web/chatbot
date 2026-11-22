'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Sparkles, ArrowRight, ChevronDown, Utensils, Wine } from 'lucide-react'

const tastingCourses = [
  { course: 'Course 01 · The Forest Awakening', title: 'Wild Bamboo Shoot & Colocasia Velouté', pairing: 'First Flush Darjeeling White Peony' },
  { course: 'Course 02 · The Highland Stream', title: 'Brahmaputra River Carp Carpaccio with Elephant Apple & Mustard Caviar', pairing: 'Cold-brewed Lemongrass Green Tea or Dry Riesling' },
  { course: 'Course 03 · The Earth & Fire', title: 'Himalayan Morel & Truffle Crystal Dumpling in Clear Shiitake Broth', pairing: 'Vintage 2021 Pinot Noir' },
  { course: 'Course 04 · The Hearth of Nagaland', title: 'Slow-Smoked Pork Belly with Fermented Axone Reduction & Mountain Yam', pairing: 'Oakwood Smoked Heritage Negroni' },
  { course: 'Course 05 · The Khasi Harvest', title: 'Upland Jadoh Red Rice with Toasted Black Sesame & Pulled Smoked Duck', pairing: 'Highland Blackberry & Ginger Elixir' },
  { course: 'Course 06 · The Palate Cleanser', title: 'Mizoram Wild Plum & Lemongrass Granita', pairing: 'Spring Water with Kaffir Lime Oil' },
  { course: 'Course 07 · The Sweet Reverie', title: 'Assamese Tekeli Pitha with Smoked Buffalo Cream & Liquid Palm Jaggery', pairing: 'Single Origin Golden Tip Assamica or Aged Port' },
]

const experiences = [
  {
    id: 'tasting-menu',
    title: 'The Seven-Course Heritage Progression',
    desc: 'An intimate tasting odyssey guided by our master culinarians. Seven progressive courses representing mountain highlands, river deltas, and tribal hearths.',
    img: 'https://images.unsplash.com/photo-1481931098730-318b6f776db0?w=700&q=80',
    tag: 'Tasting Menu',
    price: '₹3,400 per guest',
    hasDetail: true,
  },
  {
    id: 'cellar-pairing',
    title: 'Himalayan Cellar & Botanical Pairing',
    desc: 'Bespoke pairings of rare estate single-origin teas, signature botanical fermentations, or age-curated wines tailored precisely to each plate.',
    img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=700&q=80',
    tag: 'Sommelier Pairing',
    price: '₹1,800 add-on',
    hasDetail: false,
  },
  {
    id: 'private-salon',
    title: 'Sovereign Private Salon & Hearth',
    desc: 'Exclusive access to our private mahogany dining pavilion with dedicated maître d’, custom playlist, and an unhurried, private dining atmosphere.',
    img: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=700&q=80',
    tag: 'Private Salon',
    price: 'For parties up to 14',
    hasDetail: false,
  },
]

export default function ExperienceSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [coursesOpen, setCoursesOpen] = useState(false)

  return (
    <section id="experiences" className="py-28 lg:py-40 bg-ivory scroll-mt-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 glass-ivory border border-gold/30 px-4 py-1 mb-6">
            <Sparkles size={13} className="text-gold" />
            <span className="font-dmsans text-[11px] tracking-[0.25em] uppercase text-gold font-semibold">
              Curated Occasions
            </span>
          </div>
          <h2 className="font-cormorant text-5xl lg:text-7xl text-espresso font-light">
            An Experience<br />
            <span className="italic text-gold">Beyond the Ordinary.</span>
          </h2>
          <div className="divider-gold w-24 mx-auto mt-6 mb-6" />
          <p className="font-inter text-taupe text-sm max-w-lg mx-auto leading-relaxed">
            From multi-course sensory journeys to secluded celebrations, every moment is sculpted with quiet luxury and thoughtful precision.
          </p>
        </motion.div>

        {/* 3 Main Experience Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="group bg-white border border-champagne/30 p-6 flex flex-col justify-between hover:shadow-2xl transition-all duration-500 hover:border-gold"
            >
              <div>
                <div className="relative h-72 overflow-hidden mb-6">
                  <Image
                    src={exp.img}
                    alt={exp.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 img-overlay" />
                  <div className="absolute top-4 left-4">
                    <span className="glass-dark border border-champagne/20 font-dmsans text-[10px] tracking-widest uppercase text-champagne px-3 py-1">
                      {exp.tag}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-cormorant text-2xl text-espresso font-semibold group-hover:text-gold transition-colors duration-300">
                    {exp.title}
                  </h3>
                </div>

                <span className="font-playfair text-sm text-gold block mb-3 font-medium">
                  {exp.price}
                </span>

                <p className="font-inter text-taupe text-xs sm:text-sm leading-relaxed mb-6">
                  {exp.desc}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-champagne/20">
                {exp.hasDetail && (
                  <button
                    onClick={() => setCoursesOpen(!coursesOpen)}
                    className="w-full text-left flex items-center justify-between text-xs font-dmsans tracking-wider uppercase text-gold hover:text-espresso transition-colors py-1"
                  >
                    <span className="flex items-center gap-1.5">
                      <Utensils size={13} />
                      <span>{coursesOpen ? 'Hide Course Breakdown' : 'Preview 7-Course Menu'}</span>
                    </span>
                    <ChevronDown size={14} className={`transition-transform duration-300 ${coursesOpen ? 'rotate-180' : ''}`} />
                  </button>
                )}

                <button
                  onClick={() => document.getElementById('reservations')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full inline-flex items-center justify-between font-dmsans text-xs tracking-[0.2em] uppercase text-espresso group-hover:text-gold transition-colors"
                >
                  <span>Reserve Experience</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Expandable 7-Course Progression Breakdown */}
        <AnimatePresence>
          {coursesOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden bg-white border border-gold/40 p-8 sm:p-12 shadow-xl mb-12"
            >
              <div className="text-center max-w-xl mx-auto mb-10">
                <span className="section-label block mb-2">Chef’s Degustation Preview</span>
                <h3 className="font-cormorant text-3xl sm:text-4xl text-espresso font-light">
                  The Seven-Course Heritage Progression
                </h3>
                <p className="font-inter text-taupe text-xs mt-2">
                  Duration: Approximately 2 hours 15 minutes · Minimum 2 guests · Dietary adjustments accommodated with 24h notice.
                </p>
              </div>

              <div className="space-y-6 max-w-4xl mx-auto">
                {tastingCourses.map((c, idx) => (
                  <div
                    key={c.course}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-champagne/25 pb-4"
                  >
                    <div className="space-y-1">
                      <span className="font-dmsans text-[10px] tracking-widest uppercase text-gold font-medium block">
                        {c.course}
                      </span>
                      <h4 className="font-cormorant text-xl text-espresso font-semibold">
                        {c.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 text-stone text-xs font-dmsans shrink-0 bg-ivory/60 px-3 py-1.5 border border-champagne/20">
                      <Wine size={12} className="text-gold shrink-0" />
                      <span className="text-[11px]">{c.pairing}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-10">
                <button
                  onClick={() => document.getElementById('reservations')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-gold text-espresso font-dmsans text-xs tracking-[0.25em] uppercase px-10 py-4 font-semibold hover:bg-champagne transition-all"
                >
                  Reserve This Degustation Journey
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
