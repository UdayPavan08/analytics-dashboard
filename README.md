# 📊 Analytics Dashboard

A modern, responsive, feature-rich Analytics & Enterprise Admin Dashboard built with **React 19**, **Vite**, **Tailwind CSS v4**, **React Router v7**, and **Recharts**.

Inspired by enterprise analytics suites, this application features 10 interactive scene pages, real-time data visualization charts, customizable light and dark themes, CSV data export, and full-featured data grids.

---

## ✨ Features Overview

### 1. 📊 Main Dashboard (`/`)
- **KPI Summary Cards**: Real-time metrics for Total Customers, Sales Today, Monthly Sales, and Yearly Sales with percentage growth indicators.
- **Revenue Overview Chart**: Smooth interactive Area chart tracking monthly gross sales trends.
- **Category Share Chart**: Donut chart visualizing revenue distribution across product lines.
- **Live Recent Transactions Feed**: Real-time table display of customer orders.

### 2. 👥 Client-Facing Pages
- **Products Catalog (`/products`)**: Product cards grid with ratings, price, category badges, search, and collapsible performance accordions (stock supply, annual revenue, units sold).
- **Customers Directory (`/customers`)**: Filterable customer database table with contact details, location, occupation, role badges (`VIP Customer` / `User`), and total spend.
- **Transactions Grid (`/transactions`)**: Data table with live ID search, status filter tabs (`All`, `Completed`, `Pending`, `Refunded`), status badges, and pagination.
- **Geography Breakdown (`/geography`)**: International revenue distribution showing user density, ISO country codes, total sales, and progress bars per region.

### 3. 📈 Sales & Financial Analytics
- **Sales Overview (`/overview`)**: Time-series performance metrics with an interactive button toggling between **Revenue ($)**, **Units Sold**, and **Estimated Profit ($)**.
- **Daily Sales (`/daily`)**: Daily revenue & unit volume line chart featuring **7 Days** vs **14 Days** date range selectors.
- **Monthly Comparison (`/monthly`)**: Year-over-Year (YoY) comparative area chart comparing current fiscal year (2026) vs previous fiscal year (2025).
- **Category Breakdown (`/breakdown`)**: Category percentage share donut chart with gross total center badge and category metric summary cards.

### 4. ⚙️ Management & Operations
- **Admin Team (`/admin`)**: Staff directory table with assigned privileges (`Super Admin`, `Manager`, `Admin`, `Editor`) and active status indicators.
- **Affiliate Performance (`/performance`)**: Partner performance tracking grid monitoring total leads, conversions, conversion rates, and commission payouts.

### 5. ☀️ / 🌙 Theme & Utilities
- **Light & Dark Mode Switcher**: Seamless theme switcher in the top Navbar with state persistence (`localStorage`).
- **CSV Data Exporter**: One-click download button on every page to export reports and datasets to `.csv` files.
- **Fixed Sidebar Navigation**: Independent scroll container ensuring the navigation sidebar stays fixed while main content scrolls.

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **Data Visualizations**: [Recharts](https://recharts.org/)

---

## 📁 Project Structure

```text
analytics-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── CategoryChart.jsx          # Category Donut Chart
│   │   ├── KpiCard.jsx                # Metric Stat Card
│   │   ├── Navbar.jsx                 # Top Navbar with Theme Switcher & Profile
│   │   ├── RecentTransactionsTable.jsx# Dashboard Recent Orders Feed
│   │   ├── RevenueChart.jsx           # Revenue Area Chart
│   │   └── Sidebar.jsx                # Fixed Navigation Sidebar
│   ├── context/
│   │   └── ThemeContext.jsx           # Light & Dark Mode State Management
│   ├── data/
│   │   └── dashboarddata.js           # Central Datasets (KPIs, Products, Customers, Sales)
│   ├── scenes/
│   │   ├── admin/                     # Admin Team Page
│   │   ├── breakdown/                 # Sales Category Breakdown Page
│   │   ├── customers/                 # Customers Directory Page
│   │   ├── daily/                     # Daily Sales Analytics Page
│   │   ├── dashboard/                 # Main Dashboard Page
│   │   ├── geography/                 # Regional Distribution Page
│   │   ├── layout/                    # Layout Shell Wrapper
│   │   ├── monthly/                   # Monthly YoY Comparison Page
│   │   ├── overview/                  # Sales Overview Analytics Page
│   │   ├── performance/               # Affiliate Performance Page
│   │   ├── products/                  # Products Catalog Page
│   │   └── transactions/              # Transactions Data Grid Page
│   ├── utils/
│   │   └── exportCsv.js               # CSV File Generator Utility
│   ├── App.jsx                        # Application Router Configuration
│   ├── index.css                      # Tailwind Base Imports
│   └── main.jsx                       # Entry Point
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/UdayPavan08/analytics-dashboard.git
   cd analytics-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
