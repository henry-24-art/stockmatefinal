import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { LayoutDashboard, ShoppingCart, Package, Users, BarChart3, Settings, Shield, Eye, ArrowRight, Zap, Lock, Globe, FileSpreadsheet } from 'lucide-react'

const merchantFeatures = [
  { icon: ShoppingCart, title: 'Fast Sales & POS', desc: 'Process sales in seconds with a touch-friendly interface optimized for tablets and POS terminals.' },
  { icon: Package, title: 'Quick Inventory', desc: 'Add products with barcode scanning, track stock in real-time, and receive low stock alerts.' },
  { icon: Users, title: 'Customer Tabs', desc: 'Create tabs for walk-in customers, add multiple orders, and checkout with automatic change calculation.' },
  { icon: BarChart3, title: 'Finance Summary', desc: 'View daily sales, cash received, mobile money payments, and profit margins at a glance.' },
  { icon: FileSpreadsheet, title: 'Transaction History', desc: 'Search, filter, and print receipts. Reopen transactions with proper permissions.' },
  { icon: Zap, title: 'Speed Optimized', desc: 'Large buttons, quick search, minimal clicks, keyboard shortcuts, and barcode scanner ready.' },
]

const adminFeatures = [
  { icon: LayoutDashboard, title: 'Real-Time Dashboards', desc: 'Monitor all branches, transactions, and performance metrics from a single unified view.' },
  { icon: Eye, title: 'Full Oversight', desc: 'View all transactions, filter by merchant, payment method, branch, or date range.' },
  { icon: Package, title: 'Inventory Control', desc: 'Add, edit, or remove products. Update prices, manage suppliers, and approve purchases.' },
  { icon: Users, title: 'Staff Management', desc: 'Create merchant accounts, assign roles, reset passwords, activate/deactivate users, assign branches.' },
  { icon: BarChart3, title: 'Financial Reports', desc: 'Generate comprehensive reports, configure taxes, and export to PDF or Excel.' },
  { icon: Shield, title: 'Security & Settings', desc: 'Role-based permissions, password management, backups, API integrations, and cloud sync.' },
]

const AdminMerchantShowcase = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-navy-700/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold-400/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4 block">Dual Portal System</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Two Portals. <span className="text-gradient-gold">One Powerful System.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            StockMate features dedicated portals for merchants and administrators -- each optimized for their specific workflow, while staying seamlessly connected.
          </p>
        </motion.div>

        {/* Merchant Portal */}
        <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16">
          <div className="glass-card p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
              <div className="flex items-center gap-4 mb-4 lg:mb-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center border border-blue-500/20">
                  <ShoppingCart className="w-7 h-7 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Merchant Portal</h3>
                  <p className="text-gray-400 text-sm">For day-to-day operations, sales, and inventory</p>
                </div>
              </div>
              <Link to="/merchant" className="btn-glass inline-flex items-center gap-2 text-sm self-start lg:self-auto">
                Open Merchant Portal <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {merchantFeatures.map((f, i) => (
                <div key={i} className="bg-white/5 rounded-xl p-5 border border-white/5 hover:border-blue-500/20 transition-all duration-300">
                  <f.icon className="w-6 h-6 text-blue-400 mb-3" />
                  <h4 className="font-semibold text-white mb-1">{f.title}</h4>
                  <p className="text-sm text-gray-400">{f.desc}</p>
                </div>
              ))}
            </div>

            {/* Merchant Dashboard Preview */}
            <div className="bg-white/3 rounded-xl p-6 border border-white/5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-gray-300">Merchant Dashboard Preview</span>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Active Customers', value: '4', color: 'text-blue-400' },
                  { label: "Today's Sales", value: 'MWK 485K', color: 'text-green-400' },
                  { label: 'Cash Received', value: 'MWK 210K', color: 'text-gold-400' },
                  { label: 'Low Stock', value: '12 Items', color: 'text-red-400' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/5 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                    <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Admin Portal */}
        <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }}>
          <div className="glass-card p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
              <div className="flex items-center gap-4 mb-4 lg:mb-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400/20 to-gold-600/10 flex items-center justify-center border border-gold-400/20">
                  <Shield className="w-7 h-7 text-gold-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Administrator Portal</h3>
                  <p className="text-gray-400 text-sm">For business oversight, reporting, and management</p>
                </div>
              </div>
              <Link to="/admin" className="btn-gold inline-flex items-center gap-2 text-sm self-start lg:self-auto">
                Open Admin Portal <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {adminFeatures.map((f, i) => (
                <div key={i} className="bg-white/5 rounded-xl p-5 border border-white/5 hover:border-gold-400/20 transition-all duration-300">
                  <f.icon className="w-6 h-6 text-gold-400 mb-3" />
                  <h4 className="font-semibold text-white mb-1">{f.title}</h4>
                  <p className="text-sm text-gray-400">{f.desc}</p>
                </div>
              ))}
            </div>

            {/* Admin Dashboard Preview */}
            <div className="bg-white/3 rounded-xl p-6 border border-white/5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-gray-300">Admin Dashboard Preview</span>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Revenue', value: 'MWK 2.4M', color: 'text-gold-400' },
                  { label: 'Transactions', value: '1,247', color: 'text-blue-400' },
                  { label: 'Active Staff', value: '8', color: 'text-green-400' },
                  { label: 'Branches', value: '3', color: 'text-purple-400' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/5 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                    <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AdminMerchantShowcase
