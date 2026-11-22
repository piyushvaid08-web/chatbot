'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { Leaf, Star } from 'lucide-react'

const dishes = [
  {
    name: 'Smoked Pork Belly',
    region: 'Nagaland Inspired',
    desc: 'Slow-smoked pork belly with axone reduction, bamboo shoot salsa and steamed rice.',
    price: '₹680',
    veg: false,
    tag: 'Chef\'s Signature',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
  },
  {
    name: 'Bamboo Shoot Curry',
    region: 'Manipur Inspired',
    desc: 'Tender bamboo shoots slow-cooked in a fragrant gravy of local herbs and aromatic spices.',
    price: '₹420',
    veg: true,
    tag: 'Most Loved',
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',
  },
  {
    name: 'Northeast Thukpa',
    region: 'Sikkim Inspired',
    desc: 'Hearty noodle soup with vegetables, hand-pulled noodles and a rich mountain-spiced broth.',
    price: '₹380',
    veg: false,
    tag: 'Seasonal Favourite',
    img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',
  },
  {
    name: 'Steamed Pork Momos',
    region: 'Regional Classic',
    desc: 'Handcrafted dumplings filled with spiced pork, served with a fiery tomato chutney.',
    price: '₹320',
    veg: false,
    tag: 'Popular',
    img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&q=80',
  },
]

export default function SignatureFoodSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section className="py-28 lg:py-40 bg-ivory" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <span className="section-label block mb-6">Signature Dishes</span>
          <h2 className="font-cormorant text-5xl lg:text-7xl text-espresso font-light">
            Crafted with <span className="italic text-gold">Heritage</span>
          </h2>
          <div className="divider-gold w-24 mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {dishes.map((dish, i) => (
            <motion.article
              key={dish.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="group bg-white border border-champagne/30 overflow-hidden hover:shadow-xl transition-shadow duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={dish.img}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {dish.tag && (
                  <div className="absolute top-4 left-4 bg-gold text-espresso font-dmsans text-xs tracking-[0.1em] uppercase px-3 py-1">
                    <Star size={10} className="inline mr-1" />
                    {dish.tag}
                  </div>
                )}
              </div>
              <div className="p-7 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="section-label block mb-1">{dish.region}</span>
                    <h3 className="font-cormorant text-2xl text-espresso font-semibold">{dish.name}</h3>
                  </div>
                  <span className="font-playfair text-xl text-gold shrink-0">{dish.price}</span>
                </div>
                <p className="font-inter text-taupe text-sm leading-relaxed">{dish.desc}</p>
                <div className="flex items-center gap-2 pt-1">
                  <Leaf size={12} className={dish.veg ? 'text-forest' : 'text-red-500/70'} />
                  <span className="font-dmsans text-xs text-stone uppercase tracking-widest">
                    {dish.veg ? 'Vegetarian' : 'Non-Vegetarian'}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-center mt-14"
        >
          <a
            href="#menu"
            onClick={(e) => { e.preventDefault(); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="inline-block border border-espresso text-espresso font-dmsans text-xs tracking-[0.2em] uppercase px-12 py-4 hover:bg-espresso hover:text-ivory transition-all duration-300"
          >
            Explore the Full Menu
          </a>
          <p className="font-inter text-stone/50 text-xs mt-4">
            * Sample menu items. Prices and availability subject to confirmation.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
