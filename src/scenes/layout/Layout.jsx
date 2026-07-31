import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { ThemeProvider, useTheme } from '../../context/ThemeContext';

function LayoutContent() {
  const { isDark } = useTheme();

  return (
    <div className={`flex h-screen w-screen overflow-hidden transition-colors ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'
    }`}>
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Independently Scrollable Main Content Region */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto min-w-0">
        <Navbar />
        <main className="flex-1 p-6 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function Layout() {
  return (
    <ThemeProvider>
      <LayoutContent />
    </ThemeProvider>
  );
}

export default Layout;