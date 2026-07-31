import { performanceData } from '../../data/dashboarddata';
import { exportToCsv } from '../../utils/exportCsv';
import { useTheme } from '../../context/ThemeContext';

function Performance() {
  const { isDark } = useTheme();

  const handleExportCsv = () => {
    const headers = [
      { key: 'id', label: 'Affiliate ID' },
      { key: 'affiliateName', label: 'Affiliate Name' },
      { key: 'totalLeads', label: 'Total Leads' },
      { key: 'conversions', label: 'Conversions' },
      { key: 'conversionRate', label: 'Conversion Rate' },
      { key: 'commissionEarned', label: 'Commission Earned' },
    ];
    exportToCsv('affiliate_performance.csv', performanceData, headers);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            PERFORMANCE
          </h1>
          <p className={`text-sm ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>
            Track affiliate partners, lead conversions, and payouts.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Performance (CSV)</span>
        </button>
      </div>

      {/* Performance Grid */}
      <div className={`rounded-xl border overflow-hidden transition-colors shadow-sm ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className={`text-xs uppercase font-semibold ${
              isDark ? 'bg-slate-800/60 text-slate-400' : 'bg-slate-50 text-slate-600'
            }`}>
              <tr>
                <th className="py-3.5 px-4">Affiliate Partner</th>
                <th className="py-3.5 px-4 text-center">Total Leads</th>
                <th className="py-3.5 px-4 text-center">Conversions</th>
                <th className="py-3.5 px-4 text-center">Conversion Rate</th>
                <th className="py-3.5 px-4 text-right">Commission Earned</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${
              isDark ? 'divide-slate-800 text-slate-300' : 'divide-slate-100 text-slate-700'
            }`}>
              {performanceData.map((perf) => (
                <tr key={perf.id} className={`transition-colors ${isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'}`}>
                  <td className={`py-3.5 px-4 font-bold flex items-center gap-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold border ${
                      isDark ? 'bg-slate-800 text-indigo-300 border-slate-700' : 'bg-slate-100 text-indigo-600 border-slate-200'
                    }`}>
                      ⚡
                    </div>
                    <span>{perf.affiliateName}</span>
                  </td>
                  <td className={`py-3.5 px-4 text-center text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {perf.totalLeads.toLocaleString()}
                  </td>
                  <td className={`py-3.5 px-4 text-center text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {perf.conversions.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      isDark
                        ? 'bg-rose-500/10 text-rose-300 border-rose-500/20'
                        : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}>
                      {perf.conversionRate}
                    </span>
                  </td>
                  <td className={`py-3.5 px-4 text-right font-extrabold text-sm ${
                    isDark ? 'text-emerald-400' : 'text-emerald-600'
                  }`}>
                    {perf.commissionEarned}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Performance;
