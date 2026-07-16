import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, UserPlus, Key, Power, Trash2, X, Check, Shield, Building2, Mail, Phone } from 'lucide-react'
import { staff, branches } from '../../data/mockData'

const AdminStaff = () => {
  const [staffList, setStaffList] = useState(staff)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddStaff, setShowAddStaff] = useState(false)
  const [newStaff, setNewStaff] = useState({ name: '', email: '', role: 'Merchant', branch: 'Main Branch' })

  const filtered = staffList.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.role.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddStaff = () => {
    setStaffList([...staffList, { id: Date.now(), ...newStaff, status: 'Active', lastActive: 'Just now' }])
    setNewStaff({ name: '', email: '', role: 'Merchant', branch: 'Main Branch' })
    setShowAddStaff(false)
  }

  const toggleStatus = (id) => {
    setStaffList(staffList.map(s => s.id === id ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' } : s))
  }

  return (
    <div className="p-6 lg:p-8 bg-navy-950 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Staff Management</h1>
          <p className="text-gray-400 text-sm mt-1">Create accounts, assign roles, manage permissions, and monitor activity.</p>
        </div>
        <button onClick={() => setShowAddStaff(true)} className="px-4 py-2 rounded-xl gold-gradient text-navy-900 font-bold text-sm hover:shadow-lg transition-all flex items-center gap-2">
          <UserPlus className="w-4 h-4" /> Add Staff
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="stat-card-dark"><p className="text-gray-400 text-xs mb-1">Total Staff</p><p className="text-2xl font-bold text-white">{staffList.length}</p></div>
        <div className="stat-card-dark"><p className="text-gray-400 text-xs mb-1">Active</p><p className="text-2xl font-bold text-green-400">{staffList.filter(s => s.status === 'Active').length}</p></div>
        <div className="stat-card-dark"><p className="text-gray-400 text-xs mb-1">Merchants</p><p className="text-2xl font-bold text-blue-400">{staffList.filter(s => s.role === 'Merchant').length}</p></div>
        <div className="stat-card-dark"><p className="text-gray-400 text-xs mb-1">Managers</p><p className="text-2xl font-bold text-purple-400">{staffList.filter(s => s.role === 'Manager').length}</p></div>
      </div>

      <div className="relative mb-6">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input type="text" placeholder="Search staff..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field-dark pl-12" />
      </div>

      <div className="portal-card-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Name</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Role</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Branch</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Status</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Last Active</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((person) => (
                <tr key={person.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center">
                        <span className="text-navy-900 font-bold text-sm">{person.name.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <div>
                        <p className="text-sm text-white font-medium">{person.name}</p>
                        <p className="text-xs text-gray-500">{person.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`badge ${person.role === 'Admin' ? 'badge-gold' : person.role === 'Manager' ? 'badge-purple' : person.role === 'Merchant' ? 'badge-blue' : 'badge-green'}`}>
                      {person.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-400">{person.branch}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${person.status === 'Active' ? 'badge-green' : 'badge-red'}`}>{person.status}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{person.lastActive}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-gold-400 hover:bg-gold-400/10 rounded-lg transition-colors" title="Reset Password"><Key className="w-4 h-4" /></button>
                      <button onClick={() => toggleStatus(person.id)} className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors" title="Toggle Status"><Power className="w-4 h-4" /></button>
                      <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors" title="Delete"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddStaff && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-navy-900 rounded-2xl p-8 max-w-md w-full border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Add New Staff</h3>
              <button onClick={() => setShowAddStaff(false)} className="text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div><label className="text-sm font-medium text-gray-400 mb-1 block">Full Name</label><input type="text" value={newStaff.name} onChange={(e) => setNewStaff({...newStaff, name: e.target.value})} className="input-field-dark" placeholder="John Doe" /></div>
              <div><label className="text-sm font-medium text-gray-400 mb-1 block">Email</label><input type="email" value={newStaff.email} onChange={(e) => setNewStaff({...newStaff, email: e.target.value})} className="input-field-dark" placeholder="john@stockmate.com" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-400 mb-1 block">Role</label><select value={newStaff.role} onChange={(e) => setNewStaff({...newStaff, role: e.target.value})} className="input-field-dark"><option>Merchant</option><option>Manager</option><option>Cashier</option><option>Admin</option></select></div>
                <div><label className="text-sm font-medium text-gray-400 mb-1 block">Branch</label><select value={newStaff.branch} onChange={(e) => setNewStaff({...newStaff, branch: e.target.value})} className="input-field-dark">{branches.map(b => <option key={b.id}>{b.name}</option>)}</select></div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAddStaff(false)} className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all">Cancel</button>
              <button onClick={handleAddStaff} className="flex-1 px-4 py-3 rounded-xl gold-gradient text-navy-900 font-bold text-sm">Create Account</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default AdminStaff
