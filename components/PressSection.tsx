'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Star } from 'lucide-react'

const reviews = [
  {
    quote:
      'An unprecedented culinary triumph — where ancient smoke, bamboo shoots, and fermentation are elevated to the heights of international haute cuisine.',
    publication: 'The Gastronomic Journal',
    acclaim: 'Gastronomy Destination of the Year',
    location: 'London & Mumbai',
  },
  {
    quote:
      'IKI & GAI is not simply a restaurant; it is an intimate cultural sanctuary that honors eight Himalayan and Northeastern states with exquisite dignity and warmth.',
    publication: 'Haute Hospitality International',
    acclaim: 'Editor’s Choice for Heritage Luxury',
    location: 'Singapore',
  },
  {
    quote:
      'From the crystal morel momos to the 14-hour oak-smoked pork belly, every dish reveals centuries of indigenous wisdom expressed through pure modern elegance.',
    publication: 'Epicurean Chronicle',
    acclaim: 'Top 50 Dining Experiences',
    location: 'New Delhi',
  },
]

export default function PressSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section className="py-24 lg:py-32 bg-espresso border-y border-champagne/15 relative overflow-hidden" ref={ref}>
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass border border-gold/30 px-4 py-1 mb-4">
            <Award size={13} className="text-gold" />
            <span className="font-dmsans text-[11px] tracking-[0.25em] uppercase text-champagne">
              Gastronomic Acclaim
            </span>
          </div>
          <h2 className="font-cormorant text-4xl lg:text-5xl text-champagne font-light">
            Words of <span className="italic text-gold">Distinction</span>
          </h2>
          <div className="divider-gold w-16 mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={r.publication}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="glass-dark border border-champagne/20 p-8 flex flex-col justify-between hover:border-gold/50 transition-colors group"
            >
              <div>
                <div className="flex gap-1 text-gold mb-6">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={12} fill="currentColor" />
                  ))}
                </div>
                <p className="font-cormorant text-xl text-champagne/90 font-light leading-relaxed mb-6 italic">
                  "{r.quote}"
                </p>
              </div>

              <div className="border-t border-champagne/10 pt-4">
                <span className="font-dmsans text-xs text-gold tracking-widest uppercase block font-medium">
                  {r.publication}
                </span>
                <span className="font-inter text-stone/60 text-xs block mt-1">
                  {r.acclaim} · {r.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
