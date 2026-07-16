import React, { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, ShoppingCart, Users, Package, Receipt,
  BarChart3, Wallet, Settings, LogOut, ChevronLeft, ChevronRight,
  Menu
} from 'lucide-react'

const menuItems = [
  { path: '/merchant', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/merchant/sales', icon: ShoppingCart, label: 'Sales & POS' },
  { path: '/merchant/tabs', icon: Users, label: 'Customer Tabs' },
  { path: '/merchant/inventory', icon: Package, label: 'Inventory' },
  { path: '/merchant/transactions', icon: Receipt, label: 'Transactions' },
  { path: '/merchant/finance', icon: BarChart3, label: 'Finance' },
  { path: '/merchant/expenses', icon: Wallet, label: 'Expenses' },
]

const MerchantSidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const SidebarContent = ({ collapsed }) => (
    <div className="h-full flex flex-col">
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-gray-200 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center flex-shrink-0">
          <ShoppingCart className="w-5 h-5 text-navy-900" />
        </div>
        {!collapsed && (
          <div>
            <span className="text-xl font-bold text-gray-900">Stock<span className="text-gold-500">Mate</span></span>
            <p className="text-xs text-gray-500">Merchant Portal</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-gold-50 text-gold-600 border border-gold-200'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-gold-500' : ''}`} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-gray-200 space-y-1">
        <button className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all w-full ${collapsed ? 'justify-center' : ''}`}>
          <Settings className="w-5 h-5" />
          {!collapsed && <span>Settings</span>}
        </button>
        <Link to="/" className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all w-full ${collapsed ? 'justify-center' : ''}`}>
          <LogOut className="w-5 h-5" />
          {!collapsed && <span>Logout</span>}
        </Link>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="hidden lg:flex items-center justify-center py-2 border-t border-gray-200 text-gray-400 hover:text-gray-600"
      >
        {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
      </button>
    </div>
  )

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center"
      >
        <Menu className="w-5 h-5 text-gray-700" />
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-white shadow-2xl z-50"
          >
            <SidebarContent collapsed={false} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <div className={`hidden lg:block fixed left-0 top-0 bottom-0 bg-white border-r border-gray-200 shadow-sm transition-all duration-300 z-40 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <SidebarContent collapsed={!sidebarOpen} />
      </div>
    </>
  )
}

export default MerchantSidebar
