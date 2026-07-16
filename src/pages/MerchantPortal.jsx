import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import MerchantSidebar from '../components/merchant/MerchantSidebar'
import MerchantDashboard from '../components/merchant/MerchantDashboard'
import MerchantSales from '../components/merchant/MerchantSales'
import MerchantTabs from '../components/merchant/MerchantTabs'
import MerchantInventory from '../components/merchant/MerchantInventory'
import MerchantTransactions from '../components/merchant/MerchantTransactions'
import MerchantFinance from '../components/merchant/MerchantFinance'
import MerchantExpenses from '../components/merchant/MerchantExpenses'

const MerchantPortal = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <MerchantSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <Routes>
          <Route path="/" element={<MerchantDashboard />} />
          <Route path="/sales" element={<MerchantSales />} />
          <Route path="/tabs" element={<MerchantTabs />} />
          <Route path="/inventory" element={<MerchantInventory />} />
          <Route path="/transactions" element={<MerchantTransactions />} />
          <Route path="/finance" element={<MerchantFinance />} />
          <Route path="/expenses" element={<MerchantExpenses />} />
        </Routes>
      </div>
    </div>
  )
}

export default MerchantPortal
