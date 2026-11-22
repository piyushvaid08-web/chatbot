'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const whys = [
  { title: 'Northeastern Heritage', desc: 'Every dish draws from centuries-old culinary traditions across eight distinct states.' },
  { title: 'Premium Ingredients', desc: 'Locally sourced, seasonal, and curated for quality — nothing ordinary reaches your plate.' },
  { title: 'Thoughtful Presentation', desc: 'Each dish is composed with as much care as it is cooked. Food as visual art.' },
  { title: 'Sophisticated Ambience', desc: 'A space designed to slow you down and savour every moment.' },
  { title: 'Distinctive Beverages', desc: 'From signature mocktails to curated cocktails — crafted to complement every occasion.' },
  { title: 'Genuine Hospitality', desc: 'Attentive, warm and unhurried. We are hosts before we are restaurateurs.' },
]

export default function WhySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section className="py-28 lg:py-40 bg-ivory" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <span className="section-label block mb-6">Why IKI & GAI</span>
            <h2 className="font-cormorant text-5xl lg:text-6xl text-espresso font-light leading-tight">
              More Than a Meal.<br />
              <span className="italic text-gold">A Feeling.</span>
            </h2>
            <div className="divider-gold w-20 mt-6 mb-8" />
            <p className="font-inter text-taupe text-base leading-relaxed mb-8">
              IKI & GAI is not simply a restaurant. It is a culinary experience inspired by heritage and expressed through contemporary luxury. Every visit is a journey into the soul of Northeast India.
            </p>
            <div className="relative h-72 lg:h-96">
              <Image
                src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&q=80"
                alt="IKI & GAI dining experience"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-6">
            {whys.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.7 }}
                className="flex gap-5 p-5 border-l-2 border-champagne/30 hover:border-gold transition-colors duration-300 bg-white/50"
              >
                <span className="font-cormorant text-4xl text-champagne/40 font-light leading-none shrink-0 w-8">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-dmsans text-xs tracking-[0.15em] uppercase text-espresso font-semibold mb-1">{w.title}</h3>
                  <p className="font-inter text-taupe text-sm leading-relaxed">{w.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
