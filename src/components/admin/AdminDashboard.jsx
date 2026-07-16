import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Building2, Eye } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Line } from 'recharts'
import { salesData, transactions, staff, branches, topProducts } from '../../data/mockData'

const performanceData = [
  { name: 'Week 1', sales: 850000, target: 900000 },
  { name: 'Week 2', sales: 920000, target: 900000 },
  { name: 'Week 3', sales: 1100000, target: 1000000 },
  { name: 'Week 4', sales: 1250000, target: 1100000 },
]

const AdminDashboard = () => {
  const totalRevenue = 2400000
  const totalTransactions = 1247
  const activeStaff = staff.filter(s => s.status === 'Active').length
  const activeBranches = branches.filter(b => b.status === 'Active').length

  const stats = [
    { label: 'Total Revenue', value: `MWK ${(totalRevenue / 1000000).toFixed(1)}M`, change: '+12.5%', up: true, icon: DollarSign, color: 'bg-gold-400/10 text-gold-400' },
    { label: 'Transactions', value: totalTransactions.toLocaleString(), change: '+8.2%', up: true, icon: ShoppingCart, color: 'bg-blue-400/10 text-blue-400' },
    { label: 'Active Staff', value: activeStaff, change: '+2', up: true, icon: Users, color: 'bg-green-400/10 text-green-400' },
    { label: 'Branches', value: activeBranches, change: '1 setting up', up: true, icon: Building2, color: 'bg-purple-400/10 text-purple-400' },
  ]

  return (
    <div className="p-6 lg:p-8 bg-navy-950 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Complete business oversight across all branches.</p>
        </div>
        <div className="text-right">
          <p className="text-gray-500 text-xs">Last updated</p>
          <p className="text-white text-sm font-medium">{new Date().toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="stat-card-dark">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${stat.up ? 'text-green-400' : 'text-red-400'}`}>
                {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <p className="text-gray-400 text-xs mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="portal-card-dark p-6">
          <h3 className="text-lg font-bold text-white mb-4">Sales Performance vs Target</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F4B400" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#F4B400" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3A5F" />
              <XAxis dataKey="name" tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Tooltip contentStyle={{ backgroundColor: '#1A365D', border: '1px solid #2A4A6F', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="sales" stroke="#F4B400" fillOpacity={1} fill="url(#colorSales)" />
              <Line type="monotone" dataKey="target" stroke="#10B981" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="portal-card-dark p-6">
          <h3 className="text-lg font-bold text-white mb-4">Weekly Revenue Trend</h3>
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="portal-card-dark p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Recent Transactions (All Branches)</h3>
            <button className="text-gold-400 text-sm hover:text-gold-300 flex items-center gap-1">
              <Eye className="w-4 h-4" /> View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-3">ID</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-3">Customer</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-3">Branch</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-3">Merchant</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-3">Total</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-3">Method</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-3 py-3 text-xs font-mono text-gray-500">{tx.id}</td>
                    <td className="px-3 py-3 text-sm text-white font-medium">{tx.customer}</td>
                    <td className="px-3 py-3 text-sm text-gray-400">{tx.branch}</td>
                    <td className="px-3 py-3 text-sm text-gray-400">{tx.merchant}</td>
                    <td className="px-3 py-3 text-sm font-bold text-white">MWK {tx.total.toLocaleString()}</td>
                    <td className="px-3 py-3">
                      <span className={`badge ${tx.method === 'Cash' ? 'badge-gold' : tx.method === 'Mobile Money' ? 'badge-green' : 'badge-blue'}`}>{tx.method}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="portal-card-dark p-6">
          <h3 className="text-lg font-bold text-white mb-4">Top Selling Products</h3>
          <div className="space-y-4">
            {topProducts.map((product, i) => (
              <div key={product.name} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gold-400/10 flex items-center justify-center text-gold-400 font-bold text-sm">{i + 1}</div>
                <div className="flex-1">
                  <p className="text-sm text-white font-medium">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.qty} units sold</p>
                </div>
                <span className="text-sm font-bold text-gold-400">MWK {(product.sales / 1000).toFixed(0)}K</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminDashboard
