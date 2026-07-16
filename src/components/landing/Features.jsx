import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Package, ShoppingCart, Users, Truck, ClipboardList, Receipt, Barcode, BarChart3, UserCog, Building2, Shield, Cloud, AlertTriangle, Printer, Smartphone } from 'lucide-react'

const features = [
  { icon: Package, title: 'Inventory Management', description: 'Track every product with real-time stock levels, categories, and locations.' },
  { icon: ShoppingCart, title: 'Sales & Point of Sale', description: 'Fast, intuitive POS system for quick checkouts and smooth transactions.' },
  { icon: Users, title: 'Customer Management', description: 'Build customer profiles, track purchases, and manage loyalty programs.' },
  { icon: Truck, title: 'Supplier Management', description: 'Organize suppliers, track orders, and manage vendor relationships.' },
  { icon: ClipboardList, title: 'Purchase Orders', description: 'Create, send, and track purchase orders with automated workflows.' },
  { icon: Receipt, title: 'Expense Tracking', description: 'Record and categorize all business expenses for accurate bookkeeping.' },
  { icon: Barcode, title: 'Barcode & QR Code', description: 'Scan and print barcodes and QR codes for efficient product handling.' },
  { icon: BarChart3, title: 'Reports & Analytics', description: 'Generate detailed reports on sales, inventory, profit, and performance.' },
  { icon: UserCog, title: 'Employee Management', description: 'Manage staff, track hours, and assign roles with ease.' },
  { icon: Building2, title: 'Multi-Branch', description: 'Operate multiple locations under one unified system.' },
  { icon: Shield, title: 'User Roles & Permissions', description: 'Control access levels and secure sensitive business data.' },
  { icon: Cloud, title: 'Cloud Backup', description: 'Automatic cloud backups ensure your data is always safe.' },
  { icon: Smartphone, title: 'Mobile Friendly', description: 'Access StockMate from any device -- desktop, tablet, or phone.' },
  { icon: AlertTriangle, title: 'Low Stock Alerts', description: 'Get notified before you run out of critical inventory items.' },
  { icon: Printer, title: 'Invoice & Receipt Printing', description: 'Print professional invoices and receipts instantly.' },
]

const Features = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section id="features" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4 block">Powerful Features</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Everything You Need to <span className="text-gradient-gold">Run Your Business</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">StockMate packs enterprise-grade tools into an elegant, easy-to-use platform designed for modern businesses.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {features.map((feature, index) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }} whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(244, 180, 0, 0.1)' }}
              className="glass-card p-6 group cursor-default hover:border-gold-400/30 transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400/20 to-gold-600/10 flex items-center justify-center mb-4 group-hover:from-gold-400/30 group-hover:to-gold-600/20 transition-all duration-300">
                <feature.icon className="w-6 h-6 text-gold-400" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
