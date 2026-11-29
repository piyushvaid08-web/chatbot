'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles, Volume2, VolumeX } from 'lucide-react'

const navLinks = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Culinary Roots', href: '#culinary' },
  { label: 'Food Menu', href: '#food-menu' },
  { label: 'Beverages & Bar', href: '#beverages' },
  { label: 'The Space', href: '#space' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [ambientPlaying, setAmbientPlaying] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-dark shadow-2xl py-3 border-b border-champagne/20' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Brand Logo & Editorial Monogram */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3 text-left"
          >
            <div className="w-9 h-9 border border-gold/60 flex items-center justify-center font-cormorant text-gold text-lg transition-transform duration-500 group-hover:rotate-45">
              <span>I&G</span>
            </div>
            <div>
              <span
                className={`font-cormorant text-2xl font-light tracking-[0.2em] transition-colors duration-300 block leading-tight ${
                  scrolled ? 'text-champagne' : 'text-white'
                }`}
              >
                IKI <span className="text-gold italic font-normal">&</span> GAI
              </span>
              <span className="font-dmsans text-[9px] tracking-[0.3em] uppercase text-stone/70 block">
                Northeast Dining
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className={`font-dmsans text-xs tracking-[0.2em] uppercase transition-colors duration-300 hover:text-gold relative py-1 ${
                  scrolled ? 'text-stone/90' : 'text-white/80'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Header Controls: Ambient Sound & Reserve CTA */}
          <div className="hidden lg:flex items-center gap-5">
            {/* Ambient Soundscape Toggle */}
            <button
              onClick={() => setAmbientPlaying(!ambientPlaying)}
              title={ambientPlaying ? 'Mute ambient soundscape' : 'Play ambient mountain rain'}
              className="flex items-center gap-2 text-stone/60 hover:text-champagne transition-colors text-xs font-dmsans tracking-wider px-3 py-1.5 glass border border-champagne/15"
            >
              {ambientPlaying ? (
                <>
                  <Volume2 size={13} className="text-gold animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest text-gold">Rain & Pine</span>
                </>
              ) : (
                <>
                  <VolumeX size={13} />
                  <span className="text-[10px] uppercase tracking-widest">Ambient</span>
                </>
              )}
            </button>

            {/* Primary Reserve Button */}
            <button
              onClick={() => handleNav('#reservations')}
              className="relative group overflow-hidden bg-gold text-espresso font-dmsans text-xs tracking-[0.22em] uppercase px-6 py-2.5 font-semibold transition-all duration-300 hover:bg-champagne hover:shadow-[0_0_20px_rgba(168,139,87,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles size={11} />
                <span>Reserve</span>
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            className={`xl:hidden transition-colors ${scrolled ? 'text-champagne' : 'text-white'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-espresso/98 backdrop-blur-2xl flex flex-col justify-between p-8 sm:p-12 overflow-y-auto"
          >
            <div className="flex justify-between items-center border-b border-champagne/15 pb-6">
              <span className="font-cormorant text-2xl text-champagne tracking-[0.2em]">
                IKI & GAI
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 border border-champagne/30 rounded-full flex items-center justify-center text-champagne"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 my-auto py-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                  className="block w-full text-left font-cormorant text-3xl sm:text-4xl text-champagne hover:text-gold tracking-wide transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>

            <div className="border-t border-champagne/15 pt-6 space-y-4">
              <button
                onClick={() => handleNav('#reservations')}
                className="w-full bg-gold text-espresso font-dmsans text-xs tracking-[0.25em] uppercase py-4 font-semibold text-center hover:bg-champagne transition-colors"
              >
                Reserve Your Table
              </button>
              <p className="text-center font-inter text-stone/50 text-xs">
                Where Heritage Meets Indulgence · Est. Northeast India
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
