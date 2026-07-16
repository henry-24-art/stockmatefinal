# StockMate - Complete Business Management System

A premium, luxury SaaS landing page with fully functional **Merchant Portal** and **Administrator Portal** for StockMate — a cloud-based Inventory, Sales, and Business Management System.

## 🎨 Design

- **Primary:** Deep Navy Blue (#0B1E3A – #1A365D)
- **Secondary:** Charcoal Black (#111827)
- **Accent:** Gold / Amber (#F4B400 – #FFC107)
- **Style:** Glassmorphism, floating elements, smooth animations

## 🚀 Tech Stack

- **React 18** — UI Framework
- **React Router DOM** — Client-side routing
- **Vite** — Build Tool
- **Tailwind CSS** — Styling
- **Framer Motion** — Animations
- **Recharts** — Charts & graphs
- **Lucide React** — Icons
- **React Intersection Observer** — Scroll-triggered animations

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🗺️ Routes

| Route | Description |
|-------|-------------|
| `/` | Landing Page (marketing site) |
| `/merchant` | Merchant Portal — day-to-day operations |
| `/merchant/sales` | Sales & POS |
| `/merchant/tabs` | Customer Tabs (Bar & Hospitality) |
| `/merchant/inventory` | Inventory Management |
| `/merchant/transactions` | Transaction History |
| `/merchant/finance` | Finance & Analytics |
| `/merchant/expenses` | Expense Tracking |
| `/admin` | Admin Portal — business oversight |
| `/admin/transactions` | All Transactions (filterable) |
| `/admin/inventory` | Inventory Control (add/edit/delete) |
| `/admin/staff` | Staff Management (CRUD, roles) |
| `/admin/branches` | Branch Management |
| `/admin/reports` | Reports & Export (PDF/Excel) |
| `/admin/finance` | Financial Reports & Analytics |
| `/admin/settings` | System Settings |

## 📁 Project Structure

```
stockmate-complete/
├── public/
├── src/
│   ├── components/
│   │   ├── landing/          # Landing page sections
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Stats.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── BusinessTypes.jsx
│   │   │   ├── BarModule.jsx
│   │   │   ├── AdminMerchantShowcase.jsx
│   │   │   ├── Pricing.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   ├── CTA.jsx
│   │   │   └── Footer.jsx
│   │   ├── merchant/         # Merchant Portal
│   │   │   ├── MerchantSidebar.jsx
│   │   │   ├── MerchantDashboard.jsx
│   │   │   ├── MerchantSales.jsx
│   │   │   ├── MerchantTabs.jsx
│   │   │   ├── MerchantInventory.jsx
│   │   │   ├── MerchantTransactions.jsx
│   │   │   ├── MerchantFinance.jsx
│   │   │   └── MerchantExpenses.jsx
│   │   └── admin/            # Admin Portal
│   │       ├── AdminSidebar.jsx
│   │       ├── AdminDashboard.jsx
│   │       ├── AdminTransactions.jsx
│   │       ├── AdminInventory.jsx
│   │       ├── AdminStaff.jsx
│   │       ├── AdminBranches.jsx
│   │       ├── AdminReports.jsx
│   │       ├── AdminFinance.jsx
│   │       └── AdminSettings.jsx
│   ├── data/
│   │   └── mockData.js       # Demo data
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── MerchantPortal.jsx
│   │   └── AdminPortal.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## ✨ Features

### Landing Page
- Premium Navy + Gold luxury theme
- Animated rotating hero headlines
- Floating dashboard mockup with live data visualization
- Glassmorphism cards with hover effects
- Scroll-triggered fade-in animations
- Responsive design for all devices
- Bar & Hospitality Management module showcase
- Dual portal showcase (Merchant + Admin)
- Elegant pricing cards with "Most Popular" highlight
- Customer testimonials with star ratings

### Merchant Portal
- **Dashboard**: Live overview with stats, charts, active tabs, recent transactions
- **Sales & POS**: Product search, cart management, checkout with payment methods
- **Customer Tabs**: Create tabs, add products, checkout with auto change calculation
- **Inventory**: Product management, low stock alerts, barcode support
- **Transactions**: Searchable history with filters, print/reopen receipts
- **Finance**: Profit analysis, revenue charts, product-level breakdown
- **Expenses**: Record and track business expenses

### Admin Portal
- **Dashboard**: Real-time business overview across all branches
- **Transactions**: Filter by merchant, payment method, branch, date
- **Inventory**: Full CRUD, price updates, supplier management
- **Staff**: Create accounts, assign roles, reset passwords, activate/deactivate
- **Branches**: Manage multiple locations
- **Reports**: Sales, inventory, financial reports with export to PDF/Excel
- **Finance**: Comprehensive P&L, profit trends, expense tracking
- **Settings**: Business info, taxes, payments, security, backups

## 📝 License

MIT
