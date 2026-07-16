import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { FileSpreadsheet, FileText, BarChart3, Calendar, Filter } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { salesData, paymentMethods, topProducts } from '../../data/mockData'

const reportTypes = [
  { id: 'sales', name: 'Sales Report', icon: BarChart3, desc: 'Daily, weekly, and monthly sales breakdown' },
  { id: 'inventory', name: 'Inventory Report', icon: FileSpreadsheet, desc: 'Stock levels, valuations, and movement' },
  { id: 'financial', name: 'Financial Report', icon: FileText, desc: 'Profit & loss, revenue, and expenses' },
  { id: 'staff', name: 'Staff Performance', icon: BarChart3, desc: 'Merchant sales and activity tracking' },
]

const AdminReports = () => {
  const [selectedReport, setSelectedReport] = useState('sales')
  const [dateRange, setDateRange] = useState('This Month')

  // Stable trend values — computed once, not on every render
  const productsWithTrend = useMemo(() => {
    return topProducts.map((product) => ({
      ...product,
      trend: Math.floor(Math.random() * 20 + 5),
    }))
  }, [])

  return (
    <div className="p-6 lg:p-8 bg-navy-950 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Reports & Export</h1>
          <p className="text-gray-400 text-sm mt-1">Generate, view, and export comprehensive business reports.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm hover:bg-white/10 transition-all flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4" /> Export Excel
          </button>
          <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm hover:bg-white/10 transition-all flex items-center gap-2">
            <FileText className="w-4 h-4" /> Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {reportTypes.map((report) => (
          <motion.button
            key={report.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedReport(report.id)}
            className={`portal-card-dark p-5 text-left transition-all ${selectedReport === report.id ? 'ring-2 ring-gold-400' : ''}`}
          >
            <report.icon className={`w-8 h-8 mb-3 ${selectedReport === report.id ? 'text-gold-400' : 'text-gray-400'}`} />
            <h3 className="font-bold text-white mb-1">{report.name}</h3>
            <p className="text-xs text-gray-500">{report.desc}</p>
          </motion.button>
        ))}
      </div>

      <div className="portal-card-dark p-4 mb-6 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="input-field-dark w-40 py-2">
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
            <option>This Quarter</option>
            <option>This Year</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select className="input-field-dark w-40 py-2">
            <option>All Branches</option>
            <option>Main Branch</option>
            <option>Branch 2</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="portal-card-dark p-6">
          <h3 className="text-lg font-bold text-white mb-4">Sales Overview</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3A5F" />
              <XAxis dataKey="name" tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Tooltip contentStyle={{ backgroundColor: '#1A365D', border: '1px solid #2A4A6F', borderRadius: '12px' }} />
              <Bar dataKey="sales" fill="#F4B400" radius={[6, 6, 0, 0]} />
              <Bar dataKey="profit" fill="#10B981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="portal-card-dark p-6">
          <h3 className="text-lg font-bold text-white mb-4">Payment Method Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={paymentMethods} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {paymentMethods.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1A365D', border: '1px solid #2A4A6F', borderRadius: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="portal-card-dark p-6 mt-6">
        <h3 className="text-lg font-bold text-white mb-4">Top Performing Products</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Rank</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Product</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Units Sold</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Revenue</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Trend</th>
              </tr>
            </thead>
            <tbody>
              {productsWithTrend.map((product, i) => (
                <tr key={`${product.name}-${i}`} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3"><span className="w-7 h-7 rounded-lg bg-gold-400/10 inline-flex items-center justify-center text-gold-400 font-bold text-sm">{i + 1}</span></td>
                  <td className="px-4 py-3 text-sm text-white font-medium">{product.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-400">{product.qty}</td>
                  <td className="px-4 py-3 text-sm font-bold text-gold-400">MWK {product.sales.toLocaleString()}</td>
                  <td className="px-4 py-3"><span className="text-green-400 text-sm flex items-center gap-1">+{product.trend}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}

export default AdminReports