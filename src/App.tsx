import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import AriaCoach from './pages/AriaCoach';
import ProductForge from './pages/ProductForge';
import LogoLab from './pages/LogoLab';
import Settings from './pages/Settings';
import LandingPage from './pages/LandingPage';
import Community from './pages/Community';
import CaseStudySarah from './pages/CaseStudySarah';
import AdminDashboard from './pages/AdminDashboard';
import ContentIntelligence from './pages/ContentIntelligence';
import ProductLeadMagnet from './pages/ProductLeadMagnet';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/teaser" element={<ProductLeadMagnet />} />
        <Route path="/case-studies/sarah" element={<CaseStudySarah />} />
        <Route element={<MainLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="community" element={<Community />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="content-intelligence" element={<ContentIntelligence />} />
          <Route path="aria" element={<AriaCoach />} />
          <Route path="forge" element={<ProductForge />} />
          <Route path="logo-lab" element={<LogoLab />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
