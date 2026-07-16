export const products = [
  { id: 1, name: 'Carlsberg', category: 'Beer', quantity: 48, costPrice: 1800, sellingPrice: 2500, supplier: 'Castel Malawi', barcode: '5901234123457', minStock: 24 },
  { id: 2, name: 'Kuche Kuche (KK)', category: 'Beer', quantity: 36, costPrice: 1200, sellingPrice: 1800, supplier: 'Castel Malawi', barcode: '5901234123458', minStock: 20 },
  { id: 3, name: 'Pomme', category: 'Cider', quantity: 24, costPrice: 2200, sellingPrice: 3000, supplier: 'Castel Malawi', barcode: '5901234123459', minStock: 12 },
  { id: 4, name: 'Heineken', category: 'Beer', quantity: 18, costPrice: 2500, sellingPrice: 3500, supplier: 'Heineken Africa', barcode: '5901234123460', minStock: 12 },
  { id: 5, name: 'Coca-Cola 2L', category: 'Soft Drinks', quantity: 60, costPrice: 800, sellingPrice: 1200, supplier: 'Coca-Cola Malawi', barcode: '5901234123461', minStock: 30 },
  { id: 6, name: 'Fanta Orange 2L', category: 'Soft Drinks', quantity: 45, costPrice: 800, sellingPrice: 1200, supplier: 'Coca-Cola Malawi', barcode: '5901234123462', minStock: 25 },
  { id: 7, name: 'Sprite 2L', category: 'Soft Drinks', quantity: 38, costPrice: 800, sellingPrice: 1200, supplier: 'Coca-Cola Malawi', barcode: '5901234123463', minStock: 20 },
  { id: 8, name: 'Smirnoff Vodka', category: 'Spirits', quantity: 12, costPrice: 4500, sellingPrice: 6000, supplier: 'Diageo Malawi', barcode: '5901234123464', minStock: 6 },
  { id: 9, name: 'Jack Daniels', category: 'Spirits', quantity: 8, costPrice: 8500, sellingPrice: 12000, supplier: 'Diageo Malawi', barcode: '5901234123465', minStock: 4 },
  { id: 10, name: 'Four Cousins Red', category: 'Wines', quantity: 15, costPrice: 3500, sellingPrice: 5000, supplier: 'Four Cousins Africa', barcode: '5901234123466', minStock: 8 },
  { id: 11, name: 'Bread Loaf', category: 'Bakery', quantity: 30, costPrice: 500, sellingPrice: 800, supplier: 'Sun Bakery', barcode: '5901234123467', minStock: 15 },
  { id: 12, name: 'Milk 1L', category: 'Dairy', quantity: 42, costPrice: 600, sellingPrice: 900, supplier: 'Kawalazi Dairy', barcode: '5901234123468', minStock: 20 },
]

export const categories = ['Beer', 'Cider', 'Soft Drinks', 'Spirits', 'Wines', 'Bakery', 'Dairy']

export const customers = [
  { id: 1, name: 'Man in Blue T-Shirt', identifier: 'Blue T-Shirt', items: 3, total: 18500, time: '12:34 PM', status: 'active', orders: [
    { product: 'Carlsberg', qty: 2, unitPrice: 2500, subtotal: 5000 },
    { product: 'Coca-Cola 2L', qty: 1, unitPrice: 1200, subtotal: 1200 },
    { product: 'Bread Loaf', qty: 3, unitPrice: 800, subtotal: 2400 },
  ]},
  { id: 2, name: 'Table 4', identifier: 'Table 4', items: 7, total: 42000, time: '12:15 PM', status: 'active', orders: [
    { product: 'Carlsberg', qty: 6, unitPrice: 2500, subtotal: 15000 },
    { product: 'Kuche Kuche', qty: 4, unitPrice: 1800, subtotal: 7200 },
    { product: 'Pomme', qty: 2, unitPrice: 3000, subtotal: 6000 },
    { product: 'Smirnoff Vodka', qty: 1, unitPrice: 6000, subtotal: 6000 },
    { product: 'Coca-Cola 2L', qty: 3, unitPrice: 1200, subtotal: 3600 },
  ]},
  { id: 3, name: 'Couple Near Window', identifier: 'Window Couple', items: 5, total: 28750, time: '11:58 AM', status: 'active', orders: [
    { product: 'Heineken', qty: 2, unitPrice: 3500, subtotal: 7000 },
    { product: 'Four Cousins Red', qty: 1, unitPrice: 5000, subtotal: 5000 },
    { product: 'Bread Loaf', qty: 2, unitPrice: 800, subtotal: 1600 },
    { product: 'Milk 1L', qty: 4, unitPrice: 900, subtotal: 3600 },
  ]},
  { id: 4, name: 'Outside Seat 2', identifier: 'Outside 2', items: 2, total: 9200, time: '12:45 PM', status: 'waiting', orders: [
    { product: 'Sprite 2L', qty: 2, unitPrice: 1200, subtotal: 2400 },
    { product: 'Fanta Orange 2L', qty: 2, unitPrice: 1200, subtotal: 2400 },
  ]},
  { id: 5, name: 'Woman in Yellow Dress', identifier: 'Yellow Dress', items: 0, total: 0, time: '11:30 AM', status: 'paid', orders: [
    { product: 'Pomme', qty: 1, unitPrice: 3000, subtotal: 3000 },
    { product: 'Carlsberg', qty: 2, unitPrice: 2500, subtotal: 5000 },
  ]},
]

export const transactions = [
  { id: 'TXN001', customer: 'Woman in Yellow Dress', items: 3, total: 8000, method: 'Cash', time: '11:45 AM', date: '2026-07-15', merchant: 'John Banda', branch: 'Main Branch' },
  { id: 'TXN002', customer: 'Table 3', items: 5, total: 15600, method: 'Mobile Money', time: '11:20 AM', date: '2026-07-15', merchant: 'Mary Chirwa', branch: 'Main Branch' },
  { id: 'TXN003', customer: 'Man in Red Cap', items: 2, total: 4200, method: 'Cash', time: '10:55 AM', date: '2026-07-15', merchant: 'John Banda', branch: 'Main Branch' },
  { id: 'TXN004', customer: 'VIP Room 1', items: 8, total: 28500, method: 'Bank Transfer', time: '10:30 AM', date: '2026-07-15', merchant: 'Mary Chirwa', branch: 'Main Branch' },
  { id: 'TXN005', customer: 'Table 7', items: 4, total: 9800, method: 'Mobile Money', time: '10:15 AM', date: '2026-07-15', merchant: 'John Banda', branch: 'Main Branch' },
  { id: 'TXN006', customer: 'Bar Counter', items: 6, total: 18200, method: 'Cash', time: '09:50 AM', date: '2026-07-15', merchant: 'Mary Chirwa', branch: 'Main Branch' },
  { id: 'TXN007', customer: 'Outside Table 1', items: 3, total: 6500, method: 'Cash', time: '09:30 AM', date: '2026-07-15', merchant: 'John Banda', branch: 'Main Branch' },
  { id: 'TXN008', customer: 'Table 2', items: 5, total: 12400, method: 'Mobile Money', time: '09:10 AM', date: '2026-07-15', merchant: 'Mary Chirwa', branch: 'Main Branch' },
]

export const staff = [
  { id: 1, name: 'John Banda', email: 'john@stockmate.com', role: 'Merchant', branch: 'Main Branch', status: 'Active', lastActive: '2 min ago' },
  { id: 2, name: 'Mary Chirwa', email: 'mary@stockmate.com', role: 'Merchant', branch: 'Main Branch', status: 'Active', lastActive: '5 min ago' },
  { id: 3, name: 'Peter Mwale', email: 'peter@stockmate.com', role: 'Merchant', branch: 'Branch 2', status: 'Active', lastActive: '1 hour ago' },
  { id: 4, name: 'Grace Banda', email: 'grace@stockmate.com', role: 'Cashier', branch: 'Main Branch', status: 'Inactive', lastActive: '3 days ago' },
  { id: 5, name: 'Daniel Kaunda', email: 'daniel@stockmate.com', role: 'Manager', branch: 'Branch 2', status: 'Active', lastActive: '30 min ago' },
]

export const branches = [
  { id: 1, name: 'Main Branch', location: 'Lilongwe City Centre', manager: 'John Banda', staff: 8, status: 'Active' },
  { id: 2, name: 'Branch 2', location: 'Area 3, Lilongwe', manager: 'Peter Mwale', staff: 5, status: 'Active' },
  { id: 3, name: 'Branch 3', location: 'Blantyre CBD', manager: 'Unassigned', staff: 0, status: 'Setting Up' },
]

export const salesData = [
  { name: 'Mon', sales: 125000, profit: 45000 },
  { name: 'Tue', sales: 148000, profit: 52000 },
  { name: 'Wed', sales: 112000, profit: 38000 },
  { name: 'Thu', sales: 165000, profit: 58000 },
  { name: 'Fri', sales: 198000, profit: 72000 },
  { name: 'Sat', sales: 245000, profit: 95000 },
  { name: 'Sun', sales: 210000, profit: 78000 },
]

export const topProducts = [
  { name: 'Carlsberg', sales: 245000, qty: 98 },
  { name: 'Coca-Cola 2L', sales: 156000, qty: 130 },
  { name: 'Kuche Kuche', sales: 142000, qty: 79 },
  { name: 'Bread Loaf', sales: 98000, qty: 122 },
  { name: 'Milk 1L', sales: 87000, qty: 97 },
]

export const paymentMethods = [
  { name: 'Cash', value: 485000, color: '#F4B400' },
  { name: 'Mobile Money', value: 320000, color: '#10B981' },
  { name: 'Bank Transfer', value: 145000, color: '#3B82F6' },
  { name: 'Card', value: 80000, color: '#8B5CF6' },
]

export const expenses = [
  { id: 1, category: 'Inventory Purchase', amount: 450000, date: '2026-07-14', description: 'Weekly stock replenishment', status: 'Approved' },
  { id: 2, category: 'Utilities', amount: 85000, date: '2026-07-13', description: 'Electricity & Water', status: 'Approved' },
  { id: 3, category: 'Staff Salaries', amount: 320000, date: '2026-07-12', description: 'Monthly payroll', status: 'Approved' },
  { id: 4, category: 'Marketing', amount: 45000, date: '2026-07-10', description: 'Social media campaign', status: 'Pending' },
  { id: 5, category: 'Maintenance', amount: 28000, date: '2026-07-09', description: 'POS terminal repair', status: 'Approved' },
]

export const suppliers = [
  { id: 1, name: 'Castel Malawi', contact: '+265 999 111 222', email: 'orders@castel.mw', products: 3, status: 'Active' },
  { id: 2, name: 'Coca-Cola Malawi', contact: '+265 888 333 444', email: 'sales@cocacola.mw', products: 3, status: 'Active' },
  { id: 3, name: 'Diageo Malawi', contact: '+265 777 555 666', email: 'orders@diageo.mw', products: 2, status: 'Active' },
  { id: 4, name: 'Four Cousins Africa', contact: '+265 666 777 888', email: 'sales@fourcousins.mw', products: 1, status: 'Active' },
  { id: 5, name: 'Sun Bakery', contact: '+265 555 999 000', email: 'hello@sunbakery.mw', products: 1, status: 'Active' },
]
