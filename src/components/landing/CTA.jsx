import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, Sparkles } from 'lucide-react'

const CTA = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900" />
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-400/5 rounded-full blur-3xl" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-navy-700/30 rounded-full blur-3xl" />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <motion.div initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-400/10 border border-gold-400/20 mb-8">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span className="text-gold-400 text-sm font-semibold">Start Your Free Trial Today</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Ready to <span className="text-gradient-gold">Grow</span> Your Business?</h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Join businesses using StockMate to simplify inventory, increase sales, improve efficiency, and make smarter business decisions with one intelligent cloud platform.
          </p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#pricing" className="btn-gold inline-flex items-center justify-center gap-2 group">
              Get Started Today <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="btn-glass inline-flex items-center justify-center gap-2">Book a Demo</a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-8 text-gray-500 text-sm">
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-400" /><span>No credit card required</span></div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-400" /><span>14-day free trial</span></div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-400" /><span>Cancel anytime</span></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA
