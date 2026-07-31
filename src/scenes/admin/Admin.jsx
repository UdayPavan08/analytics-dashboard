import { adminUsersData } from '../../data/dashboarddata';
import { exportToCsv } from '../../utils/exportCsv';
import { useTheme } from '../../context/ThemeContext';

function Admin() {
  const { isDark } = useTheme();

  const handleExportCsv = () => {
    const headers = [
      { key: 'id', label: 'Admin ID' },
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'role', label: 'Role' },
      { key: 'status', label: 'Status' },
    ];
    exportToCsv('admin_team.csv', adminUsersData, headers);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            ADMIN TEAM
          </h1>
          <p className={`text-sm ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>
            Manage system administrators, staff roles, and system privileges.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Admin Team (CSV)</span>
        </button>
      </div>

      {/* Admin Table */}
      <div className={`rounded-xl border overflow-hidden transition-colors shadow-sm ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className={`text-xs uppercase font-semibold ${
              isDark ? 'bg-slate-800/60 text-slate-400' : 'bg-slate-50 text-slate-600'
            }`}>
              <tr>
                <th className="py-3.5 px-4">Admin Name</th>
                <th className="py-3.5 px-4">Email Address</th>
                <th className="py-3.5 px-4">Phone</th>
                <th className="py-3.5 px-4 text-center">Assigned Role</th>
                <th className="py-3.5 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${
              isDark ? 'divide-slate-800 text-slate-300' : 'divide-slate-100 text-slate-700'
            }`}>
              {adminUsersData.map((adm) => (
                <tr key={adm.id} className={`transition-colors ${isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'}`}>
                  <td className={`py-3.5 px-4 font-bold flex items-center gap-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-rose-500 to-indigo-500 text-white flex items-center justify-center text-xs font-extrabold shadow-md">
                      {adm.name.charAt(0)}
                    </div>
                    <span>{adm.name}</span>
                  </td>
                  <td className={`py-3.5 px-4 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{adm.email}</td>
                  <td className={`py-3.5 px-4 text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{adm.phone}</td>
                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        adm.role === 'Super Admin'
                          ? isDark
                            ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                          : adm.role === 'Manager'
                          ? isDark
                            ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                          : isDark
                            ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/30'
                            : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      }`}
                    >
                      {adm.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        adm.status === 'Active'
                          ? isDark
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : isDark
                            ? 'bg-slate-800 text-slate-400 border border-slate-700'
                            : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}
                    >
                      {adm.status}
                    </span>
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

export default Admin;
