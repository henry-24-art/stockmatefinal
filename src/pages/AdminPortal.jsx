import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AdminSidebar from '../components/admin/AdminSidebar'
import AdminDashboard from '../components/admin/AdminDashboard'
import AdminTransactions from '../components/admin/AdminTransactions'
import AdminInventory from '../components/admin/AdminInventory'
import AdminStaff from '../components/admin/AdminStaff'
import AdminBranches from '../components/admin/AdminBranches'
import AdminReports from '../components/admin/AdminReports'
import AdminSettings from '../components/admin/AdminSettings'
import AdminFinance from '../components/admin/AdminFinance'

const AdminPortal = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-navy-950 flex">
      <AdminSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/transactions" element={<AdminTransactions />} />
          <Route path="/inventory" element={<AdminInventory />} />
          <Route path="/staff" element={<AdminStaff />} />
          <Route path="/branches" element={<AdminBranches />} />
          <Route path="/reports" element={<AdminReports />} />
          <Route path="/finance" element={<AdminFinance />} />
          <Route path="/settings" element={<AdminSettings />} />
        </Routes>
      </div>
    </div>
  )
}

export default AdminPortal
