import { useTheme } from '../context/ThemeContext';

function KpiCard({ title, value, change, icon }) {
  const { isDark } = useTheme();

  return (
    <div className={`rounded-xl p-5 flex flex-col gap-3 border transition-colors shadow-sm ${
      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
    }`}>
      <div className="flex items-center justify-between">
        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{title}</p>
        {icon && <span className={isDark ? 'text-rose-300' : 'text-rose-600'}>{icon}</span>}
      </div>
      <p className={`text-3xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>{value}</p>
      <div className="flex items-center gap-2 text-sm">
        <span className="text-emerald-500 font-bold">+{change}%</span>
        <span className={isDark ? 'text-slate-500' : 'text-slate-400'}>Since last month</span>
      </div>
    </div>
  );
}

export default KpiCard;