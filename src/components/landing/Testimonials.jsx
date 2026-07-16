import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  { name: 'James Mwale', role: 'Owner, Mwale Supermarket', content: 'StockMate transformed how we manage our supermarket. Real-time inventory tracking means we never run out of stock, and the POS system is incredibly fast. Our sales have increased by 30% since we started using it.', rating: 5 },
  { name: 'Grace Banda', role: 'Manager, Banda Hardware', content: 'Before StockMate, we were using spreadsheets and losing money on stock discrepancies. Now everything is automated. The low stock alerts alone have saved us thousands in lost sales.', rating: 5 },
  { name: 'Patrick Chirwa', role: 'Owner, Chirwa Electronics', content: 'The multi-branch feature is a game-changer. I can monitor all three of my stores from my phone. The analytics dashboard gives me insights I never had before. Best investment for my business.', rating: 5 },
  { name: 'Esther Phiri', role: 'Pharmacist, City Pharmacy', content: 'As a pharmacy, we need precise inventory control. StockMate handles expiry dates, batch tracking, and regulatory compliance perfectly. The barcode system makes dispensing so much faster.', rating: 5 },
  { name: 'Daniel Kaunda', role: 'Owner, Kaunda Bar & Grill', content: 'The bar tab feature is exactly what we needed. Customers can order multiple times and pay at the end. The checkout is fast, change calculation is automatic, and our staff love how easy it is.', rating: 5 },
  { name: 'Linda Tembo', role: 'Director, Tembo Wholesale', content: 'Managing wholesale inventory used to be a nightmare. StockMate handles bulk pricing, large volumes, and supplier management seamlessly. The reports help us make better purchasing decisions.', rating: 5 },
]

const Testimonials = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0"><div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-navy-700/20 rounded-full blur-3xl" /></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Loved by <span className="text-gradient-gold">Business Owners</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">See what our customers say about how StockMate has transformed their businesses.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div key={testimonial.name} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }} whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="glass-card p-6 group hover:border-gold-400/20 transition-all duration-300">
              <div className="mb-4"><Quote className="w-8 h-8 text-gold-400/30" /></div>
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold-400 fill-gold-400" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">"{testimonial.content}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
                  <span className="text-navy-900 font-bold text-sm">{testimonial.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-gray-500 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
