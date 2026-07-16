import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ShoppingBasket, Store, Pill, Hammer, UtensilsCrossed, Scissors, Shirt, Warehouse, MonitorSmartphone, BookOpen } from 'lucide-react'

const businesses = [
  { icon: ShoppingBasket, name: 'Supermarkets', description: 'Manage thousands of SKUs with automated reordering and fast checkout.' },
  { icon: Store, name: 'Retail Shops', description: 'Perfect for boutiques, convenience stores, and general merchandise.' },
  { icon: Pill, name: 'Pharmacies', description: 'Track medicines, expiry dates, prescriptions, and regulatory compliance.' },
  { icon: Hammer, name: 'Hardware Stores', description: 'Organize tools, building materials, and supplies by category and brand.' },
  { icon: UtensilsCrossed, name: 'Restaurants', description: 'Menu management, table tracking, and kitchen order tickets.' },
  { icon: Scissors, name: 'Salons', description: 'Appointment scheduling, product sales, and customer loyalty tracking.' },
  { icon: Shirt, name: 'Boutiques', description: 'Size and color variants, seasonal collections, and style management.' },
  { icon: Warehouse, name: 'Wholesale', description: 'Bulk pricing, large inventory volumes, and B2B order management.' },
  { icon: MonitorSmartphone, name: 'Electronics', description: 'Serial number tracking, warranties, and repair management.' },
  { icon: BookOpen, name: 'Bookshops', description: 'ISBN tracking, author management, and genre categorization.' },
]

const BusinessTypes = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section className="section-padding relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4 block">Built For Every Business</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Perfect For <span className="text-gradient-gold">Your Industry</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">StockMate adapts to the unique needs of businesses across every sector.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {businesses.map((biz, index) => (
            <motion.div key={biz.name} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }} whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(244, 180, 0, 0.08)' }}
              className="glass-card p-6 text-center group cursor-default hover:border-gold-400/20 transition-all duration-300">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-gold-400/15 to-gold-600/5 flex items-center justify-center group-hover:from-gold-400/25 group-hover:to-gold-600/15 transition-all duration-300">
                <biz.icon className="w-7 h-7 text-gold-400" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{biz.name}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{biz.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BusinessTypes
