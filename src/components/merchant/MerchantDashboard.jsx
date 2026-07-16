import React from 'react'
import { motion } from 'framer-motion'
import { Users, ShoppingCart, DollarSign, Package, TrendingUp, AlertTriangle, Clock, Search } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { customers, transactions, salesData, paymentMethods, products } from '../../data/mockData'

const MerchantDashboard = () => {
  const activeCustomers = customers.filter(c => c.status === 'active').length
  const waitingCustomers = customers.filter(c => c.status === 'waiting').length
  const todaySales = 485000
  const cashReceived = 210000
  const mobileMoney = 180000
  const bankPayments = 95000
  const lowStockCount = products.filter(p => p.quantity <= p.minStock).length

  const statCards = [
    { label: 'Active Customers', value: activeCustomers, icon: Users, color: 'bg-blue-500', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { label: 'Waiting to Pay', value: waitingCustomers, icon: Clock, color: 'bg-gold-500', bgColor: 'bg-gold-50', textColor: 'text-gold-600' },
    { label: "Today's Sales", value: `MWK ${(todaySales / 1000).toFixed(0)}K`, icon: ShoppingCart, color: 'bg-green-500', bgColor: 'bg-green-50', textColor: 'text-green-600' },
    { label: 'Cash Received', value: `MWK ${(cashReceived / 1000).toFixed(0)}K`, icon: DollarSign, color: 'bg-emerald-500', bgColor: 'bg-emerald-50', textColor: 'text-emerald-600' },
    { label: 'Mobile Money', value: `MWK ${(mobileMoney / 1000).toFixed(0)}K`, icon: DollarSign, color: 'bg-purple-500', bgColor: 'bg-purple-50', textColor: 'text-purple-600' },
    { label: 'Low Stock', value: `${lowStockCount} Items`, icon: AlertTriangle, color: 'bg-red-500', bgColor: 'bg-red-50', textColor: 'text-red-600' },
  ]

  return (
    <div className="p-6 lg:p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search transactions, products..." className="input-field pl-10 w-72" />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        {statCards.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="stat-card">
            <div className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center mb-3`}>
              <stat.icon className={`w-5 h-5 ${stat.textColor}`} />
            </div>
            <p className="text-gray-500 text-xs mb-1">{stat.label}</p>
            <p className="text-xl font-bold text-gray-900">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="portal-card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Weekly Sales</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="sales" fill="#F4B400" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="portal-card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Methods</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={paymentMethods} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                {paymentMethods.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
            {paymentMethods.map((m) => (
              <div key={m.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: m.color }} />
                <span className="text-xs text-gray-600">{m.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="portal-card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Active Customer Tabs</h3>
          <div className="space-y-3">
            {customers.filter(c => c.status === 'active' || c.status === 'waiting').map((customer) => (
              <div key={customer.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${customer.status === 'waiting' ? 'bg-gold-400 animate-pulse' : 'bg-green-400'}`} />
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{customer.name}</p>
                    <p className="text-xs text-gray-500">{customer.items} items • {customer.time}</p>
                  </div>
                </div>
                <span className="font-bold text-gold-600 text-sm">MWK {customer.total.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="portal-card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Transactions</h3>
          <div className="space-y-3">
            {transactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-semibold text-sm text-gray-900">{tx.customer}</p>
                  <p className="text-xs text-gray-500">{tx.method} • {tx.time}</p>
                </div>
                <span className="font-bold text-gray-900 text-sm">MWK {tx.total.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default MerchantDashboard
