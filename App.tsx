import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import SystemDashboard from './pages/SystemDashboard';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/system" element={<SystemDashboard />}>
             <Route path="budget" element={<SystemDashboard />} />
             <Route path="drawings" element={<SystemDashboard />} />
             <Route path="service" element={<SystemDashboard />} />
          </Route>
          <Route path="/ai-design" element={<AIChat />} />
          <Route path="/profile" element={<div className="p-8 text-center text-gray-500">用户中心功能开发中 (2025 Q2)</div>} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;