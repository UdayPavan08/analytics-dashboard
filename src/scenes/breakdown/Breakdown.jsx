import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { categoryData } from '../../data/dashboarddata';
import { useTheme } from '../../context/ThemeContext';

const COLORS = ['#f43f5e', '#818cf8', '#38bdf8', '#fbbf24'];

const categoryDetails = [
  { name: 'shoes', count: '1,420 orders', avgPrice: '$45.88', growth: '+12%' },
  { name: 'clothing', count: '4,890 orders', avgPrice: '$38.20', growth: '+28%' },
  { name: 'accessories', count: '3,110 orders', avgPrice: '$24.50', growth: '+15%' },
  { name: 'misc', count: '2,950 orders', avgPrice: '$19.99', growth: '+8%' },
];

const CustomTooltip = ({ active, payload, isDark }) => {
  if (active && payload && payload.length) {
    const item = payload[0];
    return (
      <div className={`p-3 rounded-lg shadow-xl text-xs border ${
        isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        <p className="font-bold capitalize">{item.name}</p>
        <p className="text-rose-500 font-extrabold text-sm mt-0.5">${item.value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

function Breakdown() {
  const { isDark } = useTheme();
  const totalCategorySales = categoryData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
          SALES BREAKDOWN
        </h1>
        <p className={`text-sm ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>
          Revenue contribution per product category.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Large Donut Visualization */}
        <div className={`lg:col-span-2 p-6 rounded-xl border flex flex-col justify-between h-[420px] transition-colors shadow-sm ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div>
            <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Category Share</h2>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Percentage distribution of total annual sales</p>
          </div>

          <div className="w-full h-64 relative my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      stroke={isDark ? '#0f172a' : '#ffffff'}
                      strokeWidth={3}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip isDark={isDark} />} />
                <Legend
                  formatter={(value) => <span className={`text-xs capitalize ml-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
              <span className={`text-[10px] uppercase font-semibold tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Gross Total</span>
              <span className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>${(totalCategorySales / 1000).toFixed(1)}k</span>
            </div>
          </div>
        </div>

        {/* Category Details Cards */}
        <div className="lg:col-span-1 space-y-4">
          {categoryData.map((cat, idx) => {
            const percent = ((cat.value / totalCategorySales) * 100).toFixed(1);
            const detail = categoryDetails.find((d) => d.name === cat.name) || {};
            return (
              <div
                key={cat.name}
                className={`p-4 rounded-xl border flex items-center justify-between transition-colors shadow-sm ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-10 rounded-full"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  ></div>
                  <div>
                    <h3 className={`text-sm font-bold capitalize ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>{cat.name}</h3>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{detail.count} • Avg {detail.avgPrice}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>${cat.value.toLocaleString()}</p>
                  <p className={`text-xs font-semibold ${isDark ? 'text-rose-300' : 'text-rose-600'}`}>{percent}% share</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Breakdown;
