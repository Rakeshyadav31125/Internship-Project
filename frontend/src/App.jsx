import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import EmployeeDetail from './pages/EmployeeDetail';
import AddEmployee from './pages/AddEmployee';
import Resources from './pages/Resources';

export default function App() {
  const [manager, setManager] = useState(() => {
    const saved = localStorage.getItem('manager');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (mgr) => {
    localStorage.setItem('manager', JSON.stringify(mgr));
    setManager(mgr);
  };

  const handleLogout = () => {
    localStorage.removeItem('manager');
    setManager(null);
  };

  if (!manager) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Layout manager={manager} onLogout={handleLogout}>
      <Routes>
        <Route path="/" element={<Dashboard manager={manager} />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/employees/new" element={<AddEmployee />} />
        <Route path="/employees/:id" element={<EmployeeDetail />} />
        <Route path="/resources" element={<Resources />} />
      </Routes>
    </Layout>
  );
}
