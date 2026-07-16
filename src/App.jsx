import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import MerchantPortal from './pages/MerchantPortal'
import AdminPortal from './pages/AdminPortal'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/merchant/*" element={<MerchantPortal />} />
      <Route path="/admin/*" element={<AdminPortal />} />
    </Routes>
  )
}

export default App
