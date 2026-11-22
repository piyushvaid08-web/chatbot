'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react'

const hours = [
  { day: 'Monday – Friday', time: '11:00 AM – 10:30 PM' },
  { day: 'Saturday', time: '10:00 AM – 11:00 PM' },
  { day: 'Sunday', time: '10:00 AM – 10:00 PM' },
]

export default function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="contact" className="py-28 lg:py-40 bg-espresso" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <span className="section-label block mb-6">Find Us</span>
          <h2 className="font-cormorant text-5xl lg:text-6xl text-champagne font-light">
            Come Visit <span className="italic text-gold">IKI & GAI</span>
          </h2>
          <div className="divider-gold w-24 mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-gold/40 flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-gold" />
                </div>
                <div>
                  <span className="section-label block mb-1">Address</span>
                  <p className="font-inter text-stone text-sm leading-relaxed">
                    [Restaurant Address]<br />
                    [City, State, PIN Code]<br />
                    <span className="text-stone/40 text-xs">(Exact address to be confirmed)</span>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 border border-gold/40 flex items-center justify-center shrink-0">
                  <Phone size={16} className="text-gold" />
                </div>
                <div>
                  <span className="section-label block mb-1">Reservations & Enquiries</span>
                  <p className="font-inter text-stone text-sm">[+91 XXXXX XXXXX]</p>
                  <p className="font-inter text-stone/40 text-xs">(Contact number to be confirmed)</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 border border-gold/40 flex items-center justify-center shrink-0">
                  <Mail size={16} className="text-gold" />
                </div>
                <div>
                  <span className="section-label block mb-1">Email</span>
                  <p className="font-inter text-stone text-sm">[hello@ikiandgai.com]</p>
                  <p className="font-inter text-stone/40 text-xs">(Email to be confirmed)</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 border border-gold/40 flex items-center justify-center shrink-0">
                  <Instagram size={16} className="text-gold" />
                </div>
                <div>
                  <span className="section-label block mb-1">Instagram</span>
                  <a href="#" className="font-inter text-stone text-sm hover:text-champagne transition-colors">@ikiandgai</a>
                  <p className="font-inter text-stone/40 text-xs">(Handle to be confirmed)</p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Clock size={16} className="text-gold" />
                <span className="section-label">Opening Hours</span>
              </div>
              <div className="space-y-3">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between glass border border-champagne/10 px-4 py-3">
                    <span className="font-dmsans text-xs text-stone uppercase tracking-widest">{h.day}</span>
                    <span className="font-inter text-champagne text-sm">{h.time}</span>
                  </div>
                ))}
              </div>
              <p className="font-inter text-stone/40 text-xs mt-3">* Hours subject to confirmation. Please call ahead.</p>
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-3 border border-gold/40 text-gold font-dmsans text-xs tracking-[0.2em] uppercase px-8 py-4 hover:bg-gold hover:text-espresso transition-all duration-300"
            >
              <MapPin size={14} />
              Get Directions
            </a>
          </motion.div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative h-96 lg:h-full min-h-80 glass-dark border border-champagne/15 flex items-center justify-center"
          >
            <div className="text-center space-y-4">
              <MapPin size={40} className="text-gold/40 mx-auto" />
              <p className="font-cormorant text-champagne/60 text-xl">Google Maps Integration</p>
              <p className="font-inter text-stone/40 text-xs max-w-xs">Map will display once the restaurant address is confirmed and Google Maps embed is configured.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
