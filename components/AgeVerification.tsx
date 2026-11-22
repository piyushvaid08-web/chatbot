'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle } from 'lucide-react'

interface AgeVerificationProps {
  onVerified: (isAdult: boolean) => void
}

export default function AgeVerification({ onVerified }: AgeVerificationProps) {
  const [declined, setDeclined] = useState(false)

  if (declined) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 glass-dark flex items-center justify-center p-6"
      >
        <div className="max-w-md text-center space-y-6">
          <div className="w-16 h-16 rounded-full border-2 border-gold/40 flex items-center justify-center mx-auto">
            <AlertCircle className="text-gold" size={32} />
          </div>
          <h3 className="font-cormorant text-3xl text-champagne">Access Restricted</h3>
          <p className="font-inter text-stone text-sm leading-relaxed">
            Our alcoholic beverage menu is restricted to guests aged 25 years and above, in compliance with applicable laws and licensing requirements.
          </p>
          <p className="font-inter text-stone/70 text-sm">
            You are welcome to explore our complete food menu and non-alcoholic beverage selection.
          </p>
          <button
            onClick={() => onVerified(false)}
            className="border border-champagne/40 text-champagne font-dmsans text-xs tracking-[0.2em] uppercase px-8 py-4 hover:bg-champagne/10 transition-all duration-300"
          >
            Continue to Food & Mocktails
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 glass-dark flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="max-w-lg w-full glass border border-champagne/20 p-10 text-center space-y-8"
      >
        <div>
          <span className="section-label block mb-6">Age Verification Required</span>
          <h3 className="font-cormorant text-4xl text-champagne font-light leading-tight">
            Our Beverages Selection
          </h3>
          <div className="divider-gold w-24 mx-auto mt-4" />
        </div>

        <p className="font-inter text-stone text-sm leading-relaxed">
          Some of our beverages contain alcohol. In compliance with applicable local laws and licensing requirements, our alcoholic beverage menu is strictly restricted to guests aged <strong className="text-champagne">25 years and above</strong>.
        </p>

        <p className="font-inter text-stone/60 text-xs leading-relaxed">
          By confirming your age, you acknowledge that you are of legal drinking age as required by applicable law. This confirmation does not constitute identity verification where stronger checks are required by law.
        </p>

        <div className="space-y-4">
          <button
            onClick={() => onVerified(true)}
            className="w-full bg-gold text-espresso font-dmsans text-xs tracking-[0.2em] uppercase py-4 hover:bg-champagne transition-all duration-300 font-semibold"
          >
            I Am 25 or Older — Continue
          </button>
          <button
            onClick={() => setDeclined(true)}
            className="w-full border border-stone/40 text-stone font-dmsans text-xs tracking-[0.2em] uppercase py-4 hover:border-champagne/40 hover:text-champagne transition-all duration-300"
          >
            I Am Under 25
          </button>
        </div>

        <p className="font-inter text-stone/40 text-xs">
          Please drink responsibly. Alcohol consumption during pregnancy or while operating machinery is dangerous. IKI & GAI promotes responsible consumption.
        </p>
      </motion.div>
    </motion.div>
  )
}
