'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle, AlertCircle, Calendar, Clock, Users, MapPin, Sparkles } from 'lucide-react'

type SeatingArea = 'Main Dining Salon' | 'The Bamboo Courtyard' | "The Chef's Counter" | 'Sovereign Private Room'

interface FormState {
  name: string
  phone: string
  email: string
  date: string
  time: string
  guests: string
  seating: SeatingArea
  requests: string
}

type Errors = Partial<Record<keyof FormState, string>>

const seatingOptions: { name: SeatingArea; desc: string; extra?: string }[] = [
  { name: 'Main Dining Salon', desc: 'Warm chandeliers, soaring architecture, and gentle acoustic ambiance.' },
  { name: 'The Bamboo Courtyard', desc: 'Al fresco dining surrounded by live mountain flora and water features.' },
  { name: "The Chef's Counter", desc: 'Front-row view of live fire hearths and delicate plating artistry.' },
  { name: 'Sovereign Private Room', desc: 'Dedicated butler, bespoke floral arrangements, up to 14 guests.', extra: 'Requires confirmation' },
]

const availableTimes = ['12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM']

function validate(f: FormState): Errors {
  const e: Errors = {}
  if (!f.name.trim()) e.name = 'Please provide your full name.'
  if (!f.phone.match(/^\+?[0-9\s\-]{8,15}$/)) e.phone = 'Please provide a valid phone number.'
  if (!f.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Please provide a valid email address.'
  if (!f.date) e.date = 'Please select a dining date.'
  if (!f.time) e.time = 'Please choose a seating time.'
  if (!f.guests || +f.guests < 1 || +f.guests > 20) e.guests = 'Party size must be between 1 and 20.'
  return e
}

export default function ReservationSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '7:30 PM',
    guests: '2',
    seating: 'Main Dining Salon',
    requests: '',
  })

  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const updateField = (k: keyof FormState, val: string) => {
    setForm((prev) => ({ ...prev, [k]: val }))
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1400))
    setSubmitting(false)
    setSubmitted(true)
  }

  return (
    <section id="reservations" className="py-28 lg:py-40 bg-ivory scroll-mt-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-16"
        >
          <span className="section-label block mb-6">Concierge Reservations</span>
          <h2 className="font-cormorant text-5xl lg:text-7xl text-espresso font-light">
            Your Table <span className="italic text-gold">Awaits.</span>
          </h2>
          <div className="divider-gold w-24 mx-auto mt-6 mb-4" />
          <p className="font-inter text-taupe text-sm max-w-lg mx-auto leading-relaxed">
            Reserve your place for an evening of Northeastern culinary heritage. Our Maître d’ confirms every reservation within two hours.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-white border border-champagne/40 p-10 sm:p-14 text-center shadow-xl space-y-6"
          >
            <div className="w-16 h-16 rounded-full border-2 border-forest/50 text-forest flex items-center justify-center mx-auto">
              <CheckCircle size={32} />
            </div>
            <span className="section-label block">Reservation Request Received</span>
            <h3 className="font-cormorant text-3xl sm:text-4xl text-espresso">
              We look forward to welcoming you, {form.name}
            </h3>

            {/* Live summary review */}
            <div className="glass-ivory border border-champagne/40 p-6 text-left space-y-2 text-xs font-dmsans text-stone max-w-md mx-auto">
              <div className="flex justify-between border-b border-champagne/20 pb-2">
                <span>Date & Time</span>
                <span className="text-espresso font-semibold">{form.date} · {form.time}</span>
              </div>
              <div className="flex justify-between border-b border-champagne/20 py-2">
                <span>Guests & Seating</span>
                <span className="text-espresso font-semibold">{form.guests} Guests · {form.seating}</span>
              </div>
              <div className="flex justify-between pt-2">
                <span>Contact Confirmation</span>
                <span className="text-espresso font-semibold">{form.phone}</span>
              </div>
            </div>

            <p className="font-inter text-stone/70 text-xs leading-relaxed max-w-md mx-auto">
              A member of our hospitality team will contact you via phone and email to confirm availability and discuss any personal preferences.
            </p>

            <button
              onClick={() => {
                setSubmitted(false)
                setForm({
                  name: '',
                  phone: '',
                  email: '',
                  date: '',
                  time: '7:30 PM',
                  guests: '2',
                  seating: 'Main Dining Salon',
                  requests: '',
                })
              }}
              className="border border-espresso text-espresso font-dmsans text-xs tracking-[0.2em] uppercase px-8 py-3.5 hover:bg-espresso hover:text-ivory transition-all"
            >
              Make Another Request
            </button>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
            {/* Form Column (7 cols) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="lg:col-span-8 bg-white border border-champagne/40 p-8 sm:p-12 shadow-sm"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* 1. Guest Information */}
                <div>
                  <h4 className="font-dmsans text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-6 flex items-center gap-2">
                    <Sparkles size={13} />
                    <span>1. Guest Details</span>
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="section-label block mb-2">Full Name</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="Lady / Lord / Mr / Ms..."
                        className={`w-full bg-ivory/50 border py-3 px-4 text-xs font-inter text-espresso outline-none transition-colors ${
                          errors.name ? 'border-red-400' : 'border-champagne/40 focus:border-gold'
                        }`}
                      />
                      {errors.name && <p className="text-red-400 text-[11px] mt-1 font-inter">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="section-label block mb-2">Telephone</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className={`w-full bg-ivory/50 border py-3 px-4 text-xs font-inter text-espresso outline-none transition-colors ${
                          errors.phone ? 'border-red-400' : 'border-champagne/40 focus:border-gold'
                        }`}
                      />
                      {errors.phone && <p className="text-red-400 text-[11px] mt-1 font-inter">{errors.phone}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="section-label block mb-2">Email Address</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="your.email@domain.com"
                        className={`w-full bg-ivory/50 border py-3 px-4 text-xs font-inter text-espresso outline-none transition-colors ${
                          errors.email ? 'border-red-400' : 'border-champagne/40 focus:border-gold'
                        }`}
                      />
                      {errors.email && <p className="text-red-400 text-[11px] mt-1 font-inter">{errors.email}</p>}
                    </div>
                  </div>
                </div>

                {/* 2. Date & Time Selection */}
                <div className="pt-4 border-t border-champagne/20">
                  <h4 className="font-dmsans text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-6 flex items-center gap-2">
                    <Calendar size={13} />
                    <span>2. Date & Preferred Seating</span>
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="section-label block mb-2">Date</label>
                      <input
                        type="date"
                        value={form.date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => updateField('date', e.target.value)}
                        className={`w-full bg-ivory/50 border py-3 px-4 text-xs font-inter text-espresso outline-none transition-colors ${
                          errors.date ? 'border-red-400' : 'border-champagne/40 focus:border-gold'
                        }`}
                      />
                      {errors.date && <p className="text-red-400 text-[11px] mt-1 font-inter">{errors.date}</p>}
                    </div>

                    <div>
                      <label className="section-label block mb-2">Party Size</label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 4, 6, 8].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => updateField('guests', String(num))}
                            className={`flex-1 py-2.5 text-xs font-dmsans border transition-all ${
                              form.guests === String(num)
                                ? 'bg-espresso text-ivory border-espresso font-semibold'
                                : 'bg-ivory/50 border-champagne/40 text-taupe hover:border-gold'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                        <input
                          type="number"
                          min="1"
                          max="20"
                          value={form.guests}
                          onChange={(e) => updateField('guests', e.target.value)}
                          className="w-14 bg-ivory/50 border border-champagne/40 py-2.5 text-center text-xs font-dmsans text-espresso"
                        />
                      </div>
                      {errors.guests && <p className="text-red-400 text-[11px] mt-1 font-inter">{errors.guests}</p>}
                    </div>
                  </div>

                  {/* Time Slots Pills */}
                  <div>
                    <label className="section-label block mb-2">Seating Time</label>
                    <div className="grid grid-cols-5 gap-2">
                      {availableTimes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => updateField('time', t)}
                          className={`py-2 text-[11px] font-dmsans tracking-wider uppercase border transition-all ${
                            form.time === t
                              ? 'bg-gold text-espresso border-gold font-semibold shadow-sm'
                              : 'bg-ivory/40 border-champagne/30 text-taupe hover:border-espresso hover:text-espresso'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    {errors.time && <p className="text-red-400 text-[11px] mt-1 font-inter">{errors.time}</p>}
                  </div>
                </div>

                {/* 3. Seating Atmosphere Selection */}
                <div className="pt-4 border-t border-champagne/20">
                  <h4 className="font-dmsans text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-4 flex items-center gap-2">
                    <MapPin size={13} />
                    <span>3. Choose Seating Environment</span>
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {seatingOptions.map((opt) => (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => updateField('seating', opt.name)}
                        className={`text-left p-4 border transition-all ${
                          form.seating === opt.name
                            ? 'border-gold bg-gold/10 ring-1 ring-gold/40'
                            : 'border-champagne/30 bg-ivory/30 hover:border-champagne hover:bg-white'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-cormorant text-base text-espresso font-semibold">
                            {opt.name}
                          </span>
                          {opt.extra && (
                            <span className="text-[10px] font-dmsans text-gold tracking-widest uppercase">
                              {opt.extra}
                            </span>
                          )}
                        </div>
                        <p className="font-inter text-taupe text-[11px] leading-relaxed">
                          {opt.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Dietary or Special Notes */}
                <div className="pt-4 border-t border-champagne/20">
                  <label className="section-label block mb-2">
                    Special Inquiries & Dietary Accommodations{' '}
                    <span className="font-inter text-stone/50 normal-case">(optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    value={form.requests}
                    onChange={(e) => updateField('requests', e.target.value)}
                    placeholder="E.g., Anniversary celebration, quiet corner preferred, severe shellfish allergy..."
                    className="w-full bg-ivory/50 border border-champagne/40 p-3 text-xs font-inter text-espresso outline-none focus:border-gold transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-espresso text-ivory font-dmsans text-xs tracking-[0.25em] uppercase py-4.5 hover:bg-gold hover:text-espresso transition-all duration-300 font-semibold disabled:opacity-60"
                  >
                    {submitting ? 'Transmitting Request...' : 'Submit Reservation Request'}
                  </button>
                  <p className="text-center font-inter text-[11px] text-stone/60 mt-3">
                    Requests are confirmed by phone or email. No deposit required at this stage.
                  </p>
                </div>
              </form>
            </motion.div>

            {/* Live Reservation Card & Policy Column (4 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="lg:col-span-4 space-y-6 sticky top-28"
            >
              {/* Dynamic Live Card */}
              <div className="glass-dark border border-champagne/30 p-8 text-champagne space-y-5 shadow-lg">
                <span className="section-label block text-gold">Live Experience Summary</span>
                <div className="space-y-4 text-xs font-dmsans">
                  <div className="flex items-center gap-3 border-b border-champagne/15 pb-3">
                    <Calendar size={15} className="text-gold shrink-0" />
                    <div>
                      <span className="text-stone/60 block text-[10px] uppercase">Date</span>
                      <span className="text-sm text-champagne">{form.date || 'Select date'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-b border-champagne/15 pb-3">
                    <Clock size={15} className="text-gold shrink-0" />
                    <div>
                      <span className="text-stone/60 block text-[10px] uppercase">Time</span>
                      <span className="text-sm text-champagne">{form.time}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-b border-champagne/15 pb-3">
                    <Users size={15} className="text-gold shrink-0" />
                    <div>
                      <span className="text-stone/60 block text-[10px] uppercase">Party Size</span>
                      <span className="text-sm text-champagne">{form.guests} {+form.guests === 1 ? 'Guest' : 'Guests'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin size={15} className="text-gold shrink-0" />
                    <div>
                      <span className="text-stone/60 block text-[10px] uppercase">Seating Area</span>
                      <span className="text-sm text-champagne">{form.seating}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-champagne/15 pt-4 text-[11px] font-inter text-stone/70 space-y-2 leading-relaxed">
                  <p>
                    ✓ 15-minute grace period on reserved tables.
                  </p>
                  <p>
                    ✓ Smart casual dress code encouraged.
                  </p>
                  <p>
                    ✓ Children welcome; high chairs available upon request.
                  </p>
                </div>
              </div>

              {/* Concierge Desk Direct Line */}
              <div className="glass-ivory border border-champagne/40 p-6 text-center space-y-2">
                <span className="font-dmsans text-[11px] tracking-widest uppercase text-stone/80 block">
                  Private Events & Enquiries
                </span>
                <p className="font-cormorant text-xl text-espresso">
                  Direct Line: +91 98765 43210
                </p>
                <p className="font-inter text-xs text-taupe">
                  concierge@ikiandgai.com
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  )
}
