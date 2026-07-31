import { geographyData } from '../../data/dashboarddata';
import { exportToCsv } from '../../utils/exportCsv';
import { useTheme } from '../../context/ThemeContext';

function Geography() {
  const { isDark } = useTheme();

  const handleExportCsv = () => {
    const headers = [
      { key: 'country', label: 'Country' },
      { key: 'code', label: 'ISO Code' },
      { key: 'customers', label: 'Customers' },
      { key: 'sales', label: 'Gross Sales' },
      { key: 'percent', label: 'Share (%)' },
    ];
    exportToCsv('geography_distribution.csv', geographyData, headers);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            GEOGRAPHY
          </h1>
          <p className={`text-sm ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>
            Geographical distribution of active customers and revenue by country.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Geography (CSV)</span>
        </button>
      </div>

      {/* Main Country Distribution Grid */}
      <div className={`p-6 rounded-xl border space-y-6 transition-colors shadow-sm ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
          Global Revenue Contribution
        </h2>

        <div className="space-y-5">
          {geographyData.map((item) => (
            <div key={item.code} className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                <div className="flex items-center gap-2">
                  <span className={`font-mono px-2 py-0.5 rounded text-xs border ${
                    isDark ? 'bg-slate-800 text-rose-300 border-slate-700' : 'bg-slate-100 text-rose-600 border-slate-200'
                  }`}>
                    {item.code}
                  </span>
                  <span className={isDark ? 'text-slate-200' : 'text-slate-800'}>{item.country}</span>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>{item.customers.toLocaleString()} users</span>
                  <span className={`font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>{item.sales}</span>
                  <span className={`font-extrabold w-10 text-right ${isDark ? 'text-rose-300' : 'text-rose-600'}`}>{item.percent}%</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className={`w-full rounded-full h-3 overflow-hidden p-0.5 border ${
                isDark ? 'bg-slate-800 border-slate-700/50' : 'bg-slate-100 border-slate-200'
              }`}>
                <div
                  className="bg-gradient-to-r from-rose-500 to-indigo-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${item.percent}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Geography;
