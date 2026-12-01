import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Services from './pages/Services';
import Shopify from './pages/Shopify';
import CustomWebsiteDesign from './pages/CustomWebsiteDesign';
import WebAppDevelopment from './pages/WebAppDevelopment';
import MobileAppDevelopment from './pages/MobileAppDevelopment';
import EcommerceDevelopment from './pages/EcommerceDevelopment';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Main Pages */}
        <Route path="/" element={<Services />} />
        <Route path="/services" element={<Services />} />
        
        {/* Sub-Pages */}
        <Route path="/shopify" element={<Shopify />} />
        <Route path="/custom-website-design" element={<CustomWebsiteDesign />} />
        <Route path="/web-app-development" element={<WebAppDevelopment />} />
        <Route path="/mobile-app-development" element={<MobileAppDevelopment />} />
        <Route path="/ecommerce-development" element={<EcommerceDevelopment />} />
      </Route>
    </Routes>
  );
}

export default App;