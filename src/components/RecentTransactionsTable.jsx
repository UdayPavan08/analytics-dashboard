import { useTheme } from '../context/ThemeContext';

function RecentTransactionsTable({ transactions }) {
  const { isDark } = useTheme();

  return (
    <div className={`rounded-xl p-6 border flex flex-col justify-between transition-colors shadow-sm ${
      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
    }`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Recent Transactions</h2>
          <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Latest customer orders</p>
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${
          isDark
            ? 'text-rose-300 bg-rose-500/10 border-rose-500/20'
            : 'text-rose-700 bg-rose-50 border-rose-200'
        }`}>
          Live Feed
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className={`border-b font-semibold uppercase tracking-wider ${
              isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
            }`}>
              <th className="pb-3 px-2">Transaction ID</th>
              <th className="pb-3 px-2">User ID</th>
              <th className="pb-3 px-2">Date</th>
              <th className="pb-3 px-2 text-center">Items</th>
              <th className="pb-3 px-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${
            isDark ? 'divide-slate-800/60 text-slate-300' : 'divide-slate-100 text-slate-700'
          }`}>
            {transactions.map((tx) => (
              <tr key={tx.id} className={`transition-colors ${isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}`}>
                <td className={`py-3 px-2 font-mono truncate max-w-[120px] ${
                  isDark ? 'text-rose-300/90' : 'text-rose-600 font-semibold'
                }`}>
                  {tx.id}
                </td>
                <td className={`py-3 px-2 font-mono truncate max-w-[120px] ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  {tx.userId}
                </td>
                <td className={`py-3 px-2 whitespace-nowrap ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {new Date(tx.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </td>
                <td className="py-3 px-2 text-center font-medium">
                  <span className={`px-2 py-0.5 rounded ${
                    isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {tx.products}
                  </span>
                </td>
                <td className={`py-3 px-2 text-right font-bold ${
                  isDark ? 'text-emerald-400' : 'text-emerald-600'
                }`}>
                  ${tx.cost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentTransactionsTable;
