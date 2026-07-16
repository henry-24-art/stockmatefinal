import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, DollarSign, Wallet, PiggyBank, Receipt } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line } from 'recharts'
import { products, salesData, expenses, paymentMethods } from '../../data/mockData'

const profitTrend = [
  { month: 'Jan', revenue: 850000, expenses: 620000, profit: 230000 },
  { month: 'Feb', revenue: 920000, expenses: 650000, profit: 270000 },
  { month: 'Mar', revenue: 1100000, expenses: 780000, profit: 320000 },
  { month: 'Apr', revenue: 1250000, expenses: 850000, profit: 400000 },
  { month: 'May', revenue: 1180000, expenses: 820000, profit: 360000 },
  { month: 'Jun', revenue: 1350000, expenses: 900000, profit: 450000 },
  { month: 'Jul', revenue: 1420000, expenses: 950000, profit: 470000 },
]

const AdminFinance = () => {
  const totalInventoryValue = products.reduce((sum, p) => sum + (p.costPrice * p.quantity), 0)
  const totalExpectedRevenue = products.reduce((sum, p) => sum + (p.sellingPrice * p.quantity), 0)
  const totalExpectedProfit = totalExpectedRevenue - totalInventoryValue
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0)
  const monthlyRevenue = salesData.reduce((sum, s) => sum + s.sales, 0)
  const monthlyProfit = salesData.reduce((sum, s) => sum + s.profit, 0)

  return (
    <div className="p-6 lg:p-8 bg-navy-950 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Financial Reports</h1>
          <p className="text-gray-400 text-sm mt-1">Comprehensive financial analysis, profit tracking, and expense management.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card-dark">
          <div className="w-10 h-10 rounded-xl bg-gold-400/10 flex items-center justify-center mb-3">
            <DollarSign className="w-5 h-5 text-gold-400" />
          </div>
          <p className="text-gray-400 text-xs mb-1">Inventory Value (Cost)</p>
          <p className="text-2xl font-bold text-white">MWK {totalInventoryValue.toLocaleString()}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card-dark">
          <div className="w-10 h-10 rounded-xl bg-green-400/10 flex items-center justify-center mb-3">
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-gray-400 text-xs mb-1">Expected Revenue</p>
          <p className="text-2xl font-bold text-gold-400">MWK {totalExpectedRevenue.toLocaleString()}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="stat-card-dark">
          <div className="w-10 h-10 rounded-xl bg-blue-400/10 flex items-center justify-center mb-3">
            <PiggyBank className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-gray-400 text-xs mb-1">Expected Profit</p>
          <p className="text-2xl font-bold text-green-400">MWK {totalExpectedProfit.toLocaleString()}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="stat-card-dark">
          <div className="w-10 h-10 rounded-xl bg-red-400/10 flex items-center justify-center mb-3">
            <TrendingDown className="w-5 h-5 text-red-400" />
          </div>
          <p className="text-gray-400 text-xs mb-1">Total Expenses</p>
          <p className="text-2xl font-bold text-red-400">MWK {totalExpenses.toLocaleString()}</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="portal-card-dark p-6">
          <h3 className="text-lg font-bold text-white mb-4">Profit Trend (Monthly)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={profitTrend}>
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3A5F" />
              <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Tooltip contentStyle={{ backgroundColor: '#1A365D', border: '1px solid #2A4A6F', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="profit" stroke="#10B981" fillOpacity={1} fill="url(#colorProfit)" />
              <Line type="monotone" dataKey="revenue" stroke="#F4B400" strokeWidth={2} />
              <Line type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="portal-card-dark p-6">
          <h3 className="text-lg font-bold text-white mb-4">Revenue by Payment Method</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={paymentMethods} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3A5F" />
              <XAxis type="number" tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis dataKey="name" type="category" tick={{ fill: '#6B7280', fontSize: 12 }} width={100} />
              <Tooltip contentStyle={{ backgroundColor: '#1A365D', border: '1px solid #2A4A6F', borderRadius: '12px' }} />
              <Bar dataKey="value" fill="#F4B400" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="portal-card-dark p-6">
        <h3 className="text-lg font-bold text-white mb-4">Recent Expenses</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Category</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Description</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Amount</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Date</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-sm text-white font-medium">{expense.category}</td>
                  <td className="px-4 py-3 text-sm text-gray-400">{expense.description}</td>
                  <td className="px-4 py-3 text-sm font-bold text-red-400">MWK {expense.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{expense.date}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${expense.status === 'Approved' ? 'badge-green' : 'badge-gold'}`}>{expense.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}

export default AdminFinance
