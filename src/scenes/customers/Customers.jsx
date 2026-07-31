import { useState } from 'react';
import { customersData } from '../../data/dashboarddata';
import { exportToCsv } from '../../utils/exportCsv';
import { useTheme } from '../../context/ThemeContext';

function Customers() {
  const { isDark } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = customersData.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.occupation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportCsv = () => {
    const headers = [
      { key: 'id', label: 'Customer ID' },
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'country', label: 'Country' },
      { key: 'occupation', label: 'Occupation' },
      { key: 'role', label: 'Role' },
      { key: 'totalSpent', label: 'Total Spent' },
    ];
    exportToCsv('customers_directory.csv', filtered, headers);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            CUSTOMERS
          </h1>
          <p className={`text-sm ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>
            Registered customer directory, contact details, and roles.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Customers (CSV)</span>
        </button>
      </div>

      {/* Search Input */}
      <div className={`p-4 rounded-xl border flex items-center justify-between transition-colors ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search name, email, or country..."
            className={`w-full text-sm rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-400/50 border transition-colors ${
              isDark
                ? 'bg-slate-800 text-slate-200 placeholder-slate-400 border-slate-700/60'
                : 'bg-slate-100 text-slate-800 placeholder-slate-400 border-slate-300'
            }`}
          />
          <svg className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Customers Data Table */}
      <div className={`rounded-xl border overflow-hidden transition-colors shadow-sm ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className={`text-xs uppercase font-semibold ${
              isDark ? 'bg-slate-800/60 text-slate-400' : 'bg-slate-50 text-slate-600'
            }`}>
              <tr>
                <th className="py-3.5 px-4">Customer Name</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Phone</th>
                <th className="py-3.5 px-4">Country</th>
                <th className="py-3.5 px-4">Occupation</th>
                <th className="py-3.5 px-4 text-center">Role</th>
                <th className="py-3.5 px-4 text-right">Lifetime Spend</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${
              isDark ? 'divide-slate-800 text-slate-300' : 'divide-slate-100 text-slate-700'
            }`}>
              {filtered.map((c) => (
                <tr key={c.id} className={`transition-colors ${isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'}`}>
                  <td className={`py-3.5 px-4 font-bold flex items-center gap-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold border ${
                      isDark ? 'bg-slate-800 text-rose-300 border-slate-700' : 'bg-slate-100 text-rose-600 border-slate-200'
                    }`}>
                      {c.name.charAt(0)}
                    </div>
                    <span>{c.name}</span>
                  </td>
                  <td className={`py-3.5 px-4 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{c.email}</td>
                  <td className={`py-3.5 px-4 text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{c.phone}</td>
                  <td className="py-3.5 px-4 text-xs">{c.country}</td>
                  <td className={`py-3.5 px-4 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{c.occupation}</td>
                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        c.role === 'VIP Customer'
                          ? isDark
                            ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                          : isDark
                            ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/30'
                            : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      }`}
                    >
                      {c.role}
                    </span>
                  </td>
                  <td className={`py-3.5 px-4 text-right font-bold text-xs ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                    {c.totalSpent}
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

export default Customers;
