import { NavLink } from 'react-router-dom';

const navItems = [
  { section: null, items: [{ label: 'Dashboard', path: '/' }] },
  {
    section: 'Client Facing',
    items: [
      { label: 'Transactions', path: '/transactions' },
    ],
  },
  {
    section: 'Sales',
    items: [
      { label: 'Overview', path: '/overview' },
      { label: 'Breakdown', path: '/breakdown' },
    ],
  },
];

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 text-white flex flex-col">
      <div className="px-6 py-6">
        <h1 className="text-xl font-bold text-rose-300">MyDashboard</h1>
      </div>

      <nav className="flex-1 px-3">
        {navItems.map((group, i) => (
          <div key={i} className="mb-4">
            {group.section && (
              <p className="text-xs uppercase text-rose-300 px-3 mb-2">
                {group.section}
              </p>
            )}
            {group.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md mb-1 text-sm ${
                    isActive
                      ? 'bg-rose-300/20 text-rose-200'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;