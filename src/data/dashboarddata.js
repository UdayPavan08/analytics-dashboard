// KPI summary numbers
export const kpiData = {
  totalCustomers: 5251,
  salesToday: 7916,
  monthlySales: 59525,
  yearlySales: 65152,
  changes: {
    totalCustomers: 14,
    salesToday: 21,
    monthlySales: 5,
    yearlySales: 43,
  },
};

// Monthly revenue trend for the line chart
export const monthlyRevenueData = [
  { month: 'Jan', total: 5000 },
  { month: 'Feb', total: 8000 },
  { month: 'Mar', total: 9500 },
  { month: 'Apr', total: 32000 },
  { month: 'May', total: 62000 },
  { month: 'Jun', total: 61000 },
  { month: 'Jul', total: 139612 },
  { month: 'Aug', total: 203000 },
  { month: 'Sep', total: 205000 },
  { month: 'Oct', total: 207000 },
  { month: 'Nov', total: 245000 },
  { month: 'Dec', total: 250000 },
];

// Category breakdown for the donut chart
export const categoryData = [
  { name: 'shoes', value: 6515 },
  { name: 'clothing', value: 22803 },
  { name: 'accessories', value: 16288 },
  { name: 'misc', value: 19545 },
];

// Recent transactions for the small table on Dashboard
export const recentTransactions = [
  { id: '63701d74f03239bef0000155', userId: '63701cc1f03239d40b00003e', createdAt: '2023-11-28T08:16:48.153Z', products: 3, cost: 1720.85 },
  { id: '63701d74f03239bef0000153', userId: '63701cc1f032394c49000125', createdAt: '2023-11-28T08:16:48.152Z', products: 5, cost: 968.95 },
  { id: '63701d74f03239bef0000151', userId: '63701cc1f03239f09e000186', createdAt: '2023-11-28T08:16:48.152Z', products: 3, cost: 3880.97 },
  { id: '63701d74f03239bef000014f', userId: '63701cc1f032396b8e00000e', createdAt: '2023-11-28T08:16:48.152Z', products: 2, cost: 1702.69 },
  { id: '63701d74f03239bef0000154', userId: '63701cc1f03239d40b000043', createdAt: '2023-11-28T08:16:48.152Z', products: 4, cost: 3889.06 },
];

// Products List with accordion stats
export const productsData = [
  {
    id: 'prod-01',
    name: 'Air Max Pro Runner',
    category: 'shoes',
    price: 149.99,
    rating: 4.8,
    description: 'High-performance cushioned running shoes engineered for endurance and comfort.',
    supply: 350,
    yearlySalesTotal: 185400,
    yearlyTotalUnitsSold: 1236,
  },
  {
    id: 'prod-02',
    name: 'Tech Fleece Hoodie',
    category: 'clothing',
    price: 89.99,
    rating: 4.6,
    description: 'Lightweight double-sided fleece jacket with futuristic thermal retention.',
    supply: 520,
    yearlySalesTotal: 245000,
    yearlyTotalUnitsSold: 2722,
  },
  {
    id: 'prod-03',
    name: 'Smart Fitness Band V2',
    category: 'accessories',
    price: 59.99,
    rating: 4.4,
    description: 'Heart rate tracker, sleep quality monitor, and oxygen saturation meter.',
    supply: 800,
    yearlySalesTotal: 198000,
    yearlyTotalUnitsSold: 3300,
  },
  {
    id: 'prod-04',
    name: 'Ergonomic Memory Pillow',
    category: 'misc',
    price: 39.99,
    rating: 4.7,
    description: 'Cervical contour pillow with cooling gel layer for optimal spine alignment.',
    supply: 410,
    yearlySalesTotal: 112000,
    yearlyTotalUnitsSold: 2800,
  },
  {
    id: 'prod-05',
    name: 'Leather Executive Bag',
    category: 'accessories',
    price: 199.99,
    rating: 4.9,
    description: 'Handcrafted full-grain leather laptop messenger bag with brass fittings.',
    supply: 180,
    yearlySalesTotal: 145000,
    yearlyTotalUnitsSold: 725,
  },
  {
    id: 'prod-06',
    name: 'Breathable Training Shorts',
    category: 'clothing',
    price: 34.99,
    rating: 4.3,
    description: 'Quick-dry moisture-wicking athletic shorts with zipper key pocket.',
    supply: 950,
    yearlySalesTotal: 156000,
    yearlyTotalUnitsSold: 4458,
  },
];

// Customers List
export const customersData = [
  { id: 'c-101', name: 'Alexander Wright', email: 'alex.wright@example.com', phone: '+1 (555) 234-5678', country: 'United States', role: 'User', occupation: 'Software Engineer', totalSpent: '$4,520' },
  { id: 'c-102', name: 'Sophia Chen', email: 'sophia.chen@example.com', phone: '+1 (555) 876-5432', country: 'Canada', role: 'User', occupation: 'UX Designer', totalSpent: '$3,890' },
  { id: 'c-103', name: 'Marcus Vance', email: 'marcus.vance@example.com', phone: '+44 20 7946 0912', country: 'United Kingdom', role: 'VIP Customer', occupation: 'Financial Analyst', totalSpent: '$12,450' },
  { id: 'c-104', name: 'Emma Watson', email: 'emma.watson@example.com', phone: '+61 2 9384 1029', country: 'Australia', role: 'User', occupation: 'Marketing Specialist', totalSpent: '$2,780' },
  { id: 'c-105', name: 'Liam Schmidt', email: 'liam.schmidt@example.com', phone: '+49 30 1234 5678', country: 'Germany', role: 'VIP Customer', occupation: 'Product Manager', totalSpent: '$9,840' },
  { id: 'c-106', name: 'Isabella Rossi', email: 'isabella.rossi@example.com', phone: '+39 06 6987 6543', country: 'Italy', role: 'User', occupation: 'Architect', totalSpent: '$1,950' },
  { id: 'c-107', name: 'Hiroshi Tanaka', email: 'hiroshi.tanaka@example.com', phone: '+81 3 5555 0143', country: 'Japan', role: 'VIP Customer', occupation: 'Data Scientist', totalSpent: '$15,200' },
];

// Geography Country Breakdown
export const geographyData = [
  { country: 'United States', code: 'USA', customers: 2450, sales: '$285,000', percent: 42 },
  { country: 'United Kingdom', code: 'GBR', customers: 890, sales: '$112,000', percent: 18 },
  { country: 'Germany', code: 'DEU', customers: 640, sales: '$84,000', percent: 14 },
  { country: 'Canada', code: 'CAN', customers: 510, sales: '$68,000', percent: 11 },
  { country: 'Japan', code: 'JPN', customers: 430, sales: '$58,000', percent: 9 },
  { country: 'Australia', code: 'AUS', customers: 330, sales: '$42,000', percent: 6 },
];

// Daily Sales Data (Last 14 days)
export const dailySalesData = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (13 - i));
  const dateStr = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const totalSales = Math.floor(3500 + Math.random() * 4500);
  const totalUnits = Math.floor(totalSales / 45);
  return { date: dateStr, totalSales, totalUnits };
});

// Admin Users
export const adminUsersData = [
  { id: 'adm-01', name: 'Appala Pavan', email: 'admin.pavan@dashboard.com', phone: '+1 (555) 000-1111', role: 'Super Admin', status: 'Active' },
  { id: 'adm-02', name: 'Elena Rostova', email: 'elena.r@dashboard.com', phone: '+1 (555) 000-2222', role: 'Manager', status: 'Active' },
  { id: 'adm-03', name: 'David Miller', email: 'david.m@dashboard.com', phone: '+1 (555) 000-3333', role: 'Admin', status: 'Active' },
  { id: 'adm-04', name: 'Sarah Jenkins', email: 'sarah.j@dashboard.com', phone: '+1 (555) 000-4444', role: 'Editor', status: 'Inactive' },
];

// User Performance / Affiliate Data
export const performanceData = [
  { id: 'perf-01', affiliateName: 'TechReviews Hub', totalLeads: 1420, conversions: 380, conversionRate: '26.7%', commissionEarned: '$14,250' },
  { id: 'perf-02', affiliateName: 'FitnessStyle Blog', totalLeads: 980, conversions: 240, conversionRate: '24.5%', commissionEarned: '$9,600' },
  { id: 'perf-03', affiliateName: 'StyleX Influencers', totalLeads: 2150, conversions: 510, conversionRate: '23.7%', commissionEarned: '$21,400' },
  { id: 'perf-04', affiliateName: 'GadgetZone Global', totalLeads: 850, conversions: 195, conversionRate: '22.9%', commissionEarned: '$7,800' },
];