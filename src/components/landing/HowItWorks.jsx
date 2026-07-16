import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { UserPlus, PackagePlus, ShoppingBag, TrendingUp, ArrowRight } from 'lucide-react'

const steps = [
  { icon: UserPlus, title: 'Register', description: "Create your StockMate account in minutes. No credit card required to start your free trial.", color: 'from-blue-500/20 to-blue-600/10', iconColor: 'text-blue-400' },
  { icon: PackagePlus, title: 'Add Products', description: 'Import your inventory via CSV or add products one by one with barcode scanning support.', color: 'from-gold-400/20 to-gold-600/10', iconColor: 'text-gold-400' },
  { icon: ShoppingBag, title: 'Start Selling', description: 'Use the fast POS system to process sales, manage customer tabs, and print receipts.', color: 'from-green-500/20 to-green-600/10', iconColor: 'text-green-400' },
  { icon: TrendingUp, title: 'Track Growth', description: 'Monitor real-time analytics, track profits, and make data-driven business decisions.', color: 'from-purple-500/20 to-purple-600/10', iconColor: 'text-purple-400' },
]

const HowItWorks = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  return (
    <section id="solutions" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0"><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-navy-700/20 rounded-full blur-3xl" /></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-20">
          <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4 block">Simple Process</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">How It <span className="text-gradient-gold">Works</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Get up and running in four simple steps. StockMate is designed to be intuitive from day one.</p>
        </motion.div>
        <div className="relative">
          <div className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div key={step.title} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.2 }} className="relative">
                <div className="flex justify-center mb-6">
                  <motion.div whileHover={{ scale: 1.1 }} className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center border border-white/10`}>
                    <step.icon className={`w-7 h-7 ${step.iconColor}`} />
                  </motion.div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 mb-3">
                    <span className="text-gold-400 text-sm font-bold">Step {index + 1}</span>
                    {index < steps.length - 1 && <ArrowRight className="w-4 h-4 text-gold-400/50 hidden lg:block" />}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && <div className="flex justify-center mt-6 lg:hidden"><ArrowRight className="w-5 h-5 text-gold-400/50 rotate-90" /></div>}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
