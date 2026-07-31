import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useTheme } from '../context/ThemeContext';

const COLORS = ['#f43f5e', '#818cf8', '#38bdf8', '#fbbf24'];

const CustomTooltip = ({ active, payload, isDark }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className={`p-3 rounded-lg shadow-xl text-xs border ${
        isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        <p className="font-semibold capitalize">{data.name}</p>
        <p className="font-bold text-sm mt-0.5">
          ${data.value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

function CategoryChart({ data }) {
  const { isDark } = useTheme();
  const totalValue = data.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className={`rounded-xl p-6 border flex flex-col justify-between h-[360px] transition-colors shadow-sm ${
      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
    }`}>
      <div>
        <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Sales by Category</h2>
        <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Distribution across product lines</p>
      </div>

      <div className="w-full h-44 relative my-2">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  stroke={isDark ? '#0f172a' : '#ffffff'}
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip isDark={isDark} />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Centered Total */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className={`text-[10px] uppercase tracking-wider font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Total</span>
          <span className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>${(totalValue / 1000).toFixed(1)}k</span>
        </div>
      </div>

      {/* Legend list */}
      <div className={`grid grid-cols-2 gap-2 text-xs pt-2 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
        {data.map((item, index) => {
          const percent = ((item.value / totalValue) * 100).toFixed(0);
          return (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></span>
                <span className={`capitalize truncate ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{item.name}</span>
              </div>
              <span className={`font-medium ml-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{percent}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryChart;
