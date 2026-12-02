import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Services from './pages/Services';
import Shopify from './pages/Shopify';
import CustomWebsiteDesign from './pages/CustomWebsiteDesign';
import WebAppDevelopment from './pages/WebAppDevelopment';
import MobileAppDevelopment from './pages/MobileAppDevelopment';
import EcommerceDevelopment from './pages/EcommerceDevelopment';
import ERPSolutions from './pages/ERPSolutions'; 
import Products from './pages/Products';
import Textify from './pages/Textify';
import CloudCall from './pages/CloudCall';
import BrandedSMS from './pages/BrandedSMS';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Services />} />
        <Route path="/services" element={<Services />} />
        <Route path="/shopify" element={<Shopify />} />
        <Route path="/custom-website-design" element={<CustomWebsiteDesign />} />
        <Route path="/web-app-development" element={<WebAppDevelopment />} />
        <Route path="/mobile-app-development" element={<MobileAppDevelopment />} />
        <Route path="/ecommerce-development" element={<EcommerceDevelopment />} />
        
        <Route path="/erp-solutions" element={<ERPSolutions />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/textify" element={<Textify />} />
        <Route path="/products/cloud-call" element={<CloudCall />} />
        <Route path="/products/branded-sms-pakistan" element={<BrandedSMS />} />
      </Route>
    </Routes>
  );
}

export default App;