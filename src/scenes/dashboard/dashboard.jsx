import KpiCard from '../../components/KpiCard';
import { kpiData } from '../../data/dashboardData';

function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-1">DASHBOARD</h1>
      <p className="text-rose-300 mb-6">Welcome to your dashboard</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Total Customers"
          value={kpiData.totalCustomers.toLocaleString()}
          change={kpiData.changes.totalCustomers}
        />
        <KpiCard
          title="Sales Today"
          value={kpiData.salesToday.toLocaleString()}
          change={kpiData.changes.salesToday}
        />
        <KpiCard
          title="Monthly Sales"
          value={kpiData.monthlySales.toLocaleString()}
          change={kpiData.changes.monthlySales}
        />
        <KpiCard
          title="Yearly Sales"
          value={kpiData.yearlySales.toLocaleString()}
          change={kpiData.changes.yearlySales}
        />
      </div>
    </div>
  );
}

export default Dashboard;