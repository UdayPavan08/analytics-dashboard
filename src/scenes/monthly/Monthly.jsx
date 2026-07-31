import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { monthlyRevenueData } from '../../data/dashboarddata';
import { exportToCsv } from '../../utils/exportCsv';
import { useTheme } from '../../context/ThemeContext';

const monthlyComparisonData = monthlyRevenueData.map((item) => ({
  ...item,
  previousYear: Math.round(item.total * (0.75 + (item.month.length % 3) * 0.08)),
}));

const CustomTooltip = ({ active, payload, label, isDark }) => {
  if (active && payload && payload.length) {
    return (
      <div className={`p-3 rounded-lg shadow-xl text-xs space-y-1 border ${
        isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        <p className={`font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
        <p className="text-rose-500 font-bold">Current Year: ${payload[0].value.toLocaleString()}</p>
        {payload[1] && (
          <p className="text-indigo-500 font-bold">Previous Year: ${payload[1].value.toLocaleString()}</p>
        )}
      </div>
    );
  }
  return null;
};

function Monthly() {
  const { isDark } = useTheme();

  const handleExportCsv = () => {
    const headers = [
      { key: 'month', label: 'Month' },
      { key: 'total', label: 'Current Year Sales ($)' },
      { key: 'previousYear', label: 'Previous Year Sales ($)' },
    ];
    exportToCsv('monthly_comparison_report.csv', monthlyComparisonData, headers);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            MONTHLY SALES
          </h1>
          <p className={`text-sm ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>
            Comparative monthly revenue breakdown (Year over Year).
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Monthly Comparison (CSV)</span>
        </button>
      </div>

      {/* Main Chart Container */}
      <div className={`p-6 rounded-xl border flex flex-col justify-between h-[440px] transition-colors shadow-sm ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Year-Over-Year Monthly Performance</h2>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Comparing current fiscal year vs previous fiscal year</p>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
              <span className={isDark ? 'text-slate-200' : 'text-slate-800'}>2026</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block"></span>
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>2025</span>
            </div>
          </div>
        </div>

        <div className="w-full h-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyComparisonData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} opacity={0.7} vertical={false} />
              <XAxis dataKey="month" stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis
                stroke={isDark ? '#94a3b8' : '#64748b'}
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `$${val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}`}
              />
              <Tooltip content={<CustomTooltip isDark={isDark} />} />
              <Area type="monotone" dataKey="total" stroke="#f43f5e" strokeWidth={3} fill="url(#colorCurrent)" />
              <Area type="monotone" dataKey="previousYear" stroke="#6366f1" strokeWidth={2} strokeDasharray="4 4" fill="url(#colorPrev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Monthly;
