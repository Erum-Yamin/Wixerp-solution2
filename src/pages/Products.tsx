import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, FileText, Code, Plug, GraduationCap, Settings, MessageSquare, Phone, PhoneCall, MessageCircle, CheckCircle, Zap, Cloud, Shield, ShoppingCart, Globe, Upload } from 'lucide-react';

// DATA
const products = [
  { name: "Textify", location: "Worldwide", desc: "One inbox for every customer conversation", icon: MessageSquare, bg: "bg-orange-100", color: "text-orange-600" },
  { name: "Cloud Call", location: "Pakistan", desc: "Your whole call center, in the browser", icon: Phone, bg: "bg-blue-100", color: "text-blue-600" },
  { name: "Robo Call Pakistan", location: "Pakistan", desc: "Automated voice calls that reach every customer", icon: PhoneCall, bg: "bg-blue-100", color: "text-blue-600" },
  { name: "Branded SMS Pakistan", location: "Pakistan", desc: "Pakistan's easy branded SMS marketing and automation service", icon: MessageCircle, bg: "bg-cyan-100", color: "text-cyan-600", link: "/products/branded-sms-pakistan" },
  { name: "Smart AI Lead System", location: "Worldwide", desc: "AI lead management for sales teams", icon: Zap, bg: "bg-indigo-100", color: "text-indigo-600" },
  { name: "ISP Boost", location: "Worldwide", desc: "The complete RADIUS and business platform for ISPs", icon: Cloud, bg: "bg-blue-100", color: "text-blue-600" },
  { name: "Survey Splash", location: "Worldwide", desc: "Collect and act on customer feedback", icon: CheckCircle, bg: "bg-teal-100", color: "text-teal-600" },
  { name: "Order Delivery Management", location: "Worldwide", desc: "Run your own deliveries with less effort", icon: ShoppingCart, bg: "bg-blue-100", color: "text-blue-600" },
  { name: "Easy ISP Billing", location: "Pakistan", desc: "Billing made simple for internet providers", icon: Shield, bg: "bg-slate-100", color: "text-slate-600" },
{ name: "Textify", location: "Worldwide", desc: "One inbox for every customer conversation", icon: MessageSquare, bg: "bg-orange-100", color: "text-orange-600", link: "/products/textify" },
];

const shopifyApps = [
  { name: "Whatomation", desc: "Automated WhatsApp order notifications", icon: MessageCircle, bg: "bg-green-100", color: "text-green-600" },
  { name: "Textify", desc: "Order updates on the official WhatsApp Business API", icon: MessageSquare, bg: "bg-orange-100", color: "text-orange-600" },
  { name: "Order Tracking Notifier", desc: "Branded tracking page and real-time status alerts", icon: Globe, bg: "bg-teal-100", color: "text-teal-600" },
  { name: "KYC | Know Your Customer", desc: "Spot risky buyers and control checkout options", icon: Shield, bg: "bg-red-100", color: "text-red-600" },
  { name: "Complaint Guru", desc: "Real-time customer complaint management", icon: FileText, bg: "bg-pink-100", color: "text-pink-600" },
  { name: "Parcel Proof Video", desc: "Record every order as it's packed, linked to the order", icon: Upload, bg: "bg-purple-100", color: "text-purple-600" },
];

const wooPlugins = [
  { name: "Branded SMS Pakistan", desc: "Send order updates, order verification and marketing messages from your WooCommerce store, with your business name as the sender.", icon: MessageCircle, bg: "bg-cyan-100", color: "text-cyan-600", link: "/products/branded-sms-pakistan" },
  { name: "Robo IVR Pakistan", desc: "Robo IVR Pakistan calls your customers after they order. They press a button to confirm or cancel, and your WooCommerce order updates on its own.", icon: PhoneCall, bg: "bg-blue-100", color: "text-blue-600" },
];

const steps = [
  { num: "01", title: "Understand your business", desc: "How you sell, serve and work today.", icon: Search },
  { num: "02", title: "Plan the solution", desc: "Written scope, timeline and free quote.", icon: FileText },
  { num: "03", title: "Build or set up", desc: "Custom build, or our software set up for you.", icon: Code },
  { num: "04", title: "Connect your tools", desc: "Your store, ads, CRM, phone and more.", icon: Plug },
  { num: "05", title: "Train your team", desc: "Hands-on training for every role.", icon: GraduationCap },
  { num: "06", title: "Support and grow", desc: "We stay with you after launch.", icon: Settings },
];

const tools = [
  { name: "Shopify", icon: "🛍️" },
  { name: "WooCommerce", icon: "🛒" },
  { name: "WordPress", icon: "🌐" },
  { name: "Facebook", icon: "📘" },
  { name: "Instagram", icon: "📸" },
  { name: "WhatsApp", icon: "💬" },
  { name: "Google", icon: "🔍" },
  { name: "Zoho", icon: "📊" },
  { name: "Hubspot", icon: "🧲" },
  { name: "Your own systems by API", icon: "⚙️" },
];

export default function Products() {
  return (
    <>
      <Helmet>
        <title>Products | Messaging, Calling & ISP Software | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] py-12 md:py-16 border-b border-line overflow-hidden text-center">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-brand"></div>
            <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Products</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.1] mb-6 tracking-tight">
            Software we build <br className="hidden md:block"/> <span className="text-brand">and run ourselves</span>
          </h1>
          <p className="text-[16px] text-slate-text leading-relaxed max-w-2xl mx-auto">
            Messaging, calling, lead management and ISP software, set up for your business by our team, connected to your tools, with training and support. Plus 25+ Shopify apps.
          </p>
        </div>
      </section>

      {/* 2. PRODUCTS GRID */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((item, i) => (
              <Link key={i} to={item.name === "Branded SMS Pakistan" ? "/products/branded-sms-pakistan" : "link" in item ? item.link ?? "#" : "#"} className="border border-line rounded-2xl p-6 flex flex-col justify-between hover:shadow-md transition-shadow bg-white group">
                <div>
                  <div className={`w-12 h-12 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center mb-4`}>
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-[16px] font-bold text-ink mb-1 group-hover:text-brand transition-colors">{item.name}</h3>
                  <p className="text-[11px] text-slate-text font-medium mb-3">{item.location}</p>
                  <p className="text-[14px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-line">
                  <span className="text-[13px] font-semibold text-brand flex items-center gap-1">View product <ArrowRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHOPIFY APPS */}
      <section className="py-12 md:py-16 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Shopify Apps</span></div>
              <h2 className="text-3xl md:text-4xl font-semibold 
              esa bana
              text-ink">Apps on the Shopify App Store</h2>
            </div>
            <Link to="#" className="text-[14px] font-semibold text-brand flex items-center gap-1 hover:underline">All 25+ apps <ArrowRight size={14} /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {shopifyApps.map((app, i) => (
              <Link key={i} to={"link" in app && typeof app.link === "string" ? app.link : "#"} className="bg-white border border-line rounded-2xl p-4 flex items-start gap-4 hover:shadow-sm transition-shadow">
                <div className={`w-10 h-10 rounded-xl ${app.bg} ${app.color} flex items-center justify-center shrink-0`}><app.icon size={20} /></div>
                <div>
                  <h4 className="text-[14px] font-bold text-ink mb-1">{app.name}</h4>
                  <p className="text-[12px] text-slate-text leading-snug">{app.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WOOCOMMERCE PLUGINS */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">WordPress Plugins</span></div>
              <h2 className="text-3xl md:text-4xl font-semibold text-ink">Plugins for WooCommerce</h2>
            </div>
            <Link to="#" className="text-[14px] font-semibold text-brand flex items-center gap-1 hover:underline">All plugins <ArrowRight size={14} /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {wooPlugins.map((app, i) => (
              <Link key={i} to="#" className="bg-white border border-line rounded-2xl p-4 flex items-start gap-4 hover:shadow-sm transition-shadow">
                <div className={`w-10 h-10 rounded-xl ${app.bg} ${app.color} flex items-center justify-center shrink-0`}><app.icon size={20} /></div>
                <div>
                  <h4 className="text-[14px] font-bold text-ink mb-1">{app.name}</h4>
                  <p className="text-[12px] text-slate-text leading-snug">{app.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SET UP FOR YOU (PROCESS) */}
      <section className="py-12 md:py-16 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-6 h-[2px] bg-brand"></div>
            <span className="text-xs font-bold tracking-widest text-slate-text uppercase">Set up for you</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight mb-4">Our software, set up <br className="hidden md:block"/> for your business</h2>
          <p className="text-[15px] text-slate-text max-w-2xl mx-auto mb-10">
            You do not get a login and a manual. We set it up around your process, connect your tools, train your team and support you.
          </p>

          <div className="relative flex flex-col md:flex-row justify-between items-start gap-8 md:gap-4 mb-10">
            <div className="hidden md:block absolute top-[28px] left-[5%] right-[5%] h-[2px] bg-line z-0"></div>
            {steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center w-full md:w-1/6">
                <div className="w-14 h-14 rounded-full bg-white border border-line flex items-center justify-center mb-4 shadow-sm"><step.icon size={22} className="text-brand" /></div>
                <span className="text-[10px] font-bold text-slate-text mb-1">{step.num}</span>
                <h4 className="text-sm font-bold text-ink mb-2 leading-tight">{step.title}</h4>
                <p className="text-xs text-slate-text leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <p className="text-xs font-bold tracking-widest text-slate-text uppercase mb-6">We connect to the tools you already use</p>
            <div className="flex flex-wrap justify-center gap-3">
              {tools.map((tool, i) => (
                <div key={i} className="flex items-center gap-2 bg-white border border-line px-4 py-2 rounded-full shadow-sm hover:border-brand transition-colors cursor-default">
                  <span className="text-lg">{tool.icon}</span>
                  <span className="text-sm font-medium text-ink">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA BOX */}
      <section className="py-12 md:py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto bg-[#1c9ad4] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Not sure which product fits?</h2>
            <p className="text-white/90 text-lg leading-relaxed">
              Tell us what you need to do and we will point you to the right product, or build something custom.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <button className="bg-white text-brand px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
              Get a free consultation <ArrowRight size={18} />
            </button>
            <button className="bg-transparent border border-white/50 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
              info@wixerp.com
            </button>
          </div>
        </div>
      </section>
    </>
  );
}