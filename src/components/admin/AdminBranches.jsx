import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Building2, Users, MapPin, X, Check } from 'lucide-react'
import { branches, staff } from '../../data/mockData'

const AdminBranches = () => {
  const [branchList, setBranchList] = useState(branches)
  const [showAdd, setShowAdd] = useState(false)
  const [newBranch, setNewBranch] = useState({ name: '', location: '' })

  const handleAdd = () => {
    setBranchList([...branchList, { id: Date.now(), ...newBranch, manager: 'Unassigned', staff: 0, status: 'Setting Up' }])
    setNewBranch({ name: '', location: '' })
    setShowAdd(false)
  }

  return (
    <div className="p-6 lg:p-8 bg-navy-950 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Branch Management</h1>
          <p className="text-gray-400 text-sm mt-1">Manage all business locations, assign managers, and monitor operations.</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="px-4 py-2 rounded-xl gold-gradient text-navy-900 font-bold text-sm hover:shadow-lg transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Branch
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {branchList.map((branch) => (
          <motion.div key={branch.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="portal-card-dark p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gold-400/10 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-gold-400" />
              </div>
              <span className={`badge ${branch.status === 'Active' ? 'badge-green' : 'badge-gold'}`}>{branch.status}</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{branch.name}</h3>
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
              <MapPin className="w-4 h-4" />
              {branch.location}
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div>
                <p className="text-xs text-gray-500 mb-1">Manager</p>
                <p className="text-sm text-white font-medium">{branch.manager}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Staff</p>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-gray-400" />
                  <p className="text-sm text-white font-medium">{branch.staff}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-navy-900 rounded-2xl p-8 max-w-md w-full border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Add New Branch</h3>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div><label className="text-sm font-medium text-gray-400 mb-1 block">Branch Name</label><input type="text" value={newBranch.name} onChange={(e) => setNewBranch({...newBranch, name: e.target.value})} className="input-field-dark" placeholder="e.g. Branch 4" /></div>
              <div><label className="text-sm font-medium text-gray-400 mb-1 block">Location</label><input type="text" value={newBranch.location} onChange={(e) => setNewBranch({...newBranch, location: e.target.value})} className="input-field-dark" placeholder="e.g. Zomba, Malawi" /></div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAdd(false)} className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all">Cancel</button>
              <button onClick={handleAdd} className="flex-1 px-4 py-3 rounded-xl gold-gradient text-navy-900 font-bold text-sm">Add Branch</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default AdminBranches
