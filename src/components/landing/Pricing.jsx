import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Check, Star, Crown, Zap } from 'lucide-react'

const plans = [
  {
    name: 'Monthly Plan',
    price: 'MWK 50,000',
    period: '/month',
    icon: Zap,
    popular: false,
    features: [
      'Inventory Management',
      'POS System',
      'Sales Tracking',
      'Customer Management',
      'Basic Reports',
      'Barcode Support',
      'Email Support',
    ],
  },
  {
    name: 'Quarterly Plan',
    price: 'MWK 150,000',
    period: ' / 3 months',
    icon: Star,
    popular: true,
    features: [
      'Everything in Monthly plus:',
      'Advanced Reports',
      'Supplier Management',
      'Purchase Orders',
      'Low Stock Alerts',
      'Barcode Printing',
      'Multi-user Accounts',
      'Priority Support',
    ],
  },
  {
    name: 'Full Service',
    price: 'MWK 500,000',
    period: ' one-time',
    icon: Crown,
    popular: false,
    features: [
      'Complete System Installation',
      'Staff Training',
      'Data Migration',
      'Custom Branding',
      'Dedicated Account Manager',
      'Remote & On-site Support',
      'Business Consultation',
      'Priority Feature Requests',
    ],
  },
]

const Pricing = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section id="pricing" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4 block">Simple Pricing</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Choose Your <span className="text-gradient-gold">Plan</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Transparent pricing with no hidden fees. Start with a free trial and scale as you grow.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }} whileHover={{ y: -10 }}
              className={`relative glass-card p-8 ${plan.popular ? 'border-gold-400/40 scale-105 lg:scale-110 z-10' : 'border-white/10'}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="gold-gradient px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                    <Star className="w-4 h-4 text-navy-900 fill-navy-900" />
                    <span className="text-navy-900 text-xs font-bold">Most Popular</span>
                  </div>
                </div>
              )}
              <div className="text-center mb-8">
                <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center ${plan.popular ? 'gold-gradient' : 'bg-white/5'}`}>
                  <plan.icon className={`w-7 h-7 ${plan.popular ? 'text-navy-900' : 'text-gold-400'}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-gray-400 text-sm">{plan.period}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${plan.popular ? 'bg-gold-400/20' : 'bg-white/5'}`}>
                      <Check className={`w-3 h-3 ${plan.popular ? 'text-gold-400' : 'text-gray-400'}`} />
                    </div>
                    <span className={`text-sm ${i === 0 && plan.popular ? 'text-gold-400 font-medium' : 'text-gray-300'}`}>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${plan.popular ? 'btn-gold' : 'btn-glass hover:border-gold-400/30'}`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
