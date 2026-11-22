'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react'

const faqs = [
  {
    q: 'What is the dress code for dining at IKI & GAI?',
    a: 'We encourage Smart Casual to Elegant attire. While jackets are not mandatory, we kindly request guests avoid athletic wear, beachwear, and flip-flops to preserve the sanctuary and refined atmosphere for all patrons.',
  },
  {
    q: 'Can dietary restrictions and allergies be accommodated?',
    a: 'Yes. Our culinary team takes dietary requirements very seriously. Vegetarian selections are fully integrated into our menu. For severe allergies, vegan preferences, or gluten sensitivities, please notify our concierge at least 24 hours in advance so our chefs can personalize your experience.',
  },
  {
    q: 'Are children welcome at the restaurant?',
    a: 'Children are warmly welcomed during our luncheon hours and early evening seatings (prior to 8:00 PM). High chairs and child-friendly adjustments to classic dishes like mild momos and steamed broths are available upon request.',
  },
  {
    q: 'What is your corkage and beverage policy?',
    a: 'We maintain an age-verified cellar of fine wines and artisanal spirits (strictly 25+). Should you wish to bring a special vintage wine from your personal collection, a corkage fee of ₹2,500 per 750ml bottle applies, limited to two bottles per reservation.',
  },
  {
    q: 'Is valet parking available?',
    a: 'Complimentary chauffeured valet parking is provided at our main entrance for all lunch and dinner reservations. Our team also coordinates seamless ride pickups upon conclusion of your dining experience.',
  },
]

export default function FaqSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section className="py-24 lg:py-32 bg-ivory border-t border-champagne/25" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-ivory border border-gold/30 px-4 py-1 mb-4">
            <HelpCircle size={13} className="text-gold" />
            <span className="font-dmsans text-[11px] tracking-[0.25em] uppercase text-gold font-semibold">
              Guest Etiquette & Information
            </span>
          </div>
          <h2 className="font-cormorant text-4xl lg:text-5xl text-espresso font-light">
            Frequently <span className="italic text-gold">Inquired</span>
          </h2>
          <div className="divider-gold w-16 mx-auto mt-4" />
        </motion.div>

        <div className="space-y-4">
          {faqs.map((f, i) => {
            const isOpen = openIdx === i
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="bg-white border border-champagne/35 transition-colors overflow-hidden"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full text-left p-6 flex justify-between items-center gap-4 hover:bg-champagne/5 transition-colors"
                >
                  <span className="font-cormorant text-xl text-espresso font-semibold">
                    {f.q}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-gold shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-champagne/15"
                    >
                      <p className="p-6 pt-4 font-inter text-taupe text-xs sm:text-sm leading-relaxed">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-12 text-center flex items-center justify-center gap-2 text-xs font-dmsans text-stone/70">
          <ShieldCheck size={14} className="text-forest" />
          <span>Our hospitality team is at your disposal for bespoke accommodations.</span>
        </div>
      </div>
    </section>
  )
}
