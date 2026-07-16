import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Printer, RotateCcw } from 'lucide-react'
import { transactions } from '../../data/mockData'

const MerchantTransactions = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterMethod, setFilterMethod] = useState('All')

  const filtered = transactions.filter(tx => {
    const matchesSearch = tx.customer.toLowerCase().includes(searchTerm.toLowerCase()) || tx.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesMethod = filterMethod === 'All' || tx.method === filterMethod
    return matchesSearch && matchesMethod
  })

  return (
    <div className="p-6 lg:p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Transaction History</h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search transactions..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field pl-12" />
        </div>
        <div className="flex gap-2">
          {['All', 'Cash', 'Mobile Money', 'Bank Transfer'].map(method => (
            <button key={method} onClick={() => setFilterMethod(method)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filterMethod === method ? 'bg-gold-400 text-navy-900' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
              {method}
            </button>
          ))}
        </div>
      </div>

      <div className="portal-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="table-header">ID</th>
                <th className="table-header">Customer</th>
                <th className="table-header">Items</th>
                <th className="table-header">Total</th>
                <th className="table-header">Method</th>
                <th className="table-header">Time</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <motion.tr key={tx.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="table-row">
                  <td className="table-cell font-mono text-xs text-gray-500">{tx.id}</td>
                  <td className="table-cell font-medium text-gray-900">{tx.customer}</td>
                  <td className="table-cell">{tx.items}</td>
                  <td className="table-cell font-bold text-gray-900">MWK {tx.total.toLocaleString()}</td>
                  <td className="table-cell">
                    <span className={`badge ${tx.method === 'Cash' ? 'badge-gold' : tx.method === 'Mobile Money' ? 'badge-green' : 'badge-blue'}`}>{tx.method}</span>
                  </td>
                  <td className="table-cell text-gray-500">{tx.time}</td>
                  <td className="table-cell">
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Printer className="w-4 h-4" /></button>
                      <button className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-lg transition-colors"><RotateCcw className="w-4 h-4" /></button>
                    </div>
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

export default MerchantTransactions
