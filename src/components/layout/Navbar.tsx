import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.jpg';
import { 
  ChevronDown, ArrowRight, Menu, X, Phone, Mail, 
  ShoppingCart, Monitor, Layers, Smartphone, Settings, Box,
  Target, Users, FileText, Briefcase, Calendar, BookOpen, CheckCircle, Cloud, Megaphone, Wrench
} from 'lucide-react';

// --- DROPDOWN DATA ---
const servicesTabs = [
  {
    id: 'development',
    name: 'Development',
    items: [
      { title: "Shopify Development", desc: "Stores, Shopify Plus, apps and migrations", icon: ShoppingCart, link: "/shopify" },
      { title: "Website Solutions", desc: "Modern, fast and SEO-ready websites", icon: Monitor, link: "/custom-website-design" },
      { title: "Web App Development", desc: "SaaS products, portals and dashboards", icon: Layers, link: "/web-app-development" },
      { title: "Mobile App Development", desc: "iOS and Android apps from one codebase", icon: Smartphone, link: "/mobile-app-development" },
      { title: "E-Commerce", desc: "Online stores that sell and scale", icon: ShoppingCart, link: "/ecommerce-development" },
      { title: "ERP Solutions", desc: "Custom ERPs built around how you work", icon: Settings, link: "#" },
    ]
  },
  {
    id: 'growth',
    name: 'Growth and Operations',
    items: [
      { title: "Creative Services", desc: "Brand, UI/UX and visuals that stand out", icon: Box, link: "#" },
      { title: "Digital Marketing", desc: "SEO, Google Ads and Meta Ads", icon: Megaphone, link: "#" },
      { title: "Website Optimization", desc: "Faster pages, better rankings", icon: Monitor, link: "#" },
      { title: "Cloud Services", desc: "Secure, scalable hosting and DevOps", icon: Cloud, link: "#" },
      { title: "Voice Services", desc: "Cloud calling, IVR and robo calls", icon: Phone, link: "#" },
    ]
  },
  {
    id: 'teams',
    name: 'Dedicated Teams',
    items: [
      { title: "Staff Augmentation", desc: "Experts for any service, full time in your team", icon: Users, link: "#" },
      { title: "Build a project with us", desc: "We plan, build, launch and support it", icon: Wrench, link: "#" },
      { title: "Free website report", desc: "Check your site's SEO, speed and mobile basics", icon: FileText, link: "#" },
    ]
  }
];

const productsData = [
  { title: "Textify", desc: "WhatsApp Business API, team inbox and AI agents", icon: Target, link: "#" },
  { title: "Smart AI Lead System", desc: "AI lead management for sales teams", icon: Users, link: "#" },
  { title: "ISP Boost", desc: "RADIUS and billing platform for ISPs", icon: Settings, link: "#" },
  { title: "Cloud Call", desc: "Cloud phone system and call-center platform", icon: Phone, link: "#" },
  { title: "Robo Call Pakistan", desc: "Voice OTPs, alerts, broadcasts and IVR", icon: Mail, link: "#" },
  { title: "Branded SMS Pakistan", desc: "Programmable SMS under your brand name", icon: FileText, link: "#" },
  { title: "Survey Splash", desc: "Collect and manage customer feedback", icon: CheckCircle, link: "#" },
  { title: "Order Delivery Management", desc: "Better ecommerce order delivery", icon: Box, link: "#" },
  { title: "Easy ISP Billing", desc: "Billing management for ISPs", icon: Briefcase, link: "#" },
];

const companyData = [
  { title: "About us", desc: "Our story, values and offices", icon: Users, link: "#" },
  { title: "Company profile", desc: "Who we are, what we build and our results", icon: FileText, link: "#" },
  { title: "Certifications", desc: "Shopify Select, Meta and Built for Shopify", icon: CheckCircle, link: "#" },
  { title: "Events", desc: "Where to meet our team in person", icon: Calendar, link: "#" },
  { title: "Life at Wixerp", desc: "Our culture, team and moments together", icon: Target, link: "#" },
  { title: "Careers", desc: "Join the Wixerp team", icon: Briefcase, link: "#" },
  { title: "Blogs", desc: "Guides on Shopify, WhatsApp, AI and growth", icon: BookOpen, link: "#" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeServiceTab, setActiveServiceTab] = useState('development');

  const currentServiceTab = servicesTabs.find(t => t.id === activeServiceTab) || servicesTabs[0];

  return (
    <div className="w-full flex flex-col sticky top-0 z-50">
      {/* TOP BAR */}
      <div className="bg-brand text-white text-[11px] md:text-xs py-2 px-4 flex justify-between items-center">
        <p className="hidden md:block">30% off all Shopify services until 31 December. <a href="#" className="underline font-semibold hover:text-white">Claim the offer.</a></p>
        <div className="flex items-center gap-4 ml-auto font-medium">
          <span className="flex items-center gap-1.5"><Phone size={12} /> PK +92 21 3866 1018</span>
          <span className="flex items-center gap-1.5"><Mail size={12} /> info@wixerp.com</span>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <header className="bg-white border-b border-line py-3 px-4 shadow-sm relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Naya Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img src={logo} alt="Wixerp Logo" className="h-10 md:h-12 w-auto object-contain" />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {/* SERVICES DROPDOWN */}
            <div className="relative group" onMouseEnter={() => setActiveDropdown('services')} onMouseLeave={() => setActiveDropdown(null)}>
              <button className="flex items-center gap-1 text-sm font-medium text-ink hover:text-brand py-4">
                Services <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'services' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-white border border-line rounded-2xl shadow-2xl flex overflow-hidden z-50">
                  <div className="w-[220px] bg-[#f8fafc] border-r border-line py-4 flex flex-col shrink-0">
                    {servicesTabs.map((tab) => (
                      <button key={tab.id} onMouseEnter={() => setActiveServiceTab(tab.id)} className={`text-left px-5 py-3.5 text-[13px] font-medium flex items-center justify-between transition-colors ${activeServiceTab === tab.id ? 'bg-white text-brand border-r-2 border-brand' : 'text-slate-text hover:bg-white/60'}`}>
                        {tab.name}
                        {activeServiceTab === tab.id && <ArrowRight size={14} />}
                      </button>
                    ))}
                  </div>
                  <div className="flex-1 p-5 grid grid-cols-3 gap-x-4 gap-y-6">
                    {currentServiceTab.items.map((item, i) => (
                      <Link key={i} to={item.link} className="group/item flex flex-col justify-start p-2 hover:bg-mist rounded-lg transition-colors bg-white">
                        <div className="w-9 h-9 rounded-lg bg-brand-light flex items-center justify-center shrink-0 mb-3"><item.icon size={18} className="text-brand" /></div>
                        <div><h4 className="text-[13px] font-bold text-ink group-hover/item:text-brand mb-1">{item.title}</h4><p className="text-[12px] text-slate-text leading-snug">{item.desc}</p></div>
                      </Link>
                    ))}
                    <div className="col-span-3 border-t border-line pt-4 mt-1"><Link to="/services" className="text-[13px] font-bold text-brand flex items-center gap-2 hover:underline">All services <ArrowRight size={14} /></Link></div>
                  </div>
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div className="relative group" onMouseEnter={() => setActiveDropdown('products')} onMouseLeave={() => setActiveDropdown(null)}>
              <button className="flex items-center gap-1 text-sm font-medium text-ink hover:text-brand py-4">Products <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'products' ? 'rotate-180' : ''}`} /></button>
              {activeDropdown === 'products' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[680px] bg-white border border-line rounded-xl shadow-xl p-6 grid grid-cols-3 gap-6">
                  {productsData.map((item, i) => (
                    <Link key={i} to={item.link} className="group/item flex flex-col gap-2 p-3 hover:bg-mist rounded-lg transition-colors">
                      <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-brand-light flex items-center justify-center shrink-0"><item.icon size={16} className="text-brand" /></div><h4 className="text-sm font-semibold text-ink group-hover/item:text-brand">{item.title}</h4></div>
                      <p className="text-xs text-slate-text leading-snug">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Company Dropdown */}
            <div className="relative group" onMouseEnter={() => setActiveDropdown('company')} onMouseLeave={() => setActiveDropdown(null)}>
              <button className="flex items-center gap-1 text-sm font-medium text-ink hover:text-brand py-4">Company <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'company' ? 'rotate-180' : ''}`} /></button>
              {activeDropdown === 'company' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[380px] bg-white border border-line rounded-xl shadow-xl p-4 flex flex-col gap-1">
                  {companyData.map((item, i) => (
                    <Link key={i} to={item.link} className="group/item flex gap-3 p-3 hover:bg-mist rounded-lg transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-brand-light flex items-center justify-center shrink-0"><item.icon size={16} className="text-brand" /></div>
                      <div><h4 className="text-sm font-semibold text-ink group-hover/item:text-brand">{item.title}</h4><p className="text-xs text-slate-text mt-0.5 leading-snug">{item.desc}</p></div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/contact" className="text-sm font-medium text-ink hover:text-brand py-4">Contact</Link>
          </nav>

          <div className="hidden lg:block shrink-0">
            <Link to="/contact" className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-hover transition-colors flex items-center gap-2">
              Get a free consultation <ArrowRight size={16} />
            </Link>
          </div>

          <button className="lg:hidden text-ink p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>
    </div>
  );
}