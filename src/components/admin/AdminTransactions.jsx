import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Download, Printer, Eye, Calendar } from 'lucide-react'
import { transactions } from '../../data/mockData'

const AdminTransactions = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterMethod, setFilterMethod] = useState('All')
  const [filterMerchant, setFilterMerchant] = useState('All')
  const [filterBranch, setFilterBranch] = useState('All')

  const merchants = ['All', ...new Set(transactions.map(t => t.merchant))]
  const branches = ['All', ...new Set(transactions.map(t => t.branch))]

  const filtered = transactions.filter(tx => {
    const matchesSearch = tx.customer.toLowerCase().includes(searchTerm.toLowerCase()) || tx.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesMethod = filterMethod === 'All' || tx.method === filterMethod
    const matchesMerchant = filterMerchant === 'All' || tx.merchant === filterMerchant
    const matchesBranch = filterBranch === 'All' || tx.branch === filterBranch
    return matchesSearch && matchesMethod && matchesMerchant && matchesBranch
  })

  const totalFiltered = filtered.reduce((sum, tx) => sum + tx.total, 0)

  return (
    <div className="p-6 lg:p-8 bg-navy-950 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">All Transactions</h1>
          <p className="text-gray-400 text-sm mt-1">Monitor and filter transactions across all branches and merchants.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm hover:bg-white/10 transition-all flex items-center gap-2">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm hover:bg-white/10 transition-all flex items-center gap-2">
            <Printer className="w-4 h-4" /> Print
          </button>
        </div>
      </div>

      <div className="portal-card-dark p-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field-dark pl-9" />
          </div>
          <select value={filterMethod} onChange={(e) => setFilterMethod(e.target.value)} className="input-field-dark">
            <option value="All">All Methods</option>
            <option value="Cash">Cash</option>
            <option value="Mobile Money">Mobile Money</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
          <select value={filterMerchant} onChange={(e) => setFilterMerchant(e.target.value)} className="input-field-dark">
            {merchants.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <select value={filterBranch} onChange={(e) => setFilterBranch(e.target.value)} className="input-field-dark">
            {branches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <div className="input-field-dark flex items-center gap-2 text-gray-500">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">Date Range</span>
          </div>
        </div>
      </div>

      <div className="portal-card-dark p-4 mb-6 flex items-center justify-between">
        <p className="text-gray-400 text-sm">Showing <span className="text-white font-semibold">{filtered.length}</span> transactions</p>
        <p className="text-gold-400 font-bold">Total: MWK {totalFiltered.toLocaleString()}</p>
      </div>

      <div className="portal-card-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">ID</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Customer</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Items</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Total</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Method</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Merchant</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Branch</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Time</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <motion.tr key={tx.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-xs font-mono text-gray-500">{tx.id}</td>
                  <td className="px-4 py-3 text-sm text-white font-medium">{tx.customer}</td>
                  <td className="px-4 py-3 text-sm text-gray-400">{tx.items}</td>
                  <td className="px-4 py-3 text-sm font-bold text-white">MWK {tx.total.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${tx.method === 'Cash' ? 'badge-gold' : tx.method === 'Mobile Money' ? 'badge-green' : 'badge-blue'}`}>{tx.method}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-400">{tx.merchant}</td>
                  <td className="px-4 py-3 text-sm text-gray-400">{tx.branch}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{tx.time}</td>
                  <td className="px-4 py-3">
                    <button className="p-2 text-gray-400 hover:text-gold-400 hover:bg-gold-400/10 rounded-lg transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminTransactions
