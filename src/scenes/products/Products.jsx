import { useState } from 'react';
import { productsData } from '../../data/dashboarddata';
import { exportToCsv } from '../../utils/exportCsv';
import { useTheme } from '../../context/ThemeContext';

function Products() {
  const { isDark } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const categories = ['all', 'shoes', 'clothing', 'accessories', 'misc'];

  const filtered = productsData.filter((prod) => {
    const matchesSearch =
      prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || prod.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleExportCsv = () => {
    const headers = [
      { key: 'id', label: 'Product ID' },
      { key: 'name', label: 'Product Name' },
      { key: 'category', label: 'Category' },
      { key: 'price', label: 'Price ($)' },
      { key: 'rating', label: 'Rating' },
      { key: 'supply', label: 'Stock Supply' },
      { key: 'yearlySalesTotal', label: 'Yearly Sales ($)' },
      { key: 'yearlyTotalUnitsSold', label: 'Units Sold' },
    ];
    exportToCsv('products_catalog.csv', filtered, headers);
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            PRODUCTS
          </h1>
          <p className={`text-sm ${isDark ? 'text-rose-300' : 'text-rose-600 font-semibold'}`}>
            Catalog of products with live inventory and sales performance.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Products (CSV)</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search product name or details..."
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

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                selectedCategory === cat
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                  : isDark
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((prod) => {
          const isExpanded = expandedId === prod.id;
          return (
            <div
              key={prod.id}
              className={`rounded-xl border p-5 flex flex-col justify-between transition-colors shadow-sm ${
                isDark
                  ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${
                    isDark
                      ? 'text-rose-300 bg-rose-500/10 border-rose-500/20'
                      : 'text-rose-700 bg-rose-50 border-rose-200'
                  }`}>
                    {prod.category}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                    <span>★</span>
                    <span>{prod.rating}</span>
                  </div>
                </div>

                <h2 className={`text-base font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{prod.name}</h2>
                <p className={`text-xs mb-3 line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{prod.description}</p>
                <p className={`text-xl font-extrabold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>${prod.price.toFixed(2)}</p>
              </div>

              {/* Accordion Toggle */}
              <div className={`border-t pt-3 ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
                <button
                  onClick={() => toggleExpand(prod.id)}
                  className={`w-full flex items-center justify-between text-xs font-semibold ${
                    isDark ? 'text-rose-300 hover:text-rose-200' : 'text-rose-600 hover:text-rose-700'
                  }`}
                >
                  <span>{isExpanded ? 'Hide Sales Performance' : 'See Sales Performance'}</span>
                  <svg
                    className={`w-4 h-4 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isExpanded && (
                  <div className={`mt-3 pt-3 border-t text-xs space-y-1.5 p-3 rounded-lg ${
                    isDark ? 'border-slate-800/60 text-slate-300 bg-slate-950/40' : 'border-slate-100 text-slate-700 bg-slate-50'
                  }`}>
                    <p className="flex justify-between">
                      <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Available Supply:</span>
                      <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{prod.supply} units</span>
                    </p>
                    <p className="flex justify-between">
                      <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Annual Revenue:</span>
                      <span className={`font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>${prod.yearlySalesTotal.toLocaleString()}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Yearly Units Sold:</span>
                      <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{prod.yearlyTotalUnitsSold.toLocaleString()}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Products;
