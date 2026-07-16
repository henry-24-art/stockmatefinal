import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart3, QrCode, ShoppingCart, Package, Receipt, Cloud, TrendingUp, FileText, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const rotatingHeadlines = [
  "Tired of Recording Sales in Books?",
  "Still Managing Inventory Manually?",
  "Never Lose Track of Your Stock Again.",
  "Stop Guessing. Start Growing.",
  "Your Business Deserves Better Than Spreadsheets.",
  "Know What's Selling in Real Time.",
  "Every Sale Counts. Every Product Matters.",
  "From Chaos to Control.",
  "Smart Businesses Choose StockMate.",
]

const floatingIcons = [
  { Icon: BarChart3, delay: 0, x: '10%', y: '20%' },
  { Icon: QrCode, delay: 1, x: '85%', y: '15%' },
  { Icon: ShoppingCart, delay: 2, x: '15%', y: '70%' },
  { Icon: Package, delay: 1.5, x: '80%', y: '65%' },
  { Icon: Receipt, delay: 0.5, x: '50%', y: '10%' },
  { Icon: Cloud, delay: 2.5, x: '70%', y: '80%' },
  { Icon: TrendingUp, delay: 1.2, x: '25%', y: '85%' },
  { Icon: FileText, delay: 0.8, x: '90%', y: '40%' },
]

const Hero = () => {
  const [currentHeadline, setCurrentHeadline] = useState(0)
  const [showFinal, setShowFinal] = useState(false)

  useEffect(() => {
    if (showFinal) return
    const interval = setInterval(() => {
      setCurrentHeadline((prev) => {
        if (prev >= rotatingHeadlines.length - 1) { setShowFinal(true); return prev }
        return prev + 1
      })
    }, 3500)
    return () => clearInterval(interval)
  }, [showFinal])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden hero-gradient pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-navy-700/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />
      </div>

      {floatingIcons.map(({ Icon, delay, x, y }, i) => (
        <motion.div key={i} className="absolute text-gold-400/20" style={{ left: x, top: y }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -15, 0] }}
          transition={{ opacity: { delay: delay + 1, duration: 1 }, y: { delay: delay + 1, duration: 4, repeat: Infinity, ease: 'easeInOut' } }}>
          <Icon className="w-8 h-8 md:w-12 md:h-12" />
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <AnimatePresence mode="wait">
              {!showFinal ? (
                <motion.div key={currentHeadline} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }} className="h-8 mb-6">
                  <span className="text-gold-400 text-lg font-medium">{rotatingHeadlines[currentHeadline]}</span>
                </motion.div>
              ) : <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-8 mb-6" />}
            </AnimatePresence>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
              <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
                <span className="text-white">Stock</span><span className="text-gradient-gold">Mate</span>
              </h1>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Run Your Entire Business From One Smart Dashboard
              </h2>
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
              className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              StockMate is a modern, cloud-based inventory and sales management platform designed to help businesses streamline their daily operations from one intelligent dashboard.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#pricing" className="btn-gold text-center">Start Free Trial</a>
              <Link to="/merchant" className="btn-glass text-center inline-flex items-center justify-center gap-2">
                Try Merchant Portal <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.5 }}
            className="relative hidden lg:block">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card p-6 glow-gold">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4 text-navy-900" />
                  </div>
                  <span className="font-bold text-lg">StockMate Dashboard</span>
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'Total Sales', value: 'MWK 2.4M', color: 'text-green-400' },
                  { label: 'Products', value: '1,247', color: 'text-gold-400' },
                  { label: 'Low Stock', value: '12 Items', color: 'text-red-400' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/5 rounded-xl p-3">
                    <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
                    <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white/5 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Revenue Analytics</span>
                  <span className="text-xs text-gold-400">+24.5% this month</span>
                </div>
                <div className="flex items-end gap-2 h-24">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 80].map((h, i) => (
                    <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }}
                      transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-gold-600/40 to-gold-400/60" />
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-500"><span>Jan</span><span>Dec</span></div>
              </div>

              <div className="bg-white/5 rounded-xl p-4">
                <p className="text-sm font-medium mb-3">Recent Transactions</p>
                {[
                  { item: 'Coca-Cola 2L', qty: 5, total: 'MWK 12,500', time: '2 min ago' },
                  { item: 'Carlsberg Beer', qty: 12, total: 'MWK 36,000', time: '5 min ago' },
                  { item: 'Bread Loaf', qty: 8, total: 'MWK 8,000', time: '12 min ago' },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                    <div>
                      <p className="text-sm font-medium">{tx.item}</p>
                      <p className="text-xs text-gray-500">{tx.qty} units • {tx.time}</p>
                    </div>
                    <span className="text-sm font-semibold text-gold-400">{tx.total}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -top-4 -right-4 glass-card p-4 glow-gold">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Today's Revenue</p>
                  <p className="text-lg font-bold text-white">MWK 485K</p>
                </div>
              </div>
            </motion.div>

            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-6 -left-6 glass-card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                  <Package className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Low Stock Alert</p>
                  <p className="text-sm font-semibold text-red-400">12 items need restock</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-900 to-transparent" />
    </section>
  )
}

export default Hero
