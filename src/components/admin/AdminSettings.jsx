import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Building2, Receipt, CreditCard, Bell, Shield, Key, Database, Cloud, Save, Check } from 'lucide-react'

const settingSections = [
  {
    id: 'business',
    title: 'Business Information',
    icon: Building2,
    fields: [
      { label: 'Business Name', type: 'text', value: 'StockMate Demo Store' },
      { label: 'Business Email', type: 'email', value: 'demo@stockmate.com' },
      { label: 'Phone Number', type: 'tel', value: '+265 999 123 456' },
      { label: 'Address', type: 'text', value: 'Lilongwe, Malawi' },
      { label: 'Tax ID', type: 'text', value: 'TAX-2024-001' },
    ]
  },
  {
    id: 'tax',
    title: 'Tax Configuration',
    icon: Receipt,
    fields: [
      { label: 'VAT Rate (%)', type: 'number', value: '16' },
      { label: 'Tax Registration Number', type: 'text', value: 'VAT-123456' },
      { label: 'Apply Tax To', type: 'select', value: 'All Products', options: ['All Products', 'Selected Categories', 'None'] },
    ]
  },
  {
    id: 'payment',
    title: 'Payment Methods',
    icon: CreditCard,
    fields: [
      { label: 'Accept Cash', type: 'toggle', value: true },
      { label: 'Accept Mobile Money', type: 'toggle', value: true },
      { label: 'Accept Bank Transfer', type: 'toggle', value: true },
      { label: 'Accept Card Payments', type: 'toggle', value: false },
    ]
  },
  {
    id: 'notifications',
    title: 'Notifications',
    icon: Bell,
    fields: [
      { label: 'Low Stock Alerts', type: 'toggle', value: true },
      { label: 'Daily Sales Summary', type: 'toggle', value: true },
      { label: 'New Transaction Alert', type: 'toggle', value: false },
      { label: 'Expense Approval Required', type: 'toggle', value: true },
    ]
  },
  {
    id: 'security',
    title: 'Security & Access',
    icon: Shield,
    fields: [
      { label: 'Two-Factor Authentication', type: 'toggle', value: false },
      { label: 'Session Timeout (minutes)', type: 'number', value: '30' },
      { label: 'Password Expiry (days)', type: 'number', value: '90' },
    ]
  },
  {
    id: 'backup',
    title: 'Backup & Restore',
    icon: Database,
    fields: [
      { label: 'Auto Backup', type: 'toggle', value: true },
      { label: 'Backup Frequency', type: 'select', value: 'Daily', options: ['Hourly', 'Daily', 'Weekly', 'Monthly'] },
      { label: 'Last Backup', type: 'text', value: '2026-07-15 06:00 AM', disabled: true },
    ]
  },
]

const AdminSettings = () => {
  const [activeSection, setActiveSection] = useState('business')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const currentSection = settingSections.find(s => s.id === activeSection)

  return (
    <div className="p-6 lg:p-8 bg-navy-950 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-gray-400 text-sm mt-1">Configure business information, taxes, payments, security, and more.</p>
        </div>
        <button onClick={handleSave} className="px-4 py-2 rounded-xl gold-gradient text-navy-900 font-bold text-sm hover:shadow-lg transition-all flex items-center gap-2">
          {saved ? <><Check className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Changes</>}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="space-y-1">
          {settingSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeSection === section.id
                  ? 'bg-gold-400/15 text-gold-400 border border-gold-400/20'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <section.icon className="w-5 h-5" />
              {section.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 portal-card-dark p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gold-400/10 flex items-center justify-center">
              <currentSection.icon className="w-5 h-5 text-gold-400" />
            </div>
            <h2 className="text-xl font-bold text-white">{currentSection.title}</h2>
          </div>

          <div className="space-y-5">
            {currentSection.fields.map((field, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-3">
                <label className="text-sm text-gray-400 w-48 flex-shrink-0">{field.label}</label>
                {field.type === 'toggle' ? (
                  <button
                    className={`w-12 h-6 rounded-full transition-all relative ${field.value ? 'bg-gold-400' : 'bg-gray-600'}`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all ${field.value ? 'left-6' : 'left-0.5'}`} />
                  </button>
                ) : field.type === 'select' ? (
                  <select className="input-field-dark flex-1" defaultValue={field.value}>
                    {field.options.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                ) : (
                  <input
                    type={field.type}
                    defaultValue={field.value}
                    disabled={field.disabled}
                    className={`input-field-dark flex-1 ${field.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminSettings
