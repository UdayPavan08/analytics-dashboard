import { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { dailySalesData } from '../../data/dashboarddata';
import { exportToCsv } from '../../utils/exportCsv';
import { useTheme } from '../../context/ThemeContext';

const CustomTooltip = ({ active, payload, label, isDark }) => {
  if (active && payload && payload.length) {
    return (
      <div className={`p-3 rounded-lg shadow-xl text-xs space-y-1 border ${
        isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        <p className={`font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
        <p className="text-rose-500 font-bold">
          Revenue: ${payload[0].value.toLocaleString()}
        </p>
        {payload[1] && (
          <p className="text-indigo-500 font-bold">
            Units: {payload[1].value} items
          </p>
        )}
      </div>
    );
  }
  return null;
};

function Daily() {
  const { isDark } = useTheme();
  const [dataLimit, setDataLimit] = useState(14);

  const displayedData = dailySalesData.slice(-dataLimit);

  const handleExportCsv = () => {
    const headers = [
      { key: 'date', label: 'Date' },
      { key: 'totalSales', label: 'Daily Sales ($)' },
      { key: 'totalUnits', label: 'Units Sold' },
    ];
    exportToCsv('daily_sales_analytics.csv', displayedData, headers);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            DAILY SALES
          </h1>
          <p className={`text-sm ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>
            Daily revenue fluctuation and order volume tracking.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Daily Sales (CSV)</span>
        </button>
      </div>

      {/* Main Chart Card */}
      <div className={`p-6 rounded-xl border flex flex-col justify-between h-[440px] transition-colors shadow-sm ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Daily Revenue & Volume Trend</h2>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Day-by-day sales metric performance</p>
          </div>

          <div className={`flex items-center p-1 rounded-lg self-start sm:self-auto text-xs font-semibold ${
            isDark ? 'bg-slate-800' : 'bg-slate-100'
          }`}>
            <button
              onClick={() => setDataLimit(7)}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                dataLimit === 7
                  ? 'bg-rose-500 text-white'
                  : isDark
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Last 7 Days
            </button>
            <button
              onClick={() => setDataLimit(14)}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                dataLimit === 14
                  ? 'bg-rose-500 text-white'
                  : isDark
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Last 14 Days
            </button>
          </div>
        </div>

        <div className="w-full h-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={displayedData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} opacity={0.7} vertical={false} />
              <XAxis dataKey="date" stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis
                stroke={isDark ? '#94a3b8' : '#64748b'}
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `$${val}`}
              />
              <Tooltip content={<CustomTooltip isDark={isDark} />} />
              <Line type="monotone" dataKey="totalSales" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4, fill: '#f43f5e' }} />
              <Line type="monotone" dataKey="totalUnits" stroke="#6366f1" strokeWidth={2} dot={{ r: 3, fill: '#6366f1' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Daily;
