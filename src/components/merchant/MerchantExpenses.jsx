import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Wallet, X } from 'lucide-react'
import { expenses } from '../../data/mockData'

const MerchantExpenses = () => {
  const [expenseList, setExpenseList] = useState(expenses)
  const [showAdd, setShowAdd] = useState(false)
  const [newExpense, setNewExpense] = useState({ category: '', amount: '', description: '' })

  const handleAdd = () => {
    setExpenseList([{ id: Date.now(), ...newExpense, amount: parseInt(newExpense.amount), date: new Date().toISOString().split('T')[0], status: 'Pending' }, ...expenseList])
    setNewExpense({ category: '', amount: '', description: '' })
    setShowAdd(false)
  }

  return (
    <div className="p-6 lg:p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-gray-500 text-sm mt-1">Track and manage business expenses.</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary inline-flex items-center gap-2">
          <Plus className="w-4 h-4" /> Record Expense
        </button>
      </div>

      <div className="portal-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="table-header">Category</th>
                <th className="table-header">Description</th>
                <th className="table-header">Amount</th>
                <th className="table-header">Date</th>
                <th className="table-header">Status</th>
              </tr>
            </thead>
            <tbody>
              {expenseList.map((expense) => (
                <tr key={expense.id} className="table-row">
                  <td className="table-cell font-medium text-gray-900">{expense.category}</td>
                  <td className="table-cell text-gray-600">{expense.description}</td>
                  <td className="table-cell font-bold text-gray-900">MWK {expense.amount.toLocaleString()}</td>
                  <td className="table-cell text-gray-500">{expense.date}</td>
                  <td className="table-cell">
                    <span className={`badge ${expense.status === 'Approved' ? 'badge-green' : 'badge-gold'}`}>{expense.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Record Expense</h3>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Category</label>
                <select value={newExpense.category} onChange={(e) => setNewExpense({...newExpense, category: e.target.value})} className="input-field">
                  <option value="">Select...</option>
                  <option>Inventory Purchase</option>
                  <option>Utilities</option>
                  <option>Marketing</option>
                  <option>Maintenance</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Amount (MWK)</label>
                <input type="number" value={newExpense.amount} onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})} className="input-field" placeholder="0" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Description</label>
                <textarea value={newExpense.description} onChange={(e) => setNewExpense({...newExpense, description: e.target.value})} className="input-field" rows={3} placeholder="Details..." />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAdd(false)} className="flex-1 btn-secondary">Cancel</button>
              <button onClick={handleAdd} className="flex-1 btn-primary">Save</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default MerchantExpenses
