import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Wine, Users, CreditCard, Clock, Receipt, Bell, TrendingUp, Smartphone } from 'lucide-react'

const barFeatures = [
  { icon: Users, title: 'Customer Tabs', description: "Create tabs for customers using names or identifiers like 'Man in Blue T-Shirt' or 'Table 4'. Track running bills in real-time." },
  { icon: Wine, title: 'Quick Ordering', description: 'Search products by name, category, or barcode. Add to tabs instantly with automatic total calculation.' },
  { icon: CreditCard, title: 'Smart Checkout', description: 'Cash, Mobile Money, Bank Transfer, or Card. Auto-calculates change for cash payments with clear confirmation.' },
  { icon: Clock, title: 'Live Dashboard', description: "See Active Customers, Today's Sales, Payment Methods, and Low Stock Alerts at a glance." },
  { icon: Receipt, title: 'Transaction History', description: 'Search, reopen, and print receipts. Full audit trail of every transaction with role-based permissions.' },
  { icon: Bell, title: 'Low Stock Alerts', description: 'Get notified when inventory falls below threshold. Never disappoint a customer with an out-of-stock item.' },
  { icon: TrendingUp, title: 'Profit Analytics', description: 'Track expected revenue, gross profit, and margins by product and category. Interactive charts included.' },
  { icon: Smartphone, title: 'Touch-Friendly POS', description: 'Optimized for tablets and POS terminals. Large buttons, quick search, minimal clicks, barcode scanner ready.' },
]

const BarModule = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0"><div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-400/3 rounded-full blur-3xl" /></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-400/10 border border-gold-400/20 mb-6">
            <Wine className="w-4 h-4 text-gold-400" />
            <span className="text-gold-400 text-sm font-semibold">Bar & Hospitality Module</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Built for <span className="text-gradient-gold">Bars, Restaurants & Clubs</span></h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            A specialized module for hospitality businesses where customers order throughout their stay and pay when they leave. Simple, fast, and optimized for busy environments.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card p-8 mb-16 max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Active Customer Tabs</h3>
            <span className="text-sm text-gold-400 bg-gold-400/10 px-3 py-1 rounded-full">4 Active</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Man in Blue T-Shirt', items: 3, total: 'MWK 18,500', time: '12:34 PM', status: 'active' },
              { name: 'Table 4', items: 7, total: 'MWK 42,000', time: '12:15 PM', status: 'active' },
              { name: 'Couple Near Window', items: 5, total: 'MWK 28,750', time: '11:58 AM', status: 'active' },
              { name: 'Outside Seat 2', items: 2, total: 'MWK 9,200', time: '12:45 PM', status: 'waiting' },
            ].map((tab, i) => (
              <motion.div key={i} whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-xl border ${tab.status === 'waiting' ? 'bg-gold-400/5 border-gold-400/20' : 'bg-white/5 border-white/10'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${tab.status === 'waiting' ? 'bg-gold-400 animate-pulse' : 'bg-green-400'}`} />
                  <span className="text-xs text-gray-400">{tab.time}</span>
                </div>
                <p className="font-semibold text-sm mb-1">{tab.name}</p>
                <p className="text-xs text-gray-400">{tab.items} items</p>
                <p className="text-gold-400 font-bold mt-2">{tab.total}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {barFeatures.map((feature, index) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }} whileHover={{ y: -5 }}
              className="glass-card p-6 group hover:border-gold-400/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400/15 to-gold-600/5 flex items-center justify-center mb-4 group-hover:from-gold-400/25 transition-all duration-300">
                <feature.icon className="w-6 h-6 text-gold-400" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 glass-card p-6 text-center">
          <p className="text-gray-400 text-sm">
            <span className="text-gold-400 font-semibold">Bonus Features:</span> Table Management • Split Bills • Transfer Tabs • Suspend & Resume Sales • Kitchen/Bar Tickets • Happy Hour Pricing • Credit Accounts • End-of-Day Cash Reconciliation • Loss & Breakage Recording
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default BarModule
