
import { Link } from 'react-router-dom';
import { BriefcaseBusiness, ThumbsUp, Camera } from 'lucide-react';
import logo from '../../assets/logo.jpg';
export default function Footer() {
  return (
    <footer className="bg-[#f8fafc] border-t border-line pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center mb-6">
              <img src={logo} alt="Wixerp Logo" className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-sm text-slate-text leading-relaxed mb-6">
              Web, Shopify and app development for businesses worldwide. Building since 2010.
            </p>
            <div className="text-sm text-slate-text space-y-1 mb-6">
              <p>US +1 (346) 771-4288</p>
              <p>Pakistan +92 21 3838 1018</p>
              <p className="font-semibold text-ink mt-2">info@wixerp.com</p>
            </div>
            <div className="flex gap-3">
              {[BriefcaseBusiness, ThumbsUp, Camera].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full bg-white border border-line flex items-center justify-center text-slate-text hover:text-brand hover:border-brand transition-colors">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="font-bold text-ink mb-4 text-sm">Services</h4>
            <ul className="space-y-2 text-sm text-slate-text">
              {['Custom Website Design', 'Ecommerce Development', 'Web App Development', 'Mobile App Development', 'UI/UX & Branding', 'ERP Solutions', 'Cloud Services', 'Website Optimization', 'Digital Marketing', 'Voice Services', 'Staff Augmentation'].map((link, i) => (
                <li key={i}><Link to="#" className="hover:text-brand">{link}</Link></li>
              ))}
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="font-bold text-ink mb-4 text-sm">Shopify</h4>
            <ul className="space-y-2 text-sm text-slate-text">
              {['Store Setup (30% off)', 'Store Development', 'Store Maintenance', 'Store Migration', 'Store Revamp', 'Theme Development', 'Custom App Development', 'App Development', 'Our Shopify apps', 'Become an affiliate'].map((link, i) => (
                <li key={i}><Link to="#" className="hover:text-brand">{link}</Link></li>
              ))}
            </ul>
          </div>

          {/* Links Col 3 */}
          <div>
            <h4 className="font-bold text-ink mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-sm text-slate-text">
              {['About us', 'Company profile', 'Certifications', 'Events', 'Life at Wixerp', 'Careers', 'Case studies', 'Blog', 'Locations', 'Contact', 'Privacy notice'].map((link, i) => (
                <li key={i}><Link to="#" className="hover:text-brand">{link}</Link></li>
              ))}
            </ul>
          </div>

          {/* Links Col 4 */}
          <div>
            <h4 className="font-bold text-ink mb-4 text-sm">Our products</h4>
            <ul className="space-y-2 text-sm text-slate-text">
              {['Textify', 'Cloud Call', 'Robo Call Pakistan', 'Branded SMS Pakistan', 'Smart AI Lead System', 'ISP Boost', 'Survey Splash', 'Order Delivery Management', 'Easy ISP Billing'].map((link, i) => (
                <li key={i}><Link to={link === 'Branded SMS Pakistan' ? '/products/branded-sms-pakistan' : '#'} className="hover:text-brand">{link}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-line pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-text">
          <p>© 2026 Wixerp. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="#" className="hover:text-brand">Privacy notice</Link>
            <Link to="#" className="hover:text-brand">Cookies</Link>
            <Link to="#" className="hover:text-brand">Accessibility</Link>
            <Link to="#" className="hover:text-brand">Legal notice</Link>
            <Link to="#" className="hover:text-brand">Partner</Link>
            <Link to="#" className="hover:text-brand">Free website report</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}