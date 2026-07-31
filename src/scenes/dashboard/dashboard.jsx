import KpiCard from '../../components/KpiCard';
import RevenueChart from '../../components/RevenueChart';
import CategoryChart from '../../components/CategoryChart';
import RecentTransactionsTable from '../../components/RecentTransactionsTable';
import { kpiData, monthlyRevenueData, categoryData, recentTransactions } from '../../data/dashboarddata';
import { exportToCsv } from '../../utils/exportCsv';
import { useTheme } from '../../context/ThemeContext';

function Dashboard() {
  const { isDark } = useTheme();

  const handleDownloadMonthlyReport = () => {
    const headers = [
      { key: 'month', label: 'Month' },
      { key: 'total', label: 'Gross Revenue ($)' },
      { key: 'units', label: 'Estimated Units' },
      { key: 'profit', label: 'Net Profit ($)' },
    ];

    const reportData = monthlyRevenueData.map((item) => ({
      month: item.month,
      total: item.total,
      units: Math.round(item.total / 120),
      profit: Math.round(item.total * 0.42),
    }));

    exportToCsv('monthly_sales_report_2026.csv', reportData, headers);
  };

  return (
    <div className="space-y-6">
      {/* Header Section with Download Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            DASHBOARD
          </h1>
          <p className={`text-sm ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>
            Welcome back! Here is your business performance overview.
          </p>
        </div>

        <button
          onClick={handleDownloadMonthlyReport}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Download Monthly Report (CSV)</span>
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Total Customers"
          value={kpiData.totalCustomers.toLocaleString()}
          change={kpiData.changes.totalCustomers}
        />
        <KpiCard
          title="Sales Today"
          value={`$${kpiData.salesToday.toLocaleString()}`}
          change={kpiData.changes.salesToday}
        />
        <KpiCard
          title="Monthly Sales"
          value={`$${kpiData.monthlySales.toLocaleString()}`}
          change={kpiData.changes.monthlySales}
        />
        <KpiCard
          title="Yearly Sales"
          value={`$${kpiData.yearlySales.toLocaleString()}`}
          change={kpiData.changes.yearlySales}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart data={monthlyRevenueData} />
        </div>
        <div className="lg:col-span-1">
          <CategoryChart data={categoryData} />
        </div>
      </div>

      {/* Recent Transactions Section */}
      <div>
        <RecentTransactionsTable transactions={recentTransactions} />
      </div>
    </div>
  );
}

export default Dashboard;