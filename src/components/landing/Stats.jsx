import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Activity, Building2, Cloud, Shield } from 'lucide-react'

const stats = [
  { icon: Activity, title: 'Real-Time Inventory Tracking', description: 'Monitor stock levels instantly across all locations' },
  { icon: Building2, title: 'Multi-Branch Support', description: 'Manage multiple stores from a single dashboard' },
  { icon: Cloud, title: 'Cloud Based', description: 'Access your business data from anywhere, anytime' },
  { icon: Shield, title: 'Secure Daily Backups', description: 'Your data is automatically backed up every day' },
]

const Stats = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  return (
    <section className="relative py-16 -mt-8 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div key={stat.title} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }} whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="glass-card p-6 text-center group cursor-default">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-gold-400/20 to-gold-600/10 flex items-center justify-center group-hover:from-gold-400/30 group-hover:to-gold-600/20 transition-all duration-300">
                <stat.icon className="w-7 h-7 text-gold-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{stat.title}</h3>
              <p className="text-sm text-gray-400">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Stats
