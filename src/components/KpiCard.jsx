function KpiCard({ title, value, change, icon }) {
  return (
    <div className="bg-slate-900 rounded-xl p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-slate-400 text-sm">{title}</p>
        {icon && <span className="text-rose-300">{icon}</span>}
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <div className="flex items-center gap-2 text-sm">
        <span className="text-emerald-400">+{change}%</span>
        <span className="text-slate-500">Since last month</span>
      </div>
    </div>
  );
}

export default KpiCard;