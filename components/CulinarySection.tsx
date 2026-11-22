'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { Sparkles, MapPin } from 'lucide-react'

const allEightStates = [
  {
    name: 'Nagaland',
    capital: 'Kohima',
    specialty: 'Smoked Pork, Axone & King Chilli',
    desc: 'Ancient wood-smoking techniques preserved for centuries. Infused with fermented soybean (axone) and fiery Bhut Jolokia chillies.',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=80',
    highlight: 'Oakwood Smoking',
  },
  {
    name: 'Assam',
    capital: 'Dispur',
    specialty: 'River Fish Tenga & Fragrant Joha Rice',
    desc: 'Delicate souring with elephant apple (outenga), freshwater river delicacies, and heritage scented Joha sticky rice.',
    img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=700&q=80',
    highlight: 'Outenga Souring',
  },
  {
    name: 'Manipur',
    capital: 'Imphal',
    specialty: 'Eromba & Fresh Lotus Stems',
    desc: 'Deep umami from artisanal fermented fish (ngari), paired with crisp Loktak lake aquatic greens and maroi herbs.',
    img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=700&q=80',
    highlight: 'Ngari Fermentation',
  },
  {
    name: 'Meghalaya',
    capital: 'Shillong',
    specialty: 'Khasi Jadoh & Doh Khlieh',
    desc: 'Upland red rice cooked in fragrant court bouillon with toasted mountain black sesame paste and local alliums.',
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700&q=80',
    highlight: 'Black Sesame Craft',
  },
  {
    name: 'Sikkim',
    capital: 'Gangtok',
    specialty: 'Highland Thukpa & Morel Dumplings',
    desc: 'Warming mountain noodle soups, wild foraged morel mushrooms, and fermented gundruk broths.',
    img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=700&q=80',
    highlight: 'Wild Morels',
  },
  {
    name: 'Mizoram',
    capital: 'Aizawl',
    specialty: 'Bai & Vawksa Rep',
    desc: 'Herbaceous clear vegetable broths simmered with soda and mountain greens, accompanied by smoked pork belly.',
    img: 'https://images.unsplash.com/photo-1602253057119-44d745d9b860?w=700&q=80',
    highlight: 'Pure Herbal Simmer',
  },
  {
    name: 'Arunachal Pradesh',
    capital: 'Itanagar',
    specialty: 'Bamboo Hollow Cooking & Pika Pila',
    desc: 'Traditional dishes steamed inside green bamboo culms over open flames, paired with fermented pork fat pickles.',
    img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=80',
    highlight: 'Hollow Bamboo Fire',
  },
  {
    name: 'Tripura',
    capital: 'Agartala',
    specialty: 'Mui Borok & Berma Broth',
    desc: 'Traditional cuisine prepared with organic seasonal tubers, local chillies, and berma fermented delicacies without cooking oil.',
    img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700&q=80',
    highlight: 'Oil-Free Purity',
  },
]

export default function CulinarySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [selectedState, setSelectedState] = useState<number | null>(null)

  return (
    <section id="culinary" className="py-28 lg:py-40 bg-espresso overflow-hidden scroll-mt-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 glass border border-gold/30 px-4 py-1 mb-6">
            <MapPin size={13} className="text-gold" />
            <span className="font-dmsans text-[11px] tracking-[0.25em] uppercase text-champagne">
              The Eight Sisters
            </span>
          </div>
          <h2 className="font-cormorant text-5xl lg:text-7xl text-champagne font-light leading-tight">
            A Taste of <span className="italic text-gold">Northeast India</span>
          </h2>
          <div className="divider-gold w-24 mx-auto mt-6 mb-6" />
          <p className="font-inter text-stone text-base max-w-2xl mx-auto leading-relaxed">
            Eight sovereign states. Centuries of agrarian and tribal culinary wisdom. We curate the deepest regional traditions into a singular gastronomic narrative.
          </p>
        </motion.div>

        {/* 8 States Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {allEightStates.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              onClick={() => setSelectedState(selectedState === i ? null : i)}
              className="group relative bg-white/5 border border-champagne/15 overflow-hidden hover:border-gold/60 transition-all duration-500 cursor-pointer flex flex-col justify-between"
            >
              {/* Photo Header */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={s.img}
                  alt={`${s.name} cuisine inspiration`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />
                <div className="absolute top-3 right-3">
                  <span className="glass-dark border border-champagne/20 font-dmsans text-[10px] tracking-widest uppercase text-gold px-2.5 py-1">
                    {s.highlight}
                  </span>
                </div>
              </div>

              {/* Text Info */}
              <div className="p-6 space-y-2">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-cormorant text-2xl text-champagne group-hover:text-gold transition-colors font-semibold">
                    {s.name}
                  </h3>
                  <span className="font-dmsans text-[10px] tracking-widest text-stone/60 uppercase">
                    {s.capital}
                  </span>
                </div>

                <p className="font-dmsans text-xs text-gold/90 font-medium tracking-wide">
                  {s.specialty}
                </p>

                <p className="font-inter text-stone/75 text-xs leading-relaxed pt-1">
                  {s.desc}
                </p>
              </div>

              {/* Bottom line */}
              <div className="h-0.5 bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Verification Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-center font-inter text-stone/50 text-xs mt-12 max-w-xl mx-auto leading-relaxed"
        >
          * Authentic regional food inspirations curated by our culinary director. Specific dishes prepared in accordance with seasonal micro-harvests.
        </motion.p>
      </div>
    </section>
  )
}
