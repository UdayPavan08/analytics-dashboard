import { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { monthlyRevenueData } from '../../data/dashboarddata';
import { exportToCsv } from '../../utils/exportCsv';
import { useTheme } from '../../context/ThemeContext';

// Map extended monthly metrics
const overviewData = monthlyRevenueData.map((item) => ({
  ...item,
  units: Math.round(item.total / 120),
  profit: Math.round(item.total * 0.42),
}));

const CustomTooltip = ({ active, payload, label, metric, isDark }) => {
  if (active && payload && payload.length) {
    const val = payload[0].value;
    return (
      <div className={`p-3 rounded-lg shadow-xl text-xs border ${
        isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        <p className={`font-semibold mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
        <p className="text-rose-500 font-bold text-sm">
          {metric === 'total' || metric === 'profit' ? `$${val.toLocaleString()}` : `${val.toLocaleString()} units`}
        </p>
      </div>
    );
  }
  return null;
};

function Overview() {
  const { isDark } = useTheme();
  const [viewMetric, setViewMetric] = useState('total'); // 'total', 'units', 'profit'

  const totalRevenue = overviewData.reduce((acc, curr) => acc + curr.total, 0);
  const totalUnits = overviewData.reduce((acc, curr) => acc + curr.units, 0);
  const totalProfit = overviewData.reduce((acc, curr) => acc + curr.profit, 0);

  const handleExportCsv = () => {
    const headers = [
      { key: 'month', label: 'Month' },
      { key: 'total', label: 'Gross Sales ($)' },
      { key: 'units', label: 'Units Sold' },
      { key: 'profit', label: 'Estimated Net Profit ($)' },
    ];
    exportToCsv('monthly_sales_overview.csv', overviewData, headers);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            SALES OVERVIEW
          </h1>
          <p className={`text-sm ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>
            Annual sales performance metrics and unit volume analysis.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Overview Report (CSV)</span>
        </button>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          onClick={() => setViewMetric('total')}
          className={`cursor-pointer p-5 rounded-xl border transition-all shadow-sm ${
            viewMetric === 'total'
              ? 'border-rose-500 ring-1 ring-rose-500/50 shadow-md shadow-rose-500/10'
              : isDark
              ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Total Gross Sales</p>
          <p className={`text-2xl font-extrabold mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>${totalRevenue.toLocaleString()}</p>
          <span className="text-[10px] text-emerald-500 font-bold mt-2 inline-block">+18.5% YoY</span>
        </div>

        <div
          onClick={() => setViewMetric('units')}
          className={`cursor-pointer p-5 rounded-xl border transition-all shadow-sm ${
            viewMetric === 'units'
              ? 'border-rose-500 ring-1 ring-rose-500/50 shadow-md shadow-rose-500/10'
              : isDark
              ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Total Units Sold</p>
          <p className={`text-2xl font-extrabold mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{totalUnits.toLocaleString()}</p>
          <span className="text-[10px] text-emerald-500 font-bold mt-2 inline-block">+12.3% YoY</span>
        </div>

        <div
          onClick={() => setViewMetric('profit')}
          className={`cursor-pointer p-5 rounded-xl border transition-all shadow-sm ${
            viewMetric === 'profit'
              ? 'border-rose-500 ring-1 ring-rose-500/50 shadow-md shadow-rose-500/10'
              : isDark
              ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Net Estimated Profit</p>
          <p className={`text-2xl font-extrabold mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>${totalProfit.toLocaleString()}</p>
          <span className="text-[10px] text-emerald-500 font-bold mt-2 inline-block">+24.1% YoY</span>
        </div>
      </div>

      {/* Main Chart Container */}
      <div className={`p-6 rounded-xl border flex flex-col justify-between h-[420px] transition-colors shadow-sm ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Performance Breakdown</h2>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Monthly progression by selected key metric</p>
          </div>

          <div className={`flex items-center p-1 rounded-lg self-start sm:self-auto text-xs font-semibold ${
            isDark ? 'bg-slate-800' : 'bg-slate-100'
          }`}>
            <button
              onClick={() => setViewMetric('total')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                viewMetric === 'total'
                  ? 'bg-rose-500 text-white'
                  : isDark
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Revenue
            </button>
            <button
              onClick={() => setViewMetric('units')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                viewMetric === 'units'
                  ? 'bg-rose-500 text-white'
                  : isDark
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Units
            </button>
            <button
              onClick={() => setViewMetric('profit')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                viewMetric === 'profit'
                  ? 'bg-rose-500 text-white'
                  : isDark
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Profit
            </button>
          </div>
        </div>

        <div className="w-full h-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={overviewData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} opacity={0.7} vertical={false} />
              <XAxis dataKey="month" stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis
                stroke={isDark ? '#94a3b8' : '#64748b'}
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) =>
                  viewMetric === 'units'
                    ? val
                    : `$${val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}`
                }
              />
              <Tooltip content={<CustomTooltip metric={viewMetric} isDark={isDark} />} />
              <Bar dataKey={viewMetric} fill="#f43f5e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Overview;
