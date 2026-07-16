import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, Package, AlertTriangle, Barcode, Edit, Trash2, X, Check, TrendingUp, TrendingDown } from 'lucide-react'
import { products, categories } from '../../data/mockData'

const AdminInventory = () => {
  const [inventory, setInventory] = useState(products)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [newProduct, setNewProduct] = useState({ name: '', category: '', quantity: '', costPrice: '', sellingPrice: '', supplier: '', barcode: '', minStock: '' })

  const filteredProducts = inventory.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.barcode.includes(searchTerm)
  )

  const lowStockProducts = inventory.filter(p => p.quantity <= p.minStock)
  const totalValue = inventory.reduce((sum, p) => sum + (p.costPrice * p.quantity), 0)
  const totalExpectedRevenue = inventory.reduce((sum, p) => sum + (p.sellingPrice * p.quantity), 0)

  const handleAddProduct = () => {
    const product = { id: Date.now(), ...newProduct, quantity: parseInt(newProduct.quantity), costPrice: parseInt(newProduct.costPrice), sellingPrice: parseInt(newProduct.sellingPrice), minStock: parseInt(newProduct.minStock) }
    setInventory([...inventory, product])
    setNewProduct({ name: '', category: '', quantity: '', costPrice: '', sellingPrice: '', supplier: '', barcode: '', minStock: '' })
    setShowAddProduct(false)
  }

  const handleUpdatePrice = (id, newPrice) => {
    setInventory(inventory.map(p => p.id === id ? { ...p, sellingPrice: parseInt(newPrice) || p.sellingPrice } : p))
    setEditingProduct(null)
  }

  const handleDelete = (id) => setInventory(inventory.filter(p => p.id !== id))

  return (
    <div className="p-6 lg:p-8 bg-navy-950 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Inventory Control</h1>
          <p className="text-gray-400 text-sm mt-1">Manage products, prices, stock levels, and suppliers across all branches.</p>
        </div>
        <button onClick={() => setShowAddProduct(true)} className="px-4 py-2 rounded-xl gold-gradient text-navy-900 font-bold text-sm hover:shadow-lg transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="stat-card-dark">
          <p className="text-gray-400 text-xs mb-1">Total Products</p>
          <p className="text-2xl font-bold text-white">{inventory.length}</p>
        </div>
        <div className="stat-card-dark">
          <p className="text-gray-400 text-xs mb-1">Inventory Value</p>
          <p className="text-2xl font-bold text-gold-400">MWK {totalValue.toLocaleString()}</p>
        </div>
        <div className="stat-card-dark">
          <p className="text-gray-400 text-xs mb-1">Expected Revenue</p>
          <p className="text-2xl font-bold text-green-400">MWK {totalExpectedRevenue.toLocaleString()}</p>
        </div>
      </div>

      {lowStockProducts.length > 0 && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400" />
          <p className="text-red-400 text-sm font-medium">{lowStockProducts.length} products below minimum stock level</p>
        </div>
      )}

      <div className="relative mb-6">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field-dark pl-12" />
      </div>

      <div className="portal-card-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Product</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Category</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Stock</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Cost</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Selling</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Supplier</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                        <Package className="w-4 h-4 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm text-white font-medium">{product.name}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1"><Barcode className="w-3 h-3" /> {product.barcode}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="badge bg-white/5 text-gray-400 border border-white/10">{product.category}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold text-sm ${product.quantity <= product.minStock ? 'text-red-400' : 'text-green-400'}`}>{product.quantity}</span>
                      {product.quantity <= product.minStock && <AlertTriangle className="w-4 h-4 text-red-400" />}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-400">MWK {product.costPrice.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    {editingProduct === product.id ? (
                      <div className="flex items-center gap-2">
                        <input type="number" defaultValue={product.sellingPrice} className="input-field-dark w-24 py-1 text-sm" id={`price-${product.id}`} />
                        <button onClick={() => handleUpdatePrice(product.id, document.getElementById(`price-${product.id}`).value)} className="text-green-400"><Check className="w-4 h-4" /></button>
                        <button onClick={() => setEditingProduct(null)} className="text-red-400"><X className="w-4 h-4" /></button>
                      </div>
                    ) : (
                      <span className="text-sm font-bold text-gold-400">MWK {product.sellingPrice.toLocaleString()}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-400">{product.supplier}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => setEditingProduct(product.id)} className="p-2 text-gray-400 hover:text-gold-400 hover:bg-gold-400/10 rounded-lg transition-colors"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(product.id)} className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-navy-900 rounded-2xl p-8 max-w-lg w-full border border-white/10 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Add New Product</h3>
              <button onClick={() => setShowAddProduct(false)} className="text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div><label className="text-sm font-medium text-gray-400 mb-1 block">Product Name</label><input type="text" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="input-field-dark" placeholder="e.g. Carlsberg" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-400 mb-1 block">Category</label><select value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})} className="input-field-dark"><option value="">Select...</option>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                <div><label className="text-sm font-medium text-gray-400 mb-1 block">Quantity</label><input type="number" value={newProduct.quantity} onChange={(e) => setNewProduct({...newProduct, quantity: e.target.value})} className="input-field-dark" placeholder="0" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-400 mb-1 block">Cost Price</label><input type="number" value={newProduct.costPrice} onChange={(e) => setNewProduct({...newProduct, costPrice: e.target.value})} className="input-field-dark" placeholder="MWK" /></div>
                <div><label className="text-sm font-medium text-gray-400 mb-1 block">Selling Price</label><input type="number" value={newProduct.sellingPrice} onChange={(e) => setNewProduct({...newProduct, sellingPrice: e.target.value})} className="input-field-dark" placeholder="MWK" /></div>
              </div>
              <div><label className="text-sm font-medium text-gray-400 mb-1 block">Supplier</label><input type="text" value={newProduct.supplier} onChange={(e) => setNewProduct({...newProduct, supplier: e.target.value})} className="input-field-dark" placeholder="Supplier name" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-400 mb-1 block">Barcode</label><input type="text" value={newProduct.barcode} onChange={(e) => setNewProduct({...newProduct, barcode: e.target.value})} className="input-field-dark" placeholder="Scan or enter" /></div>
                <div><label className="text-sm font-medium text-gray-400 mb-1 block">Min Stock</label><input type="number" value={newProduct.minStock} onChange={(e) => setNewProduct({...newProduct, minStock: e.target.value})} className="input-field-dark" placeholder="Alert threshold" /></div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAddProduct(false)} className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all">Cancel</button>
              <button onClick={handleAddProduct} className="flex-1 px-4 py-3 rounded-xl gold-gradient text-navy-900 font-bold text-sm">Add Product</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default AdminInventory
