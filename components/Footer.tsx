'use client'

import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'

const quickLinks = ['Philosophy', 'Menu', 'Beverages', 'The Space', 'Gallery', 'Reservations']
const menuCats = ['Starters', 'NE Specialities', 'Main Course', 'Desserts', 'Coffee & Tea', 'Mocktails']

export default function Footer() {
  const year = new Date().getFullYear()
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-espresso border-t border-champagne/10">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1 space-y-6">
          <div>
            <span className="font-cormorant text-3xl text-champagne tracking-[0.15em]">
              IKI <span className="text-gold">&</span> GAI
            </span>
            <p className="font-playfair text-stone text-sm mt-2 italic">Where Heritage Meets Indulgence.</p>
          </div>
          <div className="divider-gold w-16" />
          <p className="font-inter text-stone/60 text-xs leading-relaxed">
            A contemporary luxury dining destination celebrating the culinary heritage of Northeast India.
          </p>
          <a href="#" className="inline-flex items-center gap-2 text-stone/60 hover:text-gold transition-colors">
            <Instagram size={16} />
            <span className="font-dmsans text-xs tracking-widest uppercase">@ikiandgai</span>
          </a>
        </div>

        {/* Quick Links */}
        <div className="space-y-5">
          <h4 className="font-dmsans text-xs tracking-[0.25em] uppercase text-champagne/60">Navigate</h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link.toLowerCase().replace(' ', '-'))}
                  className="font-inter text-stone/70 text-sm hover:text-champagne transition-colors"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Menu Categories */}
        <div className="space-y-5">
          <h4 className="font-dmsans text-xs tracking-[0.25em] uppercase text-champagne/60">Menu</h4>
          <ul className="space-y-3">
            {menuCats.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => scrollTo('menu')}
                  className="font-inter text-stone/70 text-sm hover:text-champagne transition-colors"
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-5">
          <h4 className="font-dmsans text-xs tracking-[0.25em] uppercase text-champagne/60">Contact</h4>
          <div className="space-y-3 font-inter text-stone/70 text-sm">
            <p>[Restaurant Address]</p>
            <p>[+91 XXXXX XXXXX]</p>
            <p>[hello@ikiandgai.com]</p>
          </div>
          <button
            onClick={() => scrollTo('reservations')}
            className="border border-gold/40 text-gold font-dmsans text-xs tracking-[0.2em] uppercase px-6 py-3 hover:bg-gold hover:text-espresso transition-all duration-300"
          >
            Reserve a Table
          </button>
        </div>
      </div>

      {/* Alcohol Disclaimer */}
      <div className="border-t border-champagne/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <p className="font-inter text-stone/40 text-xs leading-relaxed text-center max-w-3xl mx-auto">
            🔞 <strong className="text-stone/60">Responsible Consumption:</strong> Alcoholic beverages are served exclusively to guests aged 25 years and above, in compliance with applicable laws and licensing requirements. IKI & GAI promotes responsible and mindful consumption of alcohol. The consumption of alcohol by pregnant women or individuals operating machinery is dangerous. Please drink responsibly.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-champagne/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-inter text-stone/40 text-xs">
            © {year} IKI & GAI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="font-dmsans text-xs text-stone/40 hover:text-stone/70 tracking-widest uppercase transition-colors">Privacy Policy</button>
            <button className="font-dmsans text-xs text-stone/40 hover:text-stone/70 tracking-widest uppercase transition-colors">Terms & Conditions</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
