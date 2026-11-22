'use client'

import { useRef, useState, useMemo } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Leaf, Sparkles, Search, SlidersHorizontal, Eye } from 'lucide-react'
import DishModal, { MenuItemData } from './DishModal'

const categories = [
  'All',
  'Starters',
  'Northeastern Specialities',
  'Main Course',
  'Rice & Noodles',
  'Vegetarian Selection',
  'Desserts',
  'Coffee & Tea',
  'Signature Mocktails',
  'Fresh Beverages',
]

const fullMenu: MenuItemData[] = [
  // Starters
  {
    name: 'Slow-Smoked Pork Ribs',
    region: 'Nagaland',
    desc: 'Smoked over wild oak for 14 hours, glazed in organic mountain honey, served with pickled bamboo shoot puree.',
    price: '₹520',
    veg: false,
    cat: 'Starters',
    tag: 'Signature',
    ingredients: ['Nagaland Farm Pork', 'Oak Smoke', 'Wild Honey', 'Bamboo Shoot Relish'],
    tastingNotes: ['Deep Smoke', 'Caramelized Sweetness', 'Piquant'],
    pairing: 'Smoked Heritage Negroni or Cold Sparkling Oolong',
    prepTime: '15 mins',
    heatLevel: 2,
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=700&q=80',
  },
  {
    name: 'Himalayan Morel & Truffle Momos',
    region: 'Sikkim',
    desc: 'Handcrafted crystal dumplings filled with wild morel mushrooms, fresh chives, scented with white truffle oil.',
    price: '₹390',
    veg: true,
    cat: 'Starters',
    tag: 'Delicacy',
    ingredients: ['Wild Morel Mushrooms', 'Black Truffle', 'Hand-rolled Skins', 'Roasted Tomato Dalle Chutney'],
    tastingNotes: ['Earthy', 'Velvety', 'Delicate Umami'],
    pairing: 'First Flush Darjeeling White Tea',
    prepTime: '12 mins',
    heatLevel: 1,
    img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=700&q=80',
  },
  {
    name: 'Crispy Lotus Stem with Szechuan Pepper',
    region: 'Manipur',
    desc: 'Thinly shaved Loktak lake lotus roots tossed in smoked mountain chilli glaze with scallions and sesame.',
    price: '₹340',
    veg: true,
    cat: 'Starters',
    ingredients: ['Loktak Lotus Roots', 'Wild Mountain Pepper', 'Toasted Sesame', 'Rice Wine'],
    tastingNotes: ['Crunchy', 'Electric Citrus Zing', 'Aromatic'],
    pairing: 'Lychee Lemongrass Spritz',
    prepTime: '10 mins',
    heatLevel: 1,
    img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=700&q=80',
  },
  {
    name: 'King Chilli Glazed Wings',
    region: 'Nagaland',
    desc: 'Tender chicken wings crisped and coated in a reduction of Naga King Chilli (Bhut Jolokia) and sour starfruit.',
    price: '₹420',
    veg: false,
    cat: 'Starters',
    tag: 'High Heat',
    ingredients: ['Free-range Chicken', 'Bhut Jolokia', 'Wild Starfruit Reduction', 'Garlic Leaf'],
    tastingNotes: ['Explosive Heat', 'Fruity Undertones', 'Crisp'],
    pairing: 'Bamboo Cooler with crushed ice',
    prepTime: '14 mins',
    heatLevel: 3,
    img: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=700&q=80',
  },

  // Northeastern Specialities
  {
    name: 'Nagaland Smoked Pork with Axone',
    region: 'Nagaland',
    desc: 'The quintessential Naga delicacy: thick-cut smoked pork simmered in fermented soybean paste (axone), yam, and dry red chillies.',
    price: '₹680',
    veg: false,
    cat: 'Northeastern Specialities',
    tag: 'Heritage Masterpiece',
    ingredients: ['Slow-smoked Pork Belly', 'Artisanal Fermented Axone', 'Steamed Mountain Yam', 'Local Herbs'],
    tastingNotes: ['Pungent Umami', 'Robust', 'Deep Savory Complexity'],
    pairing: 'Naga Spiced Red Wine Reduction or Single Origin Assam Red',
    prepTime: '20 mins',
    heatLevel: 2,
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=80',
  },
  {
    name: 'Assamese Masor Tenga with Outenga',
    region: 'Assam',
    desc: 'Delicate river catch poached in a light, refreshing broth made from elephant apple (outenga), tomatoes, and fresh coriander.',
    price: '₹590',
    veg: false,
    cat: 'Northeastern Specialities',
    tag: 'Summer Classic',
    ingredients: ['Freshwater Fish Fillet', 'Elephant Apple', 'Mustard Seed Oil', 'Heirloom Coriander'],
    tastingNotes: ['Tangy', 'Light', 'Aromatic Freshness'],
    pairing: 'Chilled Lemongrass & Green Tea Infusion',
    prepTime: '18 mins',
    heatLevel: 1,
    img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=700&q=80',
  },
  {
    name: 'Manipuri Eromba with Smoked River Fish',
    region: 'Manipur',
    desc: 'Silken mash of boiled vegetables, smoked dry fish, and mashed king chilli, finished with fresh maroi nakupi chives.',
    price: '₹460',
    veg: false,
    cat: 'Northeastern Specialities',
    ingredients: ['Smoked River Fish', 'Fermented Fish', 'Mashed Colocasia', 'Maroi Nakupi Herbs'],
    tastingNotes: ['Intense', 'Earthy', 'Lingering Heat'],
    pairing: 'Steamed Joha Sticky Rice & Forest Berry Spritz',
    prepTime: '15 mins',
    heatLevel: 3,
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700&q=80',
  },
  {
    name: 'Meghalaya Jadoh with Smoked Chicken',
    region: 'Meghalaya',
    desc: 'Khasi traditional red upland rice cooked in a slow-simmered poultry broth with wild black sesame paste and ginger.',
    price: '₹540',
    veg: false,
    cat: 'Northeastern Specialities',
    tag: 'Khasi Heritage',
    ingredients: ['Khasi Red Rice', 'Smoked Chicken', 'Toasted Black Sesame', 'Mikir Hills Ginger'],
    tastingNotes: ['Nutty', 'Warm', 'Comforting Grain Notes'],
    pairing: 'Darjeeling Autumnal Flush',
    prepTime: '18 mins',
    heatLevel: 1,
    img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=700&q=80',
  },

  // Main Course
  {
    name: 'Kashmiri & Naga Spiced Duck Breast',
    region: 'Cross-Regional',
    desc: 'Pan-seared duck breast with crispy skin, glazed in fermented plum jus and served over roasted bamboo shoots.',
    price: '₹760',
    veg: false,
    cat: 'Main Course',
    tag: 'Chef Signature',
    ingredients: ['Free-range Duck', 'Mountain Plum Glaze', 'Charred Bamboo Shoots', 'Black Cardamom'],
    tastingNotes: ['Rich', 'Savoury Sweetness', 'Warm Wood'],
    pairing: 'Curated Pinot Noir or Spiced Mocktail',
    prepTime: '22 mins',
    heatLevel: 1,
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=700&q=80',
  },
  {
    name: 'Organic Black Lentil Dal with Mustard Caviar',
    region: 'Assam',
    desc: 'Slow-simmered whole black urad lentils infused with smoked garlic and finished with cold-pressed virgin mustard oil.',
    price: '₹380',
    veg: true,
    cat: 'Main Course',
    ingredients: ['Organic Black Dal', 'Smoked Hill Garlic', 'Raw Mustard Oil', 'Fermented Tomato'],
    tastingNotes: ['Velvety Creaminess', 'Pungent Mustard Kick', 'Comforting'],
    pairing: 'Aged Joha Steamed Rice',
    prepTime: '10 mins',
    heatLevel: 0,
    img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700&q=80',
  },

  // Rice & Noodles
  {
    name: 'Sikkimese Mountain Thukpa Bowl',
    region: 'Sikkim',
    desc: 'Steaming broth simmered with roasted bone marrow and highland aromatics, hand-cut noodles, bok choy, and shredded smoked meat.',
    price: '₹440',
    veg: false,
    cat: 'Rice & Noodles',
    tag: 'Soul Food',
    ingredients: ['Handmade Noodles', 'Highland Broth', 'Tender Meat', 'Bok Choy', 'Chilli Oil'],
    tastingNotes: ['Warming Broth', 'Silky Noodles', 'Herbaceous'],
    pairing: 'Hot Lemon Honey Ginger Infusion',
    prepTime: '15 mins',
    heatLevel: 2,
    img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700&q=80',
  },
  {
    name: 'Fragrant Joha Sticky Rice Bowl',
    region: 'Assam',
    desc: 'Indigenous short-grain fragrant rice from the Brahmaputra valley, steamed in banana leaves with clarified village ghee.',
    price: '₹220',
    veg: true,
    cat: 'Rice & Noodles',
    ingredients: ['Aged Joha Rice', 'Banana Leaf Wrap', 'Pure Village Ghee'],
    tastingNotes: ['Floral Aroma', 'Naturally Sweet', 'Tender Texture'],
    pairing: 'Pairs with any Curry or Dal',
    prepTime: '8 mins',
    heatLevel: 0,
    img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700&q=80',
  },

  // Vegetarian Selection
  {
    name: 'Wild Forest Mushroom & Bamboo Stew',
    region: 'Arunachal Pradesh',
    desc: 'Foraged mountain mushrooms and young tender bamboo shoots slow-stewed in a clear, herb-perfumed mountain water broth.',
    price: '₹440',
    veg: true,
    cat: 'Vegetarian Selection',
    tag: 'Foraged',
    ingredients: ['Wild Foraged Mushrooms', 'Young Bamboo Shoot', 'River Mint', 'Garlic Leaf'],
    tastingNotes: ['Clean Broth', 'Woodsy Fragrance', 'Deep Forest Flavours'],
    pairing: 'Darjeeling First Flush Green Tea',
    prepTime: '14 mins',
    heatLevel: 1,
    img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=80',
  },
  {
    name: 'Charred Pumpkin Blossom Fritters',
    region: 'Tripura',
    desc: 'Fresh pumpkin flowers stuffed with seasoned cottage cheese, wild mountain herbs, dipped in a delicate rice tempura.',
    price: '₹340',
    veg: true,
    cat: 'Vegetarian Selection',
    ingredients: ['Morning Pumpkin Blossoms', 'Artisanal Chhena', 'Wild Coriander', 'Rice Batter'],
    tastingNotes: ['Crispy Crisp', 'Delicate Blossom Floral', 'Creamy Center'],
    pairing: 'Forest Berry Spritz',
    prepTime: '12 mins',
    heatLevel: 0,
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=80',
  },

  // Desserts
  {
    name: 'Smoked Vanilla Panna Cotta with Wild Fig',
    region: 'Modern Craft',
    desc: 'Silken buffalo cream infused with oak smoke, topped with wild fig compote and candied ginger crisps.',
    price: '₹360',
    veg: true,
    cat: 'Desserts',
    tag: 'Pastry Craft',
    ingredients: ['Rich Buffalo Cream', 'Tahitian Vanilla', 'Smoked Oak', 'Wild Fig Glaze'],
    tastingNotes: ['Creamy', 'Gentle Wood Smoke', 'Fruit Tartness'],
    pairing: 'Assam Gold Tip Espresso',
    prepTime: '5 mins',
    heatLevel: 0,
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&q=80',
  },
  {
    name: 'Assamese Tekeli Pitha & Jaggery Cream',
    region: 'Assam',
    desc: 'Steamed rice flour cake layered with fresh grated coconut, cardamom, and liquid date-palm liquid jaggery.',
    price: '₹290',
    veg: true,
    cat: 'Desserts',
    ingredients: ['Ground Joha Rice', 'Grated Coastal Coconut', 'Organic Date-Palm Nolen Gur'],
    tastingNotes: ['Pillowy Soft', 'Molasses Richness', 'Coconut Sweetness'],
    pairing: 'Artisan Pour-Over Coffee',
    prepTime: '8 mins',
    heatLevel: 0,
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=700&q=80',
  },

  // Coffee & Tea
  {
    name: 'Assam Heritage Single Origin (First Flush)',
    region: 'Upper Assam',
    desc: 'Hand-plucked golden tip tea from a century-old single estate in Dibrugarh. Golden copper liquor with malt and honey notes.',
    price: '₹240',
    veg: true,
    cat: 'Coffee & Tea',
    tag: 'Estate Select',
    ingredients: ['100% Golden Tip Assamica', 'Spring Water'],
    tastingNotes: ['Rich Malt', 'Clover Honey', 'Velvety Finish'],
    prepTime: '6 mins',
    heatLevel: 0,
    img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=700&q=80',
  },
  {
    name: 'Pour-Over Artisan Coffee (Araku & NE Blend)',
    region: 'Highland Farms',
    desc: 'Speciality Grade Arabica roasted in-house. Notes of dark chocolate, wild berries, and toasted hazelnut.',
    price: '₹260',
    veg: true,
    cat: 'Coffee & Tea',
    ingredients: ['Speciality Arabica', 'Filtered Mineral Water'],
    tastingNotes: ['Dark Chocolate', 'Black Currant', 'Silky Body'],
    prepTime: '5 mins',
    heatLevel: 0,
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=80',
  },

  // Mocktails
  {
    name: 'Signature Bamboo & Mint Cooler',
    region: 'House Creation',
    desc: 'Freshly extracted sweet bamboo shoot juice, muddled hill mint, kaffir lime, and sparkling mountain spring water.',
    price: '₹280',
    veg: true,
    cat: 'Signature Mocktails',
    tag: 'Signature Drink',
    ingredients: ['Fresh Bamboo Extract', 'Highland Mint', 'Kaffir Lime', 'Sparkling Water'],
    tastingNotes: ['Botanical', 'Crisp Effervescence', 'Ultra Refreshing'],
    prepTime: '5 mins',
    heatLevel: 0,
    img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700&q=80',
  },
  {
    name: 'Highland Wild Berry & Ginger Elixir',
    region: 'House Creation',
    desc: 'Crushed wild Himalayan blackberries, raw ginger syrup, wild flower honey, and chilled artisanal tonic.',
    price: '₹310',
    veg: true,
    cat: 'Signature Mocktails',
    ingredients: ['Wild Blackberries', 'Mikir Hills Ginger', 'Raw Forest Honey', 'Artisan Tonic'],
    tastingNotes: ['Tart Berry', 'Warm Ginger Zing', 'Complex Sweetness'],
    prepTime: '5 mins',
    heatLevel: 0,
    img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=700&q=80',
  },

  // Fresh Beverages
  {
    name: 'Cold-Pressed Sugarcane & Lime Blossom',
    region: 'Fresh Daily',
    desc: 'Raw local sugarcane juice cold-pressed with ginger, black salt, and squeezed Meyer lemons.',
    price: '₹180',
    veg: true,
    cat: 'Fresh Beverages',
    ingredients: ['Raw Cane Juice', 'Fresh Ginger', 'Meyer Lemon', 'Black Himalayan Salt'],
    tastingNotes: ['Naturally Sweet', 'Zesty Citrus', 'Revitalizing'],
    prepTime: '3 mins',
    heatLevel: 0,
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700&q=80',
  },
]

export default function MenuSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [activeCat, setActiveCat] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [vegOnly, setVegOnly] = useState(false)
  const [signaturesOnly, setSignaturesOnly] = useState(false)
  const [selectedDish, setSelectedDish] = useState<MenuItemData | null>(null)

  const filteredItems = useMemo(() => {
    return fullMenu.filter((item) => {
      // Category filter
      if (activeCat !== 'All' && item.cat !== activeCat) return false
      // Veg filter
      if (vegOnly && !item.veg) return false
      // Signatures filter
      if (signaturesOnly && !item.tag) return false
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchName = item.name.toLowerCase().includes(q)
        const matchDesc = item.desc.toLowerCase().includes(q)
        const matchIng = item.ingredients?.some((ing) => ing.toLowerCase().includes(q))
        const matchReg = item.region?.toLowerCase().includes(q)
        if (!matchName && !matchDesc && !matchIng && !matchReg) return false
      }
      return true
    })
  }, [activeCat, vegOnly, signaturesOnly, searchQuery])

  return (
    <>
      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />

      <section id="menu" className="py-28 lg:py-40 bg-ivory scroll-mt-10" ref={ref}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9 }}
            className="text-center mb-16"
          >
            <span className="section-label block mb-6">Interactive Gastronomy</span>
            <h2 className="font-cormorant text-5xl lg:text-7xl text-espresso font-light">
              Explore Our <span className="italic text-gold">Offerings</span>
            </h2>
            <div className="divider-gold w-24 mx-auto mt-6 mb-4" />
            <p className="font-inter text-taupe text-sm max-w-lg mx-auto leading-relaxed">
              Click any culinary creation to reveal its cultural provenance, indigenous ingredients, and sommelier pairing notes.
            </p>
          </motion.div>

          {/* Search & Dietary Filters Bar */}
          <div className="glass-ivory border border-champagne/40 p-4 sm:p-6 mb-10 max-w-4xl mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* Search Bar */}
              <div className="relative flex-1 w-full">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by ingredient, dish, or region (e.g. bamboo, pork, momo)..."
                  className="w-full bg-white/70 border border-champagne/40 pl-11 pr-4 py-3 text-xs sm:text-sm font-inter text-espresso placeholder-stone/60 outline-none focus:border-gold transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-stone text-xs hover:text-espresso"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Quick Dietary Toggles */}
              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
                <button
                  onClick={() => setVegOnly(!vegOnly)}
                  className={`flex items-center gap-1.5 font-dmsans text-xs tracking-wider uppercase px-4 py-3 border transition-all duration-300 ${
                    vegOnly
                      ? 'bg-forest text-ivory border-forest font-semibold'
                      : 'bg-white/60 border-champagne/40 text-taupe hover:border-forest hover:text-forest'
                  }`}
                >
                  <Leaf size={12} />
                  <span>Vegetarian Only</span>
                </button>
                <button
                  onClick={() => setSignaturesOnly(!signaturesOnly)}
                  className={`flex items-center gap-1.5 font-dmsans text-xs tracking-wider uppercase px-4 py-3 border transition-all duration-300 ${
                    signaturesOnly
                      ? 'bg-gold text-espresso border-gold font-semibold'
                      : 'bg-white/60 border-champagne/40 text-taupe hover:border-gold hover:text-espresso'
                  }`}
                >
                  <Sparkles size={12} />
                  <span>Signatures</span>
                </button>
              </div>
            </div>

            {/* Category Filter Pills (Horizontally Scrollable) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-2 border-t border-champagne/20">
              <span className="font-dmsans text-[10px] tracking-widest uppercase text-stone/70 mr-1 shrink-0">
                Category:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={`font-dmsans text-xs tracking-wider uppercase px-4 py-2 border whitespace-nowrap transition-all duration-300 shrink-0 ${
                    activeCat === cat
                      ? 'bg-espresso text-ivory border-espresso font-semibold'
                      : 'bg-white/40 border-stone/25 text-taupe hover:border-espresso hover:text-espresso'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results Summary count */}
          <div className="flex justify-between items-center text-xs font-dmsans text-stone mb-6 max-w-4xl mx-auto px-2">
            <span>
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'creation' : 'creations'}
            </span>
            {(activeCat !== 'All' || vegOnly || signaturesOnly || searchQuery) && (
              <button
                onClick={() => {
                  setActiveCat('All')
                  setVegOnly(false)
                  setSignaturesOnly(false)
                  setSearchQuery('')
                }}
                className="text-gold hover:underline uppercase tracking-wider text-[11px]"
              >
                Reset all filters
              </button>
            )}
          </div>

          {/* Interactive Menu Items Grid */}
          <AnimatePresence mode="wait">
            {filteredItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 glass-ivory border border-champagne/30 p-10 max-w-md mx-auto"
              >
                <SlidersHorizontal size={28} className="text-gold/40 mx-auto mb-3" />
                <h3 className="font-cormorant text-2xl text-espresso font-light">No dishes found</h3>
                <p className="font-inter text-xs text-taupe mt-2">
                  Try adjusting your search keywords or resetting the dietary filters.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`${activeCat}-${vegOnly}-${signaturesOnly}-${searchQuery}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredItems.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.04, 0.4), duration: 0.45 }}
                    onClick={() => setSelectedDish(item)}
                    className="bg-white border border-champagne/30 p-6 hover:border-gold hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between relative overflow-hidden"
                  >
                    {/* Top hover indicator */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div>
                      {/* Tags & Price */}
                      <div className="flex justify-between items-start gap-2 mb-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Leaf size={11} className={item.veg ? 'text-forest' : 'text-red-400'} />
                          {item.region && (
                            <span className="font-dmsans text-[10px] tracking-widest uppercase text-stone/80">
                              {item.region}
                            </span>
                          )}
                          {item.tag && (
                            <span className="bg-gold/15 text-gold font-dmsans text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-sm">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <span className="font-playfair text-lg text-gold font-semibold shrink-0">
                          {item.price}
                        </span>
                      </div>

                      {/* Name */}
                      <h3 className="font-cormorant text-xl text-espresso font-semibold group-hover:text-gold transition-colors duration-300 leading-snug mb-2">
                        {item.name}
                      </h3>

                      {/* Description */}
                      <p className="font-inter text-taupe text-xs leading-relaxed line-clamp-3">
                        {item.desc}
                      </p>
                    </div>

                    {/* Card Footer / View Details Prompt */}
                    <div className="mt-5 pt-3 border-t border-champagne/15 flex items-center justify-between text-xs font-dmsans text-stone/70">
                      <span className="text-[11px] uppercase tracking-wider text-stone/60">
                        {item.cat}
                      </span>
                      <span className="inline-flex items-center gap-1 text-gold text-[11px] font-medium uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                        <span>Details</span>
                        <Eye size={12} />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footnote */}
          <div className="text-center font-inter text-stone/50 text-xs mt-12 max-w-2xl mx-auto space-y-1">
            <p>
              Prices in INR, inclusive of applicable goods & services taxes. Seasonal ingredients sourced fresh from our indigenous partners.
            </p>
            <p className="text-[11px]">
              Please inform your server of any dietary intolerances or severe allergies prior to dining.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
