'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, Leaf, Sparkles, Wine, Flame, Clock } from 'lucide-react'

export interface MenuItemData {
  name: string
  desc: string
  price: string
  veg: boolean
  cat: string
  tag?: string
  region?: string
  ingredients?: string[]
  tastingNotes?: string[]
  pairing?: string
  prepTime?: string
  heatLevel?: number // 0-3
  img?: string
}

interface DishModalProps {
  dish: MenuItemData | null
  onClose: () => void
}

export default function DishModal({ dish, onClose }: DishModalProps) {
  if (!dish) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-espresso/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-dark border border-champagne/30 bg-espresso/95 shadow-2xl p-6 sm:p-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-10 h-10 border border-champagne/30 rounded-full flex items-center justify-center text-champagne hover:text-gold hover:border-gold transition-colors z-20"
            aria-label="Close dish details"
          >
            <X size={18} />
          </button>

          {/* Dish Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="section-label">
                {dish.region || dish.cat}
              </span>
              {dish.tag && (
                <span className="bg-gold/20 border border-gold/40 text-gold font-dmsans text-[10px] tracking-widest uppercase px-2.5 py-0.5 rounded-sm flex items-center gap-1">
                  <Sparkles size={10} />
                  {dish.tag}
                </span>
              )}
              <span className={`inline-flex items-center gap-1 font-dmsans text-xs ${dish.veg ? 'text-forest' : 'text-red-400'}`}>
                <Leaf size={12} />
                {dish.veg ? 'Vegetarian' : 'Non-Vegetarian'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-champagne/15 pb-4">
              <h3 className="font-cormorant text-3xl sm:text-4xl text-champagne font-light">
                {dish.name}
              </h3>
              <span className="font-playfair text-2xl text-gold">{dish.price}</span>
            </div>
          </div>

          {/* Dish Image */}
          {dish.img && (
            <div className="relative h-60 sm:h-72 my-6 overflow-hidden border border-champagne/20">
              <Image
                src={dish.img}
                alt={dish.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
            </div>
          )}

          {/* Detailed Story & Heritage */}
          <div className="space-y-6 text-stone text-sm sm:text-base leading-relaxed">
            <p className="font-inter text-champagne/90 font-light leading-relaxed">
              {dish.desc}
            </p>

            {/* Tasting Notes Chips */}
            {dish.tastingNotes && dish.tastingNotes.length > 0 && (
              <div>
                <span className="section-label block mb-2">Tasting Profile</span>
                <div className="flex flex-wrap gap-2">
                  {dish.tastingNotes.map((note) => (
                    <span
                      key={note}
                      className="glass border border-champagne/20 px-3 py-1 text-xs text-champagne tracking-wider uppercase font-dmsans"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Key Indigenous Ingredients */}
            {dish.ingredients && dish.ingredients.length > 0 && (
              <div>
                <span className="section-label block mb-2">Heritage Ingredients</span>
                <p className="font-inter text-xs sm:text-sm text-stone/80">
                  {dish.ingredients.join(' · ')}
                </p>
              </div>
            )}

            {/* Sommelier / Beverage Pairing Recommendation */}
            {dish.pairing && (
              <div className="glass border border-gold/25 p-4 flex items-start gap-3 bg-gold/5">
                <Wine size={18} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-dmsans text-xs text-gold uppercase tracking-widest block font-medium">
                    Sommelier Pairing Recommendation
                  </span>
                  <p className="font-inter text-xs sm:text-sm text-champagne/90 mt-1">
                    {dish.pairing}
                  </p>
                </div>
              </div>
            )}

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-dmsans text-stone/70">
              {dish.prepTime && (
                <div className="flex items-center gap-1.5">
                  <Clock size={13} className="text-gold" />
                  <span>Prep: {dish.prepTime}</span>
                </div>
              )}
              {dish.heatLevel !== undefined && (
                <div className="flex items-center gap-1.5">
                  <Flame size={13} className="text-red-400" />
                  <span>
                    Heat: {dish.heatLevel === 0 ? 'Mild' : dish.heatLevel === 1 ? 'Balanced' : dish.heatLevel === 2 ? 'Vibrant' : 'Fiery Naga'}
                  </span>
                </div>
              )}
              <div className="col-span-full sm:col-span-1 text-stone/50 text-[11px]">
                Freshly prepared to order
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-8 pt-6 border-t border-champagne/15 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose()
                document.getElementById('reservations')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="flex-1 bg-gold text-espresso font-dmsans text-xs tracking-[0.2em] uppercase py-3.5 hover:bg-champagne transition-all duration-300 font-semibold text-center"
            >
              Reserve a Table to Taste
            </button>
            <button
              onClick={onClose}
              className="border border-champagne/30 text-champagne font-dmsans text-xs tracking-[0.2em] uppercase px-6 py-3.5 hover:border-gold hover:text-gold transition-all duration-300"
            >
              Back to Menu
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
