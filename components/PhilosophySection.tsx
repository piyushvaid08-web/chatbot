'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const pillars = [
  { title: 'Cultural Roots', desc: 'Flavours drawn from eight states, each with centuries of culinary tradition.' },
  { title: 'Rare Ingredients', desc: 'Wild herbs, smoked meats, bamboo shoots and local spices you will find nowhere else.' },
  { title: 'Contemporary Craft', desc: 'Traditional recipes reimagined with precision, artistry and modern technique.' },
  { title: 'Warm Hospitality', desc: 'An atmosphere as nourishing as the food — attentive, unhurried and genuine.' },
]

export default function PhilosophySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="philosophy" className="py-28 lg:py-40 bg-ivory overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative h-[520px] lg:h-[640px]">
              <Image
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=85"
                alt="Traditional Northeastern Indian cuisine"
                fill
                className="object-cover"
              />
              {/* Glass overlay card */}
              <div className="absolute -bottom-8 -right-8 glass-dark border border-champagne/20 p-8 max-w-[260px]">
                <span className="section-label block mb-3">Our Promise</span>
                <p className="font-cormorant text-champagne text-xl font-light leading-snug">
                  "Every dish tells a story of a people, a land, and a tradition."
                </p>
              </div>
            </div>
            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border border-gold/30 pointer-events-none" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="space-y-10"
          >
            <div>
              <span className="section-label block mb-6">Our Philosophy</span>
              <h2 className="font-cormorant text-5xl lg:text-6xl text-espresso font-light leading-tight">
                Rooted in Tradition.<br />
                <span className="italic text-gold">Designed for Today.</span>
              </h2>
              <div className="divider-gold w-20 mt-6" />
            </div>

            <p className="font-inter text-taupe text-base leading-relaxed">
              IKI & GAI is a contemporary dining destination born from a deep respect for Northeastern Indian culinary heritage. We draw from the rich, diverse food cultures of Nagaland, Assam, Manipur, Meghalaya, Arunachal Pradesh, Mizoram, Tripura and Sikkim — bringing these treasured traditions to the table with thoughtfulness, craft and pride.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.7 }}
                  className="space-y-2"
                >
                  <div className="w-6 h-px bg-gold mb-3" />
                  <h3 className="font-dmsans text-xs tracking-[0.15em] uppercase text-espresso font-semibold">
                    {p.title}
                  </h3>
                  <p className="font-inter text-taupe text-sm leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
