'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import AgeVerification from './AgeVerification'
import { Lock, Sparkles, Wine, GlassWater, ShieldAlert } from 'lucide-react'

const nonAlcoholic = [
  {
    name: 'Highland Bamboo & Mint Cooler',
    desc: 'Sweet wild bamboo shoot essence, freshly crushed mountain mint, and sparkling water.',
    price: '₹280',
    notes: ['Crisp Effervescence', 'Botanical Herbal', 'Lime Zing'],
    img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500&q=80',
  },
  {
    name: 'Wild Himalayan Berry & Ginger Elixir',
    desc: 'Slow-muddled wild blackberries from Meghalaya hills, raw organic ginger, and honey tonic.',
    price: '₹310',
    notes: ['Tart Mountain Berry', 'Spicy Ginger', 'Wild Honey'],
    img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&q=80',
  },
  {
    name: 'Upper Assam Golden Tip Single Origin',
    desc: 'First flush, hand-sorted golden tippy tea brewed in pure spring mineral water at 85°C.',
    price: '₹240',
    notes: ['Malty Sweetness', 'Clover Nectar', 'Golden Body'],
    img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&q=80',
  },
  {
    name: 'Darjeeling White Peony & Lemongrass',
    desc: 'Rare sundried white tea leaves scented with fresh estate lemongrass stems and candied citrus.',
    price: '₹260',
    notes: ['Delicate Floral', 'Silky Melon', 'Herbaceous'],
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80',
  },
]

const alcoholic = [
  {
    name: 'Oakwood Smoked Heritage Negroni',
    desc: 'Dry botanical gin, Campari, artisanal vermouth, smoked tableside in a cloche with wild Naga oak chips.',
    price: '₹680',
    abv: '24% ABV',
    notes: ['Aromatic Campari Bitters', 'Gentle Wood Smoke', 'Sweet Orange Zest'],
    img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&q=80',
  },
  {
    name: 'Naga King Chilli & Citrus Margarita',
    desc: 'Reposado tequila, cointreau, freshly squeezed Meyer lime, rimmed with smoked Bhut Jolokia sea salt.',
    price: '₹650',
    abv: '21% ABV',
    notes: ['Agave Warmth', 'Tart Citrus', 'Fiery Salt Finish'],
    img: 'https://images.unsplash.com/photo-1587899897387-091ebd01a6b2?w=500&q=80',
  },
  {
    name: 'Meghalaya Plum & Spiced Bourbon Sour',
    desc: 'Small-batch bourbon shaken with house-fermented wild hill plum liqueur, egg white, and bitters.',
    price: '₹720',
    abv: '19% ABV',
    notes: ['Velvety Foam', 'Dark Stone Fruit', 'Toasted Caramel'],
    img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&q=80',
  },
]

export default function BeverageSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [showAgeGate, setShowAgeGate] = useState(false)
  const [ageVerified, setAgeVerified] = useState<boolean | null>(null)

  const handleAlcoholClick = () => {
    if (ageVerified === null) setShowAgeGate(true)
  }

  const handleAgeResult = (isAdult: boolean) => {
    setAgeVerified(isAdult)
    setShowAgeGate(false)
  }

  return (
    <>
      <AnimatePresence>
        {showAgeGate && <AgeVerification onVerified={handleAgeResult} />}
      </AnimatePresence>

      <section id="beverages" className="py-28 lg:py-40 bg-espresso relative scroll-mt-10" ref={ref}>
        {/* Subtle ambient lighting */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 glass border border-gold/30 px-4 py-1 mb-6">
              <Sparkles size={13} className="text-gold" />
              <span className="font-dmsans text-[11px] tracking-[0.25em] uppercase text-champagne">
                The Beverage Program
              </span>
            </div>
            <h2 className="font-cormorant text-5xl lg:text-7xl text-champagne font-light leading-tight">
              Crafted to Complement<br />
              <span className="italic text-gold">Every Moment.</span>
            </h2>
            <div className="divider-gold w-24 mx-auto mt-6 mb-6" />
            <p className="font-inter text-stone text-base max-w-xl mx-auto leading-relaxed">
              From rare estate tea harvests to bespoke non-alcoholic botanical elixirs and age-verified artisanal spirits.
            </p>
          </motion.div>

          {/* 1. Non-Alcoholic Selections (Accessible to All) */}
          <div className="mb-24">
            <div className="flex items-center gap-3 border-b border-champagne/15 pb-4 mb-10">
              <GlassWater size={16} className="text-gold" />
              <h3 className="font-dmsans text-xs tracking-[0.25em] uppercase text-champagne font-medium">
                Non-Alcoholic Collection · Artisanal Mocktails & Single-Origin Teas
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {nonAlcoholic.map((bev, i) => (
                <motion.div
                  key={bev.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.7 }}
                  className="glass border border-champagne/15 p-5 hover:border-gold/40 transition-colors group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden mb-5">
                      <Image
                        src={bev.img}
                        alt={bev.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-espresso/25 group-hover:bg-espresso/10 transition-colors" />
                    </div>

                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-cormorant text-xl text-champagne group-hover:text-gold transition-colors font-semibold">
                        {bev.name}
                      </h4>
                    </div>

                    <p className="font-inter text-stone/80 text-xs leading-relaxed mb-4">
                      {bev.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {bev.notes.map((n) => (
                        <span key={n} className="text-[10px] font-dmsans text-stone/70 border border-champagne/10 px-2 py-0.5">
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-champagne/10 pt-3 flex justify-between items-center">
                    <span className="font-playfair text-gold text-base font-semibold">{bev.price}</span>
                    <span className="text-[10px] font-dmsans uppercase tracking-widest text-stone/60">Zero Proof</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 2. Alcoholic Beverages (Strict 25+ Age Restriction Gate) */}
          <div className="relative">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-champagne/15 pb-4 mb-10">
              <div className="flex items-center gap-3">
                <Wine size={16} className="text-gold" />
                <h3 className="font-dmsans text-xs tracking-[0.25em] uppercase text-champagne font-medium">
                  The Cellar & Mixology Bar
                </h3>
              </div>
              <div className="flex items-center gap-2 text-gold/80 text-xs font-dmsans tracking-wider uppercase glass px-3 py-1 border border-gold/30">
                <Lock size={12} />
                <span>Strictly 25 Years & Above</span>
              </div>
            </div>

            {ageVerified === true ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-3 gap-6">
                  {alcoholic.map((cocktail) => (
                    <div
                      key={cocktail.name}
                      className="glass border border-gold/30 p-6 flex flex-col justify-between group hover:border-gold transition-colors"
                    >
                      <div>
                        <div className="relative h-56 overflow-hidden mb-5">
                          <Image
                            src={cocktail.img}
                            alt={cocktail.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex justify-between items-baseline mb-2">
                          <h4 className="font-cormorant text-2xl text-champagne group-hover:text-gold transition-colors">
                            {cocktail.name}
                          </h4>
                        </div>

                        <span className="font-dmsans text-[11px] text-stone/70 tracking-widest uppercase block mb-2">
                          {cocktail.abv}
                        </span>

                        <p className="font-inter text-stone/80 text-xs leading-relaxed mb-4">
                          {cocktail.desc}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {cocktail.notes.map((n) => (
                            <span key={n} className="text-[10px] font-dmsans text-gold/80 border border-gold/20 px-2 py-0.5">
                              {n}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-champagne/15 pt-3 flex justify-between items-center">
                        <span className="font-playfair text-gold text-lg font-semibold">{cocktail.price}</span>
                        <span className="text-[10px] font-dmsans text-stone/60 uppercase tracking-widest">
                          Licensed 25+
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="glass border border-champagne/20 p-4 text-center text-xs font-inter text-stone/60 leading-relaxed max-w-2xl mx-auto">
                  <ShieldAlert size={14} className="inline mr-1.5 text-gold" />
                  Alcoholic beverages are served in full compliance with state excise licensing laws exclusively to patrons aged 25 years and older. Please drink responsibly.
                </div>
              </motion.div>
            ) : ageVerified === false ? (
              <div className="glass-dark border border-champagne/20 p-12 text-center max-w-lg mx-auto space-y-4">
                <Lock size={32} className="text-gold/60 mx-auto" />
                <h4 className="font-cormorant text-3xl text-champagne">Content Restricted (25+ Only)</h4>
                <p className="font-inter text-stone text-xs leading-relaxed">
                  You have indicated you are under 25 years of age. Our alcoholic beverage listings remain restricted. Please enjoy our curated range of non-alcoholic botanicals, teas, and food creations above.
                </p>
                <button
                  onClick={() => setShowAgeGate(true)}
                  className="text-gold text-xs font-dmsans tracking-widest uppercase underline mt-2 inline-block"
                >
                  Verify Age Again
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="glass-dark border border-champagne/25 p-12 text-center max-w-2xl mx-auto space-y-6 hover:border-gold/40 transition-colors"
              >
                <div className="w-14 h-14 rounded-full border border-gold/40 flex items-center justify-center mx-auto text-gold">
                  <Lock size={22} />
                </div>
                <div className="space-y-2">
                  <span className="section-label block">Age Verification Required</span>
                  <h4 className="font-cormorant text-3xl sm:text-4xl text-champagne font-light">
                    Cocktails, Fine Spirits & Cellar List
                  </h4>
                  <p className="font-inter text-stone text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                    Access to our alcoholic offerings is strictly restricted to patrons aged 25 years and above in accordance with applicable excise legislation.
                  </p>
                </div>

                <button
                  onClick={handleAlcoholClick}
                  className="bg-gold text-espresso font-dmsans text-xs tracking-[0.25em] uppercase px-8 py-4 font-semibold hover:bg-champagne transition-all duration-300"
                >
                  Confirm Age (25+) to View Bar Menu
                </button>

                <p className="text-[11px] font-inter text-stone/40">
                  By confirming, you certify that you meet the statutory legal drinking age of 25.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
