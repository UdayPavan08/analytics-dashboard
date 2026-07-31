import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { section: null, items: [{ label: 'Dashboard', path: '/' }] },
  {
    section: 'Client Facing',
    items: [
      { label: 'Products', path: '/products' },
      { label: 'Customers', path: '/customers' },
      { label: 'Transactions', path: '/transactions' },
      { label: 'Geography', path: '/geography' },
    ],
  },
  {
    section: 'Sales',
    items: [
      { label: 'Overview', path: '/overview' },
      { label: 'Daily', path: '/daily' },
      { label: 'Monthly', path: '/monthly' },
      { label: 'Breakdown', path: '/breakdown' },
    ],
  },
  {
    section: 'Management',
    items: [
      { label: 'Admin', path: '/admin' },
      { label: 'Performance', path: '/performance' },
    ],
  },
];

function Sidebar() {
  const { isDark } = useTheme();

  return (
    <aside className={`w-64 h-screen sticky top-0 border-r flex flex-col shrink-0 transition-colors ${
      isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
    }`}>
      {/* Brand Header */}
      <div className={`px-6 py-6 border-b flex items-center gap-3 ${isDark ? 'border-slate-800/60' : 'border-slate-200'}`}>
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 to-indigo-500 flex items-center justify-center font-bold text-white shadow-lg shadow-rose-500/20">
          MD
        </div>
        <div>
          <h1 className={`text-base font-extrabold tracking-wide ${isDark ? 'text-white' : 'text-slate-900'}`}>MyDashboard</h1>
          <p className={`text-[10px] ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>Analytics Suite</p>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-4 overflow-y-auto">
        {navItems.map((group, i) => (
          <div key={i}>
            {group.section && (
              <p className={`text-[10px] uppercase font-bold tracking-wider px-3 mb-2 ${
                isDark ? 'text-rose-300/80' : 'text-rose-600'
              }`}>
                {group.section}
              </p>
            )}
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? isDark
                          ? 'bg-rose-500/20 text-rose-200 border border-rose-500/30 font-semibold shadow-sm'
                          : 'bg-rose-50 text-rose-700 border border-rose-200 font-semibold shadow-sm'
                        : isDark
                          ? 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* User Profile Card at bottom */}
      <div className={`p-4 border-t flex items-center justify-between ${
        isDark ? 'border-slate-800 bg-slate-950/40' : 'border-slate-200 bg-slate-50'
      }`}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-rose-500 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm">
            AP
          </div>
          <div className="truncate">
            <p className={`text-xs font-bold truncate ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Appala Pavan</p>
            <p className={`text-[10px] truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Lead Developer</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;