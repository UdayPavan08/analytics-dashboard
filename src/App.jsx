import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './scenes/layout/Layout';
import Dashboard from './scenes/dashboard/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<div className="text-white text-2xl">Transactions Page</div>} />
          <Route path="/overview" element={<div className="text-white text-2xl">Overview Page</div>} />
          <Route path="/breakdown" element={<div className="text-white text-2xl">Breakdown Page</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;