import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, DollarSign, Package, BarChart3 } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { products, salesData, paymentMethods } from '../../data/mockData'

const MerchantFinance = () => {
  const totalInventoryValue = products.reduce((sum, p) => sum + (p.costPrice * p.quantity), 0)
  const totalExpectedRevenue = products.reduce((sum, p) => sum + (p.sellingPrice * p.quantity), 0)
  const totalExpectedProfit = totalExpectedRevenue - totalInventoryValue
  const profitMargin = ((totalExpectedProfit / totalExpectedRevenue) * 100).toFixed(1)

  const categoryData = [
    { name: 'Beer', value: 125000, cost: 85000 },
    { name: 'Soft Drinks', value: 98000, cost: 58000 },
    { name: 'Spirits', value: 72000, cost: 48000 },
    { name: 'Wines', value: 45000, cost: 28000 },
    { name: 'Others', value: 38000, cost: 22000 },
  ]

  return (
    <div className="p-6 lg:p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Finance & Analytics</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-3">
            <Package className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-gray-500 text-xs mb-1">Inventory Value (Cost)</p>
          <p className="text-xl font-bold text-gray-900">MWK {totalInventoryValue.toLocaleString()}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card">
          <div className="w-10 h-10 rounded-xl bg-gold-50 flex items-center justify-center mb-3">
            <DollarSign className="w-5 h-5 text-gold-500" />
          </div>
          <p className="text-gray-500 text-xs mb-1">Expected Revenue</p>
          <p className="text-xl font-bold text-gray-900">MWK {totalExpectedRevenue.toLocaleString()}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="stat-card">
          <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center mb-3">
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-gray-500 text-xs mb-1">Expected Profit</p>
          <p className="text-xl font-bold text-green-600">MWK {totalExpectedProfit.toLocaleString()}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="stat-card">
          <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center mb-3">
            <BarChart3 className="w-5 h-5 text-purple-500" />
          </div>
          <p className="text-gray-500 text-xs mb-1">Profit Margin</p>
          <p className="text-xl font-bold text-purple-600">{profitMargin}%</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="portal-card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Weekly Sales & Profit</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="sales" fill="#F4B400" radius={[6, 6, 0, 0]} name="Sales" />
              <Bar dataKey="profit" fill="#10B981" radius={[6, 6, 0, 0]} name="Profit" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="portal-card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({name}) => name}>
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={['#F4B400', '#3B82F6', '#10B981', '#8B5CF6', '#EF4444'][index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="portal-card overflow-hidden">
        <h3 className="text-lg font-bold text-gray-900 p-6 pb-0">Product Profit Analysis</h3>
        <div className="overflow-x-auto">
          <table className="w-full mt-4">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="table-header">Product</th>
                <th className="table-header">Qty</th>
                <th className="table-header">Cost</th>
                <th className="table-header">Selling</th>
                <th className="table-header">Total Cost</th>
                <th className="table-header">Exp. Revenue</th>
                <th className="table-header">Exp. Profit</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 8).map((product) => {
                const totalCost = product.costPrice * product.quantity
                const expRevenue = product.sellingPrice * product.quantity
                const expProfit = expRevenue - totalCost
                return (
                  <tr key={product.id} className="table-row">
                    <td className="table-cell font-medium text-gray-900">{product.name}</td>
                    <td className="table-cell">{product.quantity}</td>
                    <td className="table-cell">MWK {product.costPrice.toLocaleString()}</td>
                    <td className="table-cell">MWK {product.sellingPrice.toLocaleString()}</td>
                    <td className="table-cell">MWK {totalCost.toLocaleString()}</td>
                    <td className="table-cell font-semibold">MWK {expRevenue.toLocaleString()}</td>
                    <td className="table-cell text-green-600 font-semibold">MWK {expProfit.toLocaleString()}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default MerchantFinance
