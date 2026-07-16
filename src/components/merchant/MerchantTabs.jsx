import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, CreditCard, ChevronDown, ChevronUp, X, Check, UserPlus } from 'lucide-react'
import { customers, products } from '../../data/mockData'

const MerchantTabs = () => {
  const [tabs, setTabs] = useState(customers.filter(c => c.status !== 'paid'))
  const [selectedTab, setSelectedTab] = useState(null)
  const [showNewTab, setShowNewTab] = useState(false)
  const [newTabName, setNewTabName] = useState('')
  const [showCheckout, setShowCheckout] = useState(false)
  const [checkoutTab, setCheckoutTab] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('')
  const [cashReceived, setCashReceived] = useState('')
  const [searchProduct, setSearchProduct] = useState('')
  const [checkoutComplete, setCheckoutComplete] = useState(false)

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchProduct.toLowerCase()) ||
    p.category.toLowerCase().includes(searchProduct.toLowerCase())
  )

  const createTab = () => {
    if (!newTabName.trim()) return
    const newTab = {
      id: Date.now(),
      name: newTabName,
      identifier: newTabName,
      items: 0,
      total: 0,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'active',
      orders: []
    }
    setTabs([...tabs, newTab])
    setNewTabName('')
    setShowNewTab(false)
  }

  const addProductToTab = (tabId, product) => {
    setTabs(tabs.map(tab => {
      if (tab.id === tabId) {
        const existingOrder = tab.orders.find(o => o.product === product.name)
        let newOrders
        if (existingOrder) {
          newOrders = tab.orders.map(o => o.product === product.name ? { ...o, qty: o.qty + 1, subtotal: (o.qty + 1) * o.unitPrice } : o)
        } else {
          newOrders = [...tab.orders, { product: product.name, qty: 1, unitPrice: product.sellingPrice, subtotal: product.sellingPrice }]
        }
        const totalItems = newOrders.reduce((sum, o) => sum + o.qty, 0)
        const totalAmount = newOrders.reduce((sum, o) => sum + o.subtotal, 0)
        return { ...tab, orders: newOrders, items: totalItems, total: totalAmount }
      }
      return tab
    }))
  }

  const handleCheckout = () => {
    setCheckoutComplete(true)
    setTimeout(() => {
      setTabs(tabs.filter(t => t.id !== checkoutTab.id))
      setShowCheckout(false)
      setCheckoutTab(null)
      setPaymentMethod('')
      setCashReceived('')
      setCheckoutComplete(false)
    }, 3000)
  }

  const change = paymentMethod === 'Cash' && cashReceived ? parseInt(cashReceived) - (checkoutTab?.total || 0) : 0

  return (
    <div className="p-6 lg:p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Tabs</h1>
          <p className="text-gray-500 text-sm mt-1">Manage active customer sessions and running bills.</p>
        </div>
        <button onClick={() => setShowNewTab(true)} className="btn-primary inline-flex items-center gap-2">
          <UserPlus className="w-4 h-4" /> New Customer Tab
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tabs.map((tab) => (
          <motion.div
            key={tab.id}
            layout
            className={`portal-card p-5 cursor-pointer transition-all hover:shadow-lg ${
              selectedTab === tab.id ? 'ring-2 ring-gold-400' : ''
            }`}
            onClick={() => setSelectedTab(selectedTab === tab.id ? null : tab.id)}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-gray-900">{tab.name}</h3>
                <p className="text-xs text-gray-500">{tab.time}</p>
              </div>
              <div className={`w-2 h-2 rounded-full ${tab.status === 'waiting' ? 'bg-gold-400 animate-pulse' : 'bg-green-400'}`} />
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">{tab.items} items</span>
              <span className="text-xl font-bold text-gold-600">MWK {tab.total.toLocaleString()}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); setCheckoutTab(tab); setShowCheckout(true); }}
                className="flex-1 bg-gold-400 hover:bg-gold-500 text-navy-900 font-semibold py-2 rounded-lg text-sm transition-colors"
              >
                Checkout
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setSelectedTab(selectedTab === tab.id ? null : tab.id) }}
                className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                {selectedTab === tab.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>

            <AnimatePresence>
              {selectedTab === tab.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 mb-2">Orders</p>
                    {tab.orders.map((order, i) => (
                      <div key={i} className="flex justify-between text-sm py-1">
                        <span className="text-gray-700">{order.qty}x {order.product}</span>
                        <span className="text-gray-900 font-medium">MWK {order.subtotal.toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="flex justify-between font-bold text-sm pt-2 border-t border-gray-100 mt-2">
                      <span>Total</span>
                      <span className="text-gold-600">MWK {tab.total.toLocaleString()}</span>
                    </div>

                    <div className="mt-4">
                      <div className="relative mb-2">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Add product..."
                          value={searchProduct}
                          onChange={(e) => setSearchProduct(e.target.value)}
                          className="input-field pl-9 py-2 text-sm"
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>
                      {searchProduct && (
                        <div className="space-y-1 max-h-32 overflow-y-auto">
                          {filteredProducts.map((product) => (
                            <button
                              key={product.id}
                              onClick={(e) => { e.stopPropagation(); addProductToTab(tab.id, product); setSearchProduct('') }}
                              className="w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded-lg flex justify-between"
                            >
                              <span>{product.name}</span>
                              <span className="text-gold-600">MWK {product.sellingPrice.toLocaleString()}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* New Tab Modal */}
      <AnimatePresence>
        {showNewTab && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-6 max-w-sm w-full">
              <h3 className="text-lg font-bold text-gray-900 mb-4">New Customer Tab</h3>
              <input
                type="text"
                value={newTabName}
                onChange={(e) => setNewTabName(e.target.value)}
                placeholder="Name or identifier (e.g. Table 4, Man in Blue)"
                className="input-field mb-4"
                onKeyPress={(e) => e.key === 'Enter' && createTab()}
              />
              <div className="flex gap-3">
                <button onClick={() => setShowNewTab(false)} className="flex-1 btn-secondary">Cancel</button>
                <button onClick={createTab} className="flex-1 btn-primary">Create Tab</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {showCheckout && checkoutTab && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
              {checkoutComplete ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Payment Successful!</h3>
                  {change > 0 && <p className="text-gold-600 font-bold text-lg">Change: MWK {change.toLocaleString()}</p>}
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Checkout: {checkoutTab.name}</h3>
                    <button onClick={() => setShowCheckout(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="mb-6">
                    <p className="text-gray-500 text-sm mb-1">Total Amount Due</p>
                    <p className="text-3xl font-bold text-gray-900">MWK {checkoutTab.total.toLocaleString()}</p>
                  </div>
                  <div className="mb-6">
                    <p className="text-sm font-medium text-gray-700 mb-3">Payment Method</p>
                    <div className="grid grid-cols-2 gap-3">
                      {['Cash', 'Mobile Money', 'Bank Transfer', 'Other'].map((method) => (
                        <button key={method} onClick={() => setPaymentMethod(method)}
                          className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                            paymentMethod === method ? 'border-gold-400 bg-gold-50 text-gold-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}>
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>
                  {paymentMethod === 'Cash' && (
                    <div className="mb-6">
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Amount Received</label>
                      <input type="number" value={cashReceived} onChange={(e) => setCashReceived(e.target.value)} placeholder="Enter amount..." className="input-field text-lg" />
                      {change > 0 && <p className="text-gold-600 font-bold mt-2">Change: MWK {change.toLocaleString()}</p>}
                    </div>
                  )}
                  <div className="flex gap-3">
                    <button onClick={() => setShowCheckout(false)} className="flex-1 btn-secondary">Cancel</button>
                    <button onClick={handleCheckout} disabled={!paymentMethod || (paymentMethod === 'Cash' && !cashReceived)}
                      className="flex-1 btn-primary disabled:opacity-50">Complete</button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default MerchantTabs
