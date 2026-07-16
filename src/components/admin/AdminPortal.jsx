import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AdminSidebar from '../../components/admin/AdminSidebar'
import AdminDashboard from '../../components/admin/AdminDashboard'
import AdminInventory from '../../components/admin/AdminInventory'
import AdminReports from '../../components/admin/AdminReports'
import AdminStaff from '../../components/admin/AdminStaff'
import AdminBranches from '../../components/admin/AdminBranches'
import AdminTransactions from '../../components/admin/AdminTransactions'
import AdminSettings from '../../components/admin/AdminSettings'

const AdminPortal = () => {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex min-h-screen bg-navy-950">
      <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className="flex-1 min-h-screen overflow-y-auto">
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/inventory" element={<AdminInventory />} />
          <Route path="/reports" element={<AdminReports />} />
          <Route path="/staff" element={<AdminStaff />} />
          <Route path="/branches" element={<AdminBranches />} />
          <Route path="/transactions" element={<AdminTransactions />} />
          <Route path="/settings" element={<AdminSettings />} />
        </Routes>
      </main>
    </div>
  )
}

export default AdminPortal