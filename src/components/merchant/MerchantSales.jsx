import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, Smartphone, Landmark, X, Check, ShoppingCart } from 'lucide-react'
import { products } from '../../data/mockData'

const MerchantSales = () => {
  const [cart, setCart] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showCheckout, setShowCheckout] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('')
  const [cashReceived, setCashReceived] = useState('')
  const [checkoutComplete, setCheckoutComplete] = useState(false)

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.barcode.includes(searchTerm)
  )

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id)
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item))
    } else {
      setCart([...cart, { ...product, qty: 1 }])
    }
  }

  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta)
        return { ...item, qty: newQty }
      }
      return item
    }))
  }

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id))

  const cartTotal = cart.reduce((sum, item) => sum + item.sellingPrice * item.qty, 0)

  const handleCheckout = () => {
    setCheckoutComplete(true)
    setTimeout(() => {
      setCart([])
      setShowCheckout(false)
      setPaymentMethod('')
      setCashReceived('')
      setCheckoutComplete(false)
    }, 3000)
  }

  const change = paymentMethod === 'Cash' && cashReceived ? parseInt(cashReceived) - cartTotal : 0

  return (
    <div className="p-6 lg:p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Sales & POS</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Search */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, category, or barcode..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-12 py-4 text-base"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filteredProducts.map((product) => (
              <motion.button
                key={product.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => addToCart(product)}
                className="portal-card p-4 text-left hover:shadow-md transition-shadow"
              >
                <p className="font-semibold text-sm text-gray-900 truncate">{product.name}</p>
                <p className="text-xs text-gray-500">{product.category}</p>
                <p className="text-gold-600 font-bold mt-2">MWK {product.sellingPrice.toLocaleString()}</p>
                <p className={`text-xs mt-1 ${product.quantity <= product.minStock ? 'text-red-500' : 'text-green-500'}`}>
                  Stock: {product.quantity}
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Cart */}
        <div className="portal-card p-6 sticky top-6 h-fit">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Current Sale</h3>
          {cart.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Add products to start selling</p>
            </div>
          ) : (
            <div className="space-y-3 mb-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-900 truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">MWK {item.sellingPrice.toLocaleString()} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 rounded-lg bg-gray-200 flex items-center justify-center hover:bg-gray-300">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center font-semibold text-sm">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 rounded-lg bg-gray-200 flex items-center justify-center hover:bg-gray-300">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="font-bold text-sm w-20 text-right">MWK {(item.sellingPrice * item.qty).toLocaleString()}</span>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {cart.length > 0 && (
            <>
              <div className="border-t border-gray-200 pt-4 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Total</span>
                  <span className="text-2xl font-bold text-gray-900">MWK {cartTotal.toLocaleString()}</span>
                </div>
              </div>
              <button
                onClick={() => setShowCheckout(true)}
                className="w-full btn-primary py-4 text-base"
              >
                Checkout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Checkout Modal */}
      <AnimatePresence>
        {showCheckout && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              {checkoutComplete ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Payment Successful!</h3>
                  {paymentMethod === 'Cash' && change > 0 && (
                    <p className="text-gold-600 font-bold text-lg">Change: MWK {change.toLocaleString()}</p>
                  )}
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Checkout</h3>
                    <button onClick={() => setShowCheckout(false)} className="text-gray-400 hover:text-gray-600">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="mb-6">
                    <p className="text-gray-500 text-sm mb-1">Total Amount Due</p>
                    <p className="text-3xl font-bold text-gray-900">MWK {cartTotal.toLocaleString()}</p>
                  </div>

                  <div className="mb-6">
                    <p className="text-sm font-medium text-gray-700 mb-3">Select Payment Method</p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'Cash', icon: Banknote, label: 'Cash' },
                        { id: 'Mobile Money', icon: Smartphone, label: 'Mobile Money' },
                        { id: 'Bank Transfer', icon: Landmark, label: 'Bank/Card' },
                        { id: 'Other', icon: CreditCard, label: 'Other' },
                      ].map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id)}
                          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                            paymentMethod === method.id
                              ? 'border-gold-400 bg-gold-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <method.icon className={`w-6 h-6 ${paymentMethod === method.id ? 'text-gold-500' : 'text-gray-400'}`} />
                          <span className={`text-xs font-medium ${paymentMethod === method.id ? 'text-gold-600' : 'text-gray-600'}`}>{method.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {paymentMethod === 'Cash' && (
                    <div className="mb-6">
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Amount Received</label>
                      <input
                        type="number"
                        value={cashReceived}
                        onChange={(e) => setCashReceived(e.target.value)}
                        placeholder="Enter amount..."
                        className="input-field text-lg"
                      />
                      {change > 0 && (
                        <p className="text-gold-600 font-bold mt-2">Change: MWK {change.toLocaleString()}</p>
                      )}
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button onClick={() => setShowCheckout(false)} className="flex-1 btn-secondary">Cancel</button>
                    <button
                      onClick={handleCheckout}
                      disabled={!paymentMethod || (paymentMethod === 'Cash' && !cashReceived)}
                      className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Complete Payment
                    </button>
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

export default MerchantSales
