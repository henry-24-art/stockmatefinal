import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, Package, AlertTriangle, Barcode, Edit, Trash2, X } from 'lucide-react'
import { products, categories } from '../../data/mockData'

const MerchantInventory = () => {
  const [inventory, setInventory] = useState(products)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [newProduct, setNewProduct] = useState({ name: '', category: '', quantity: '', costPrice: '', sellingPrice: '', supplier: '', barcode: '', minStock: '' })

  const filteredProducts = inventory.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.barcode.includes(searchTerm)
  )

  const lowStockProducts = inventory.filter(p => p.quantity <= p.minStock)

  const handleAddProduct = () => {
    const product = { id: Date.now(), ...newProduct, quantity: parseInt(newProduct.quantity), costPrice: parseInt(newProduct.costPrice), sellingPrice: parseInt(newProduct.sellingPrice), minStock: parseInt(newProduct.minStock) }
    setInventory([...inventory, product])
    setNewProduct({ name: '', category: '', quantity: '', costPrice: '', sellingPrice: '', supplier: '', barcode: '', minStock: '' })
    setShowAddProduct(false)
  }

  return (
    <div className="p-6 lg:p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
          <p className="text-gray-500 text-sm mt-1">Manage products, stock levels, and alerts.</p>
        </div>
        <button onClick={() => setShowAddProduct(true)} className="btn-primary inline-flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {lowStockProducts.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          <p className="text-red-700 text-sm font-medium">{lowStockProducts.length} products are below minimum stock level</p>
        </div>
      )}

      <div className="relative mb-6">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field pl-12" />
      </div>

      <div className="portal-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="table-header">Product</th>
                <th className="table-header">Category</th>
                <th className="table-header">Stock</th>
                <th className="table-header">Cost Price</th>
                <th className="table-header">Selling Price</th>
                <th className="table-header">Supplier</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="table-row">
                  <td className="table-cell">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Package className="w-4 h-4 text-gray-500" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1"><Barcode className="w-3 h-3" /> {product.barcode}</p>
                      </div>
                    </div>
                  </td>
                  <td className="table-cell"><span className="badge bg-gray-100 text-gray-600">{product.category}</span></td>
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${product.quantity <= product.minStock ? 'text-red-500' : 'text-green-600'}`}>{product.quantity}</span>
                      {product.quantity <= product.minStock && <AlertTriangle className="w-4 h-4 text-red-500" />}
                    </div>
                  </td>
                  <td className="table-cell">MWK {product.costPrice.toLocaleString()}</td>
                  <td className="table-cell font-semibold">MWK {product.sellingPrice.toLocaleString()}</td>
                  <td className="table-cell text-gray-500">{product.supplier}</td>
                  <td className="table-cell">
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Edit className="w-4 h-4" /></button>
                      <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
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
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Add New Product</h3>
              <button onClick={() => setShowAddProduct(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div><label className="text-sm font-medium text-gray-700 mb-1 block">Product Name</label><input type="text" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="input-field" placeholder="e.g. Carlsberg" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-700 mb-1 block">Category</label><select value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})} className="input-field"><option value="">Select...</option>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                <div><label className="text-sm font-medium text-gray-700 mb-1 block">Quantity</label><input type="number" value={newProduct.quantity} onChange={(e) => setNewProduct({...newProduct, quantity: e.target.value})} className="input-field" placeholder="0" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-700 mb-1 block">Cost Price</label><input type="number" value={newProduct.costPrice} onChange={(e) => setNewProduct({...newProduct, costPrice: e.target.value})} className="input-field" placeholder="MWK" /></div>
                <div><label className="text-sm font-medium text-gray-700 mb-1 block">Selling Price</label><input type="number" value={newProduct.sellingPrice} onChange={(e) => setNewProduct({...newProduct, sellingPrice: e.target.value})} className="input-field" placeholder="MWK" /></div>
              </div>
              <div><label className="text-sm font-medium text-gray-700 mb-1 block">Supplier</label><input type="text" value={newProduct.supplier} onChange={(e) => setNewProduct({...newProduct, supplier: e.target.value})} className="input-field" placeholder="Supplier name" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-700 mb-1 block">Barcode</label><input type="text" value={newProduct.barcode} onChange={(e) => setNewProduct({...newProduct, barcode: e.target.value})} className="input-field" placeholder="Scan or enter" /></div>
                <div><label className="text-sm font-medium text-gray-700 mb-1 block">Min Stock Level</label><input type="number" value={newProduct.minStock} onChange={(e) => setNewProduct({...newProduct, minStock: e.target.value})} className="input-field" placeholder="Alert threshold" /></div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAddProduct(false)} className="flex-1 btn-secondary">Cancel</button>
              <button onClick={handleAddProduct} className="flex-1 btn-primary">Add Product</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default MerchantInventory
