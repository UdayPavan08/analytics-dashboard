import { useTheme } from '../context/ThemeContext';

function Navbar() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className={`flex items-center justify-between px-8 py-4 backdrop-blur border-b sticky top-0 z-10 transition-colors ${
      isDark ? 'bg-slate-900/80 border-slate-800 text-slate-100' : 'bg-white/90 border-slate-200 text-slate-800 shadow-sm'
    }`}>
      {/* Search Input */}
      <div className="relative w-72">
        <input
          type="text"
          placeholder="Search..."
          className={`w-full text-sm rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-400/50 border transition-colors ${
            isDark
              ? 'bg-slate-800/80 text-slate-200 placeholder-slate-400 border-slate-700/50'
              : 'bg-slate-100 text-slate-800 placeholder-slate-400 border-slate-300'
          }`}
        />
        <svg
          className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {/* Right Action Items & Profile */}
      <div className="flex items-center gap-3">
        {/* Light / Dark Mode Switcher Button */}
        <button
          type="button"
          onClick={toggleTheme}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className={`p-2 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-semibold ${
            isDark
              ? 'text-slate-400 hover:text-white hover:bg-slate-800'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          {isDark ? (
            <>
              <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span className="hidden md:inline text-slate-300">Light</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
              <span className="hidden md:inline text-slate-700">Dark</span>
            </>
          )}
        </button>

        {/* Notifications */}
        <button
          type="button"
          className={`p-2 rounded-lg transition-colors relative ${
            isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
          aria-label="Notifications"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
        </button>

        <div className={`h-6 w-[1px] mx-1 ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}></div>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-rose-500 to-indigo-500 flex items-center justify-center font-bold text-white text-xs shadow-md">
            AP
          </div>
          <div className="hidden sm:block text-left">
            <p className={`text-xs font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Appala Pavan</p>
            <p className={`text-[10px] font-semibold ${isDark ? 'text-rose-300' : 'text-rose-600'}`}>Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
