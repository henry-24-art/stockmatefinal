import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const footerLinks = {
    Product: ['Features', 'Pricing', 'Integrations', 'API', 'Changelog'],
    Company: ['About Us', 'Careers', 'Blog', 'Press', 'Partners'],
    Resources: ['Documentation', 'Help Center', 'Community', 'Webinars', 'Case Studies'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security', 'Compliance'],
  }
  return (
    <footer id="contact" className="relative border-t border-white/5 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-navy-900" />
              </div>
              <span className="text-2xl font-bold">Stock<span className="text-gradient-gold">Mate</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              The modern, cloud-based inventory and sales management platform built for ambitious businesses looking to grow with technology.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400 text-sm"><Mail className="w-4 h-4 text-gold-400" /><span>hello@stockmate.com</span></div>
              <div className="flex items-center gap-3 text-gray-400 text-sm"><Phone className="w-4 h-4 text-gold-400" /><span>+265 999 123 456</span></div>
              <div className="flex items-center gap-3 text-gray-400 text-sm"><MapPin className="w-4 h-4 text-gold-400" /><span>Lilongwe, Malawi</span></div>
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}><a href="#" className="text-gray-400 text-sm hover:text-gold-400 transition-colors duration-300">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© {currentYear} StockMate. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-gold-400 hover:bg-gold-400/10 transition-all duration-300">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
