'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const images = [
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=80', alt: 'Signature dish presentation', h: 'h-72' },
  { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80', alt: 'Restaurant ambience', h: 'h-56' },
  { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=80', alt: 'Artisan coffee', h: 'h-56' },
  { src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=700&q=80', alt: 'Fresh ingredients', h: 'h-72' },
  { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=80', alt: 'Food plating', h: 'h-64' },
  { src: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=700&q=80', alt: 'Craft beverages', h: 'h-64' },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80', alt: 'Dining room', h: 'h-56' },
  { src: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=700&q=80', alt: 'Momos preparation', h: 'h-56' },
  { src: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=700&q=80', alt: 'Culinary detail', h: 'h-72' },
]

export default function GallerySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="gallery" className="py-28 lg:py-40 bg-ivory" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-16"
        >
          <span className="section-label block mb-6">Gallery</span>
          <h2 className="font-cormorant text-5xl lg:text-6xl text-espresso font-light">
            A Visual <span className="italic text-gold">Journey</span>
          </h2>
          <div className="divider-gold w-24 mx-auto mt-6" />
        </motion.div>

        {/* Asymmetric editorial grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              className={`relative ${img.h} break-inside-avoid overflow-hidden group mb-4`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/20 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
