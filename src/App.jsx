import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './scenes/layout/Layout';
import Dashboard from './scenes/dashboard/dashboard';
import Products from './scenes/products/Products';
import Customers from './scenes/customers/Customers';
import Transactions from './scenes/transactions/Transactions';
import Geography from './scenes/geography/Geography';
import Overview from './scenes/overview/Overview';
import Daily from './scenes/daily/Daily';
import Monthly from './scenes/monthly/Monthly';
import Breakdown from './scenes/breakdown/Breakdown';
import Admin from './scenes/admin/Admin';
import Performance from './scenes/performance/Performance';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/geography" element={<Geography />} />
          <Route path="/overview" element={<Overview />} />
          <Route path="/daily" element={<Daily />} />
          <Route path="/monthly" element={<Monthly />} />
          <Route path="/breakdown" element={<Breakdown />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/performance" element={<Performance />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
