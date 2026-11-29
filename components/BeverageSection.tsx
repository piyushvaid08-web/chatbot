'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import AgeVerification from './AgeVerification'
import { Lock, Sparkles, Wine, GlassWater, Coffee, ShieldAlert, Check, Layers } from 'lucide-react'

interface BeverageItem {
  name: string
  subtitle: string
  desc: string
  price: string
  notes: string[]
  glassware: string
  abv?: string
  img: string
}

const columnTeasCoffee: BeverageItem[] = [
  {
    name: 'Upper Assam Golden Tip Single Origin',
    subtitle: 'Estate First Flush · Dibrugarh',
    desc: 'Hand-plucked golden tippy tea from a century-old river estate. Brewed in mountain spring water at 85°C. Golden copper liquor.',
    price: '₹240',
    notes: ['Rich Malt', 'Wild Honey', 'Clover Nectar'],
    glassware: 'Bone China Teacup',
    img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&q=80',
  },
  {
    name: 'Darjeeling White Peony & Lemongrass',
    subtitle: 'Sundried Rare Reserve · Kurseong',
    desc: 'Delicate silvery leaf buds scented with fresh estate lemongrass stems. Unfermented and naturally sun-dried on mountain slopes.',
    price: '₹260',
    notes: ['Floral Melon', 'Lemongrass Zing', 'Silky Body'],
    glassware: 'Thin Rimmed Glass Goblet',
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
  },
  {
    name: 'Khasi Cloud Forest Oolong',
    subtitle: 'Semi-Oxidized Highland Leaf · Meghalaya',
    desc: 'Grown amidst perpetually misty peaks. Semi-oxidized over pine wood embers, yielding deep amber tones and roasted nut sweetness.',
    price: '₹280',
    notes: ['Roasted Hazelnut', 'Ripe Peach', 'Pine Embers'],
    glassware: 'Cast Iron Celadon Infuser',
    img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80',
  },
  {
    name: 'Araku Highland Pour-Over Speciality Coffee',
    subtitle: 'Single Estate Arabica · In-House Roast',
    desc: 'Medium-dark roast Arabica brewed through custom V60 paper filters. Rich notes of dark cacao, dried currants, and toasted walnut.',
    price: '₹260',
    notes: ['Dark Cacao', 'Black Currant', 'Toasted Walnut'],
    glassware: 'Pre-Warmed Ceramic Carafe',
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
  },
  {
    name: 'Smoked Ginger & Buffalo Milk Chai',
    subtitle: 'Northeastern Hearth Classic',
    desc: 'Aged CTC tea leaves slow-simmered with crushed Mikir hill ginger, black cardamom, and rich local grass-fed buffalo milk.',
    price: '₹190',
    notes: ['Warming Hill Ginger', 'Black Cardamom', 'Creamy Sweetness'],
    glassware: 'Earthen Clay Kulhad',
    img: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=600&q=80',
  },
]

const columnBotanicalMocktails: BeverageItem[] = [
  {
    name: 'Highland Bamboo & Mountain Mint Cooler',
    subtitle: 'Signature House Botanical',
    desc: 'Freshly extracted sweet bamboo shoot juice, bruised hill mint, kaffir lime zest, and effervescent sparkling mountain water.',
    price: '₹280',
    notes: ['Sweet Bamboo', 'Crisp Spearmint', 'Effervescent Lime'],
    glassware: 'Tall Collins over Hand-Cut Clear Ice',
    img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80',
  },
  {
    name: 'Wild Himalayan Berry & Ginger Elixir',
    subtitle: 'Slow-Muddled Reserve · Meghalaya',
    desc: 'Wild forest blackberries muddled with raw ginger syrup, wildflower forest honey, clarified lime, and chilled artisanal tonic.',
    price: '₹310',
    notes: ['Tart Blackberry', 'Spicy Ginger Zing', 'Wild Nectar'],
    glassware: 'Stemmed Crystal Goblet',
    img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80',
  },
  {
    name: 'Cold-Pressed Sugarcane & Lime Blossom',
    subtitle: 'Fresh Daily Cold Press',
    desc: 'Fresh green sugarcane crushed with black Himalayan mineral salt, Meyer lemon juice, and mountain ginger root.',
    price: '₹190',
    notes: ['Raw Cane Sweetness', 'Tangy Citrus', 'Zesty Salinity'],
    glassware: 'Textured Tumbler with Crushed Ice',
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
  },
  {
    name: 'Loktak Lotus Flower & Cardamom Fizz',
    subtitle: 'Manipur Aquatic Botanical',
    desc: 'Aromatic steam-distilled white lotus flower extract, crushed green cardamom pods, and sparkling mineral water.',
    price: '₹290',
    notes: ['Delicate Floral', 'Cardamom Pod Perfume', 'Crisp Finish'],
    glassware: 'Champagne Flute with Edible Orchid',
    img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80',
  },
  {
    name: 'Fermented Wild Mountain Plum Spritz',
    subtitle: 'Tripura Heritage Infusion',
    desc: 'House-fermented wild red plum shrub balanced with tart starfruit extract, tonic water, and mountain thyme sprigs.',
    price: '₹270',
    notes: ['Stone Fruit Tartness', 'Sparkling Acid', 'Herbal Thyme'],
    glassware: 'Balloon Wine Glass',
    img: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?w=600&q=80',
  },
]

const columnCellarCocktails: BeverageItem[] = [
  {
    name: 'Oakwood Smoked Heritage Negroni',
    subtitle: 'Smoked Tableside in Cloche',
    desc: 'London dry gin, Campari, and Italian sweet vermouth smoked tableside with dry wild Naga oak chips. Served with flamed orange twist.',
    price: '₹680',
    abv: '24% ABV',
    notes: ['Bitter Herbs', 'Wild Wood Smoke', 'Sweet Citrus Oil'],
    glassware: 'Heavy Crystal Rocks Glass · 2" Clear Cube',
    img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80',
  },
  {
    name: 'Naga King Chilli & Citrus Margarita',
    subtitle: 'Artisanal Agave · Bhut Jolokia Salt',
    desc: '100% Blue Agave reposado tequila, Cointreau, fresh Meyer lime juice, shaken cold and served with a smoked Bhut Jolokia sea salt rim.',
    price: '₹650',
    abv: '21% ABV',
    notes: ['Toasted Agave', 'Bright Citrus', 'Explosive Salt Heat'],
    glassware: 'Coupe with Single Salt-Dusted Rim',
    img: 'https://images.unsplash.com/photo-1587899897387-091ebd01a6b2?w=600&q=80',
  },
  {
    name: 'Meghalaya Wild Plum Bourbon Sour',
    subtitle: 'Small Batch Bourbon & Stone Fruit',
    desc: 'Kentucky bourbon shaken with house-fermented wild hill plum liqueur, freshly squeezed lemon juice, egg white foam, and Angostura bitters.',
    price: '₹720',
    abv: '19% ABV',
    notes: ['Silken Velvety Foam', 'Dark Plum Jam', 'Warm Vanilla Oak'],
    glassware: 'Vintage Coupe with Angostura Bitters Art',
    img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80',
  },
  {
    name: 'Shillong Fog: Gin & Toasted Black Sesame',
    subtitle: 'Khasi Inspired Modern Mixology',
    desc: 'Botanical dry gin infused with toasted black sesame syrup, cold-brew green tea reduction, and a float of aromatic mountain pine tincture.',
    price: '₹690',
    abv: '22% ABV',
    notes: ['Nutty Black Sesame', 'Herbal Pine Mist', 'Juniper Clean'],
    glassware: 'Chilled Nick & Nora Glass',
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80',
  },
  {
    name: 'Sommelier Reserve: Burgundy Pinot Noir',
    subtitle: 'Cellar Curated Vintage · 2021',
    desc: 'Light-bodied French Burgundy Pinot Noir with notes of wild cherries, forest floor, and damp oak. Specifically cellared to pair with smoked pork.',
    price: '₹850 / Glass · ₹4,200 / Bottle',
    abv: '13.5% ABV',
    notes: ['Ripe Red Cherry', 'Earthy Forest Floor', 'Silky Tannins'],
    glassware: 'Burgundy Crystal Glass at 16°C',
    img: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&q=80',
  },
]

type ActiveTab = 'all' | 'teas' | 'mocktails' | 'cellar'

export default function BeverageSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [showAgeGate, setShowAgeGate] = useState(false)
  const [ageVerified, setAgeVerified] = useState<boolean | null>(null)
  const [activeTab, setActiveTab] = useState<ActiveTab>('all')

  const handleAlcoholUnlock = () => {
    if (ageVerified === null || ageVerified === false) {
      setShowAgeGate(true)
    }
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

      <section id="beverages" className="py-28 lg:py-40 bg-espresso relative scroll-mt-10 overflow-hidden" ref={ref}>
        {/* Ambient background lighting */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-champagne/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 glass border border-gold/40 px-4 py-1 mb-6">
              <Sparkles size={13} className="text-gold" />
              <span className="font-dmsans text-[11px] tracking-[0.25em] uppercase text-champagne font-semibold">
                Beverage Architecture
              </span>
            </div>
            <h2 className="font-cormorant text-5xl lg:text-7xl text-champagne font-light leading-tight">
              Crafted in <span className="italic text-gold">Three Dimensions</span>
            </h2>
            <div className="divider-gold w-24 mx-auto mt-6 mb-6" />
            <p className="font-inter text-stone text-base max-w-2xl mx-auto leading-relaxed">
              Our beverage menu is intentionally organized into three dedicated columns: Highland Teas & Artisan Coffees, Cold-Pressed Botanical Elixirs, and our Age-Verified Cellar & Cocktails.
            </p>
          </motion.div>

          {/* Column Selector Pills (Allows quick switching or viewing all columns) */}
          <div className="flex justify-center mb-14">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 glass-dark border border-champagne/30 p-2 rounded-full max-w-full">
              <button
                onClick={() => setActiveTab('all')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-dmsans text-xs tracking-wider uppercase transition-all duration-300 ${
                  activeTab === 'all'
                    ? 'bg-gold text-espresso font-semibold shadow-md'
                    : 'text-stone/70 hover:text-champagne'
                }`}
              >
                <Layers size={13} />
                <span>All 3 Columns</span>
              </button>
              <button
                onClick={() => setActiveTab('teas')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-dmsans text-xs tracking-wider uppercase transition-all duration-300 ${
                  activeTab === 'teas'
                    ? 'bg-gold text-espresso font-semibold shadow-md'
                    : 'text-stone/70 hover:text-champagne'
                }`}
              >
                <Coffee size={13} />
                <span>Col 1: Teas & Brews</span>
              </button>
              <button
                onClick={() => setActiveTab('mocktails')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-dmsans text-xs tracking-wider uppercase transition-all duration-300 ${
                  activeTab === 'mocktails'
                    ? 'bg-gold text-espresso font-semibold shadow-md'
                    : 'text-stone/70 hover:text-champagne'
                }`}
              >
                <GlassWater size={13} />
                <span>Col 2: Botanical Elixirs</span>
              </button>
              <button
                onClick={() => setActiveTab('cellar')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-dmsans text-xs tracking-wider uppercase transition-all duration-300 ${
                  activeTab === 'cellar'
                    ? 'bg-gold text-espresso font-semibold shadow-md'
                    : 'text-stone/70 hover:text-champagne'
                }`}
              >
                <Wine size={13} />
                <span>Col 3: Cellar (25+)</span>
              </button>
            </div>
          </div>

          {/* Three Distinct Columns Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* COLUMN 1: Highland Teas & Artisan Coffees */}
            {(activeTab === 'all' || activeTab === 'teas') && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="glass-dark border border-champagne/25 p-6 sm:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden"
              >
                {/* Column Banner */}
                <div>
                  <div className="flex items-center justify-between border-b border-champagne/20 pb-4 mb-6">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold">
                        <Coffee size={16} />
                      </div>
                      <div>
                        <span className="font-dmsans text-[10px] tracking-[0.25em] uppercase text-gold block">
                          Column 01 · Zero Proof
                        </span>
                        <h3 className="font-cormorant text-2xl text-champagne font-light">
                          Highland Teas & Brews
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="font-inter text-stone/80 text-xs leading-relaxed mb-6">
                    Hand-sorted first flushes from single estates in Upper Assam, Darjeeling mist slopes, and Araku Highland pour-overs.
                  </p>

                  {/* Column Drinks List */}
                  <div className="space-y-6">
                    {columnTeasCoffee.map((item) => (
                      <div
                        key={item.name}
                        className="border-b border-champagne/10 pb-5 last:border-none group hover:bg-white/5 p-2 rounded transition-colors"
                      >
                        <div className="flex justify-between items-baseline gap-2 mb-1">
                          <h4 className="font-cormorant text-xl text-champagne group-hover:text-gold transition-colors font-semibold">
                            {item.name}
                          </h4>
                          <span className="font-playfair text-gold text-base font-semibold shrink-0">
                            {item.price}
                          </span>
                        </div>
                        <span className="font-dmsans text-[10px] tracking-wider uppercase text-stone/60 block mb-1.5">
                          {item.subtitle}
                        </span>
                        <p className="font-inter text-stone/75 text-xs leading-relaxed mb-2.5">
                          {item.desc}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-dmsans">
                          {item.notes.map((n) => (
                            <span key={n} className="border border-champagne/15 px-2 py-0.5 text-stone/70">
                              {n}
                            </span>
                          ))}
                          <span className="text-gold/60 ml-auto italic font-inter">{item.glassware}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-champagne/15 pt-4 text-[11px] font-dmsans tracking-wider uppercase text-stone/60 flex items-center gap-2">
                  <Check size={12} className="text-forest" />
                  <span>Served throughout all luncheon & dinner hours</span>
                </div>
              </motion.div>
            )}

            {/* COLUMN 2: Botanical Elixirs & Signature Mocktails */}
            {(activeTab === 'all' || activeTab === 'mocktails') && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="glass-dark border border-champagne/25 p-6 sm:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden"
              >
                {/* Column Banner */}
                <div>
                  <div className="flex items-center justify-between border-b border-champagne/20 pb-4 mb-6">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold">
                        <GlassWater size={16} />
                      </div>
                      <div>
                        <span className="font-dmsans text-[10px] tracking-[0.25em] uppercase text-gold block">
                          Column 02 · Zero Proof
                        </span>
                        <h3 className="font-cormorant text-2xl text-champagne font-light">
                          Botanical Elixirs & Mocktails
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="font-inter text-stone/80 text-xs leading-relaxed mb-6">
                    Clarified fruit reductions, crushed wild bamboo extract, cold-pressed raw sugarcane, and mountain herb sodas.
                  </p>

                  {/* Column Drinks List */}
                  <div className="space-y-6">
                    {columnBotanicalMocktails.map((item) => (
                      <div
                        key={item.name}
                        className="border-b border-champagne/10 pb-5 last:border-none group hover:bg-white/5 p-2 rounded transition-colors"
                      >
                        <div className="flex justify-between items-baseline gap-2 mb-1">
                          <h4 className="font-cormorant text-xl text-champagne group-hover:text-gold transition-colors font-semibold">
                            {item.name}
                          </h4>
                          <span className="font-playfair text-gold text-base font-semibold shrink-0">
                            {item.price}
                          </span>
                        </div>
                        <span className="font-dmsans text-[10px] tracking-wider uppercase text-stone/60 block mb-1.5">
                          {item.subtitle}
                        </span>
                        <p className="font-inter text-stone/75 text-xs leading-relaxed mb-2.5">
                          {item.desc}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-dmsans">
                          {item.notes.map((n) => (
                            <span key={n} className="border border-champagne/15 px-2 py-0.5 text-stone/70">
                              {n}
                            </span>
                          ))}
                          <span className="text-gold/60 ml-auto italic font-inter">{item.glassware}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-champagne/15 pt-4 text-[11px] font-dmsans tracking-wider uppercase text-stone/60 flex items-center gap-2">
                  <Check size={12} className="text-forest" />
                  <span>100% Non-Alcoholic · Crafted in-house daily</span>
                </div>
              </motion.div>
            )}

            {/* COLUMN 3: The Cellar, Signature Cocktails & Spirits (Strictly 25+) */}
            {(activeTab === 'all' || activeTab === 'cellar') && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className={`glass-dark border p-6 sm:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden transition-all duration-500 ${
                  ageVerified ? 'border-gold/50 shadow-2xl bg-espresso/90' : 'border-gold/30'
                }`}
              >
                {/* Column Banner */}
                <div>
                  <div className="flex items-center justify-between border-b border-champagne/20 pb-4 mb-6">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center text-gold">
                        <Wine size={16} />
                      </div>
                      <div>
                        <span className="font-dmsans text-[10px] tracking-[0.25em] uppercase text-gold block">
                          Column 03 · Age Restricted
                        </span>
                        <h3 className="font-cormorant text-2xl text-champagne font-light">
                          The Cellar & Mixology
                        </h3>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-dmsans text-gold/90 border border-gold/30 px-2.5 py-1 uppercase tracking-widest">
                      <Lock size={11} />
                      <span>25+ Only</span>
                    </div>
                  </div>

                  <p className="font-inter text-stone/80 text-xs leading-relaxed mb-6">
                    Oakwood-smoked classics, mountain agave cocktails with Bhut Jolokia salt, small-batch bourbon sours, and curated cellar reserves.
                  </p>

                  {/* Age-gated Content */}
                  {ageVerified === true ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      className="space-y-6"
                    >
                      {columnCellarCocktails.map((item) => (
                        <div
                          key={item.name}
                          className="border-b border-champagne/10 pb-5 last:border-none group hover:bg-gold/5 p-2 rounded transition-colors"
                        >
                          <div className="flex justify-between items-baseline gap-2 mb-1">
                            <h4 className="font-cormorant text-xl text-champagne group-hover:text-gold transition-colors font-semibold">
                              {item.name}
                            </h4>
                            <span className="font-playfair text-gold text-base font-semibold shrink-0">
                              {item.price}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="font-dmsans text-[10px] tracking-wider uppercase text-stone/60">
                              {item.subtitle}
                            </span>
                            {item.abv && (
                              <span className="text-[10px] font-dmsans text-gold/80 bg-gold/10 px-1.5 py-0.2 rounded">
                                {item.abv}
                              </span>
                            )}
                          </div>
                          <p className="font-inter text-stone/75 text-xs leading-relaxed mb-2.5">
                            {item.desc}
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-dmsans">
                            {item.notes.map((n) => (
                              <span key={n} className="border border-gold/25 px-2 py-0.5 text-gold/80">
                                {n}
                              </span>
                            ))}
                            <span className="text-stone/50 ml-auto italic font-inter">{item.glassware}</span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  ) : ageVerified === false ? (
                    <div className="p-8 text-center glass border border-champagne/20 space-y-4 my-8">
                      <Lock size={28} className="text-gold/60 mx-auto" />
                      <h4 className="font-cormorant text-2xl text-champagne font-light">
                        Restricted (25+ Only)
                      </h4>
                      <p className="font-inter text-stone/70 text-xs leading-relaxed">
                        In accordance with applicable excise regulations, access to Column 03 is restricted to guests aged 25 and older. Please enjoy our extensive selections in Column 01 and Column 02.
                      </p>
                      <button
                        onClick={() => setShowAgeGate(true)}
                        className="text-gold text-xs font-dmsans tracking-widest uppercase underline block mx-auto pt-2"
                      >
                        Re-verify Age Status
                      </button>
                    </div>
                  ) : (
                    <div className="p-8 text-center glass border border-gold/30 space-y-5 my-8 hover:border-gold transition-colors">
                      <div className="w-12 h-12 rounded-full border border-gold/50 flex items-center justify-center mx-auto text-gold">
                        <Lock size={20} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-cormorant text-2xl text-champagne font-light">
                          Age Verification Required
                        </h4>
                        <p className="font-inter text-stone/70 text-xs leading-relaxed">
                          Column 03 contains licensed alcoholic cocktails, single malts, and sommelier reserve wines restricted strictly to patrons aged 25 years and older.
                        </p>
                      </div>

                      <button
                        onClick={handleAlcoholUnlock}
                        className="w-full bg-gold text-espresso font-dmsans text-xs tracking-[0.2em] uppercase py-3.5 font-semibold hover:bg-champagne transition-all shadow-md"
                      >
                        Verify Age (25+) to View
                      </button>
                    </div>
                  )}
                </div>

                <div className="border-t border-champagne/15 pt-4 text-[11px] font-inter text-stone/50 leading-relaxed space-y-1">
                  <div className="flex items-center gap-1.5 text-gold/70">
                    <ShieldAlert size={12} className="shrink-0" />
                    <span>Statutory legal drinking age: 25 years and older.</span>
                  </div>
                  <p className="text-[10px]">
                    Alcoholic beverages are served in compliance with state excise regulations. Drink responsibly.
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
