import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import aiAgentImage from '../assets/textify-ai-agent.svg';
import apiPricingImage from '../assets/textify-api-pricing.svg';
import businessServicesImage from '../assets/textify-business-services.svg';
import { 
  ArrowRight, MessageSquare, CheckCircle, Search, LayoutDashboard, 
  Inbox, Ticket, Mail, PhoneCall, FileText, Target, Megaphone, GitBranch, 
  User, Users, Settings, Bell, ExternalLink, PlayCircle, Plus, Zap, Shield, 
  Globe, X, ShoppingCart, Calendar, Smartphone, Building2, Stethoscope, 
  GraduationCap, Landmark, Plane, Truck, Utensils, Briefcase
} from 'lucide-react';

export default function Textify() {
  const [activeIndustry, setActiveIndustry] = useState('Ecommerce');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const industries = [
    { name: "Ecommerce", icon: ShoppingCart },
    { name: "Real estate", icon: Building2 },
    { name: "Trading and wholesale", icon: Users },
    { name: "Healthcare", icon: Stethoscope },
    { name: "Education", icon: GraduationCap },
    { name: "Finance and insurance", icon: Landmark },
    { name: "Travel and hospitality", icon: Plane },
    { name: "Logistics and delivery", icon: Truck },
    { name: "Restaurants and F&B", icon: Utensils },
    { name: "Agencies and B2B", icon: Briefcase },
  ];

  const faqs = [
    { q: "Do I need the WhatsApp Business API?", a: "Yes. Textify runs on the official WhatsApp Business API, and we connect it for you. New businesses go live through Facebook in a few steps. If you already use the API with another provider, your number can move across with no downtime." },
    { q: "Does the AI Agent take payments?", a: "No, the AI Agent does not take payments. It can share payment links or details, but your team handles the actual transaction securely." },
    { q: "Is it only for online stores?", a: "No. Textify is built for any business that talks to customers. We have specific setups for real estate, clinics, schools, and service businesses." },
    { q: "Which stores and websites does it work with?", a: "Textify integrates natively with Shopify and WooCommerce. For other platforms, our team can set up custom API connections." },
    { q: "Is there a mobile app?", a: "Yes, Textify has iOS and Android apps so your team can reply on the go, check tickets, and see AI summaries." },
    { q: "Who sets it up?", a: "Our team sets it up for you. We connect the channels, configure the AI Agent with your policies, and train your staff." },
    { q: "How much does it cost?", a: "Pricing depends on your message volume and the channels you use. Book a free setup call and we will give you a clear quote." },
  ];

  return (
    <>
      <Helmet>
        <title>Textify: WhatsApp Business API & Team Inbox | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] pt-16 pb-0 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-line px-4 py-1.5 rounded-full mb-6 shadow-sm">
            <MessageSquare size={14} className="text-brand" />
            <span className="text-[12px] font-semibold text-ink">Textify - Official WhatsApp Business API</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-semibold text-ink leading-[1.1] mb-6 tracking-tight">
            Every customer <br className="hidden md:block"/> conversation, <span className="text-brand">in one place.</span>
          </h1>
          
          <p className="text-[16px] md:text-[18px] text-slate-text leading-relaxed max-w-2xl mx-auto mb-8">
            WhatsApp, Instagram, email, website chat and calls in one shared inbox, with an AI Agent that answers, takes orders and books appointments. We set it up for your team.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <Link to="#" className="bg-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-brand-hover transition-colors">
              Book a free setup call <ArrowRight size={16} />
            </Link>
            <Link to="#" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors flex items-center gap-2">
              Visit Textify <ExternalLink size={16} />
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-[13px] font-medium text-slate-text mb-12">
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-500"/> Official Meta Business Partner</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-500"/> Built for Shopify</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-500"/> Rated 5.0 on the Shopify App Store</span>
          </div>
        </div>

        {/* DASHBOARD MOCKUP */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-white border border-line rounded-t-3xl shadow-2xl overflow-hidden border-b-0">
            <div className="flex items-center justify-between border-b border-line px-4 py-3 bg-[#f8fafc]">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2"><div className="w-6 h-6 bg-orange-500 rounded text-white flex items-center justify-center text-xs font-bold">t</div><span className="text-[13px] font-bold text-ink">textify</span></div>
                <div className="h-4 w-px bg-line"></div>
                <div className="flex items-center gap-2 text-[12px] text-slate-text"><span>Demo Store</span><span>/</span><span className="font-semibold text-ink">Dashboard</span></div>
              </div>
              <div className="flex items-center gap-3"><div className="relative"><input type="text" placeholder="Search anything..." className="w-48 border border-line rounded-md pl-3 pr-8 py-1.5 text-[11px] bg-white focus:outline-none" /><Search size={12} className="absolute right-2 top-2 text-slate-text" /></div><Bell size={16} className="text-slate-text" /><div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-[10px] font-bold">RS</div></div>
            </div>
            <div className="flex h-[500px]">
              <div className="w-[200px] border-r border-line bg-white py-4 flex flex-col gap-1 shrink-0">
                <div className="px-4 text-[10px] font-bold text-slate-text uppercase mb-2">Workspace</div>
                {[{ name: 'Dashboard', icon: LayoutDashboard, active: true }, { name: 'Inbox', icon: Inbox, badge: '15' }, { name: 'Tickets', icon: Ticket, badge: '3' }, { name: 'Email', icon: Mail }, { name: 'Calls', icon: PhoneCall }, { name: 'Templates', icon: FileText }, { name: 'Leads', icon: Target }, { name: 'Campaigns', icon: Megaphone }, { name: 'Flows', icon: GitBranch }, { name: 'Contacts', icon: User }, { name: 'Group Management', icon: Users }, { name: 'Settings', icon: Settings }].map((item, i) => (
                  <div key={i} className={`flex items-center justify-between px-4 py-2 text-[12px] cursor-pointer ${item.active ? 'bg-brand-light text-brand border-r-2 border-brand font-semibold' : 'text-slate-text hover:bg-mist'}`}><div className="flex items-center gap-2"><item.icon size={14} /> {item.name}</div>{item.badge && <span className="bg-blue-100 text-blue-600 text-[9px] px-1.5 rounded-full font-bold">{item.badge}</span>}</div>
                ))}
              </div>
              <div className="flex-1 bg-[#f8fafc] p-6 overflow-y-auto">
                <div className="flex justify-between items-start mb-6"><div><h2 className="text-xl font-bold text-ink mb-1">Welcome back, Demo Store</h2><p className="text-[12px] text-slate-text">Here's what's happening across your workspace today.</p></div><button className="bg-brand text-white text-[11px] font-semibold px-3 py-1.5 rounded-md flex items-center gap-1">+ Detailed report</button></div>
                <div className="flex gap-4 border-b border-line mb-6 text-[12px] font-medium text-slate-text"><span className="text-brand border-b-2 border-brand pb-2">Overview</span><span className="pb-2">Apps & integrations</span><span className="pb-2">Workspace modules</span><span className="pb-2">Departments</span><span className="pb-2">TX-Bot</span><span className="pb-2">WhatsApp Pricing</span></div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">{[{ label: "Total messages", value: "12,847", growth: "+12.4%" }, { label: "Active conversations", value: "284", growth: "+8.1%" }, { label: "Avg response time", value: "3m 24s", growth: "-18% faster" }, { label: "New customers", value: "147", growth: "+2.6%" }].map((stat, i) => (<div key={i} className="bg-white border border-line rounded-xl p-4 shadow-sm"><p className="text-[11px] text-slate-text mb-1">{stat.label}</p><p className="text-xl font-bold text-ink mb-1">{stat.value}</p><p className="text-[10px] text-green-600 bg-green-50 inline-block px-1.5 rounded">{stat.growth}</p></div>))}</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-white border border-line rounded-xl p-4 h-[200px] shadow-sm"><p className="text-[12px] font-bold text-ink mb-1">Message activity</p><p className="text-[10px] text-slate-text mb-4">Last 14 days - Sent and received</p><div className="w-full h-[100px] flex items-end gap-1">{[40, 60, 30, 80, 50, 70, 90, 60, 45, 85, 55, 75, 65, 95].map((h, i) => (<div key={i} className="flex-1 bg-brand/20 rounded-t-sm hover:bg-brand transition-colors" style={{ height: `${h}%` }}></div>))}</div></div>
                  <div className="bg-white border border-line rounded-xl p-4 h-[200px] shadow-sm flex flex-col"><p className="text-[12px] font-bold text-ink mb-1">Channel split</p><p className="text-[10px] text-slate-text mb-4">Total 12.8K</p><div className="flex-1 flex items-center justify-center"><div className="w-24 h-24 rounded-full border-8 border-green-500 border-r-red-400 border-b-blue-500 border-l-gray-300 flex items-center justify-center"><span className="text-[10px] font-bold text-slate-text">12.8K</span></div><div className="ml-6 space-y-2 text-[10px]"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> WhatsApp 45%</div><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-400"></div> Instagram 25%</div><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Email 18%</div><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-gray-300"></div> Other 12%</div></div></div></div>
                </div>
                <div className="bg-white border border-line rounded-xl p-4 shadow-sm"><p className="text-[12px] font-bold text-ink mb-3">Conversation status</p><div className="grid grid-cols-4 gap-2">{[{ label: "Open", val: "186", color: "bg-blue-500" }, { label: "Waiting for reply", val: "52", color: "bg-yellow-500" }, { label: "Resolved today", val: "94", color: "bg-green-500" }, { label: "Overdue (>24h)", val: "12", color: "bg-red-500" }].map((item, i) => (<div key={i} className="border border-line rounded-lg p-2"><p className="text-lg font-bold text-ink">{item.val}</p><div className="flex items-center gap-1"><div className={`w-1.5 h-1.5 rounded-full ${item.color}`}></div><p className="text-[9px] text-slate-text">{item.label}</p></div></div>))}</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="py-10 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div><p className="text-[12px] text-slate-text mb-1">Businesses since mid 2025</p><p className="text-3xl font-bold text-ink">100+</p></div>
            <div><p className="text-[12px] text-slate-text mb-1">End customers handled</p><p className="text-3xl font-bold text-ink">1M+</p></div>
            <div><p className="text-[12px] text-slate-text mb-1">People use it every day</p><p className="text-3xl font-bold text-ink">300+</p></div>
            <div><p className="text-[12px] text-slate-text mb-1">Rating on the Shopify App Store</p><p className="text-3xl font-bold text-ink">5.0</p></div>
          </div>
        </div>
      </section>

      {/* 3. FIVE APPS. ONE INBOX. */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Why Textify</span></div>
          <h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight mb-16">Five apps. <span className="text-brand">One inbox.</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto relative">
            <div className="bg-[#f8fafc] border border-line rounded-3xl p-8 flex flex-col items-start text-left relative">
              <p className="text-[12px] font-bold tracking-widest text-slate-text uppercase mb-6">Without Textify</p>
              <div className="flex gap-3 mb-8 w-full justify-between px-2">{[{ icon: MessageSquare, color: "text-green-500", bg: "bg-white" }, { icon: Search, color: "text-pink-500", bg: "bg-white" }, { icon: Mail, color: "text-blue-500", bg: "bg-white" }, { icon: MessageSquare, color: "text-purple-500", bg: "bg-white" }, { icon: PhoneCall, color: "text-green-600", bg: "bg-white" }].map((app, i) => (<div key={i} className={`w-12 h-12 rounded-2xl ${app.bg} border border-line flex items-center justify-center relative shadow-sm`}><app.icon size={20} className={app.color} /><div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold border-2 border-white">2</div></div>))}</div>
              <ul className="space-y-4">{["Enquiries go unanswered", "The same question is answered twice", "Nobody can see how the team is doing"].map((item, i) => (<li key={i} className="flex items-start gap-3 text-[14px] text-slate-text"><div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5"><span className="text-red-500 font-bold text-xs">✕</span></div>{item}</li>))}</ul>
            </div>
            <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand rounded-full items-center justify-center z-10 shadow-lg"><ArrowRight size={20} className="text-white" /></div>
            <div className="bg-white border border-brand rounded-3xl p-8 flex flex-col items-start text-left shadow-lg shadow-brand/5 relative">
              <p className="text-[12px] font-bold tracking-widest text-brand uppercase mb-6">With Textify</p>
              <div className="w-full space-y-3 mb-8">
                <div className="bg-[#f8fafc] rounded-xl p-3 flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0"><MessageSquare size={14}/></div><div className="overflow-hidden"><p className="text-[11px] font-bold text-ink">Sarah Johnson</p><p className="text-[11px] text-slate-text truncate">Where is my order?</p></div></div>
                <div className="bg-[#f8fafc] rounded-xl p-3 flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 shrink-0"><Search size={14}/></div><div className="overflow-hidden"><p className="text-[11px] font-bold text-ink">Daniel Lee</p><p className="text-[11px] text-slate-text truncate">Is the 2-bed still available?</p></div></div>
                <div className="bg-[#f8fafc] rounded-xl p-3 flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0"><Mail size={14}/></div><div className="overflow-hidden"><p className="text-[11px] font-bold text-ink">Amira Khan</p><p className="text-[11px] text-slate-text truncate">Price list for 500 units?</p></div></div>
              </div>
              <ul className="space-y-4">{["One login, one customer record", "Every chat has an owner", "Anything unresolved becomes a ticket"].map((item, i) => (<li key={i} className="flex items-start gap-3 text-[14px] text-ink font-medium"><div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5"><CheckCircle size={12} className="text-green-600" /></div>{item}</li>))}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FROM FIRST MESSAGE TO REPEAT SALE */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12"><div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">How it works</span></div><h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight">From first message<br/>to repeat sale</h2></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
            <div className="space-y-3">{[{ icon: Zap, title: "Connect your channels", desc: "WhatsApp, Instagram, email, website chat and calls." }, { icon: Globe, title: "A customer writes", desc: "Every chat lands in one shared inbox." }, { icon: GitBranch, title: "Smart routing", desc: "AI tags the chat and sends it to the right team." }, { icon: Settings, title: "AI Agent replies", desc: "It knows your business: listings, products, prices and policies." }, { icon: Target, title: "Booking or order in chat", desc: "Viewings, appointments, quotes or Shopify orders." }, { icon: Users, title: "Your team takes over", desc: "When it matters, a human steps in." }].map((item, i) => (<div key={i} className="bg-white border border-line rounded-2xl p-4 flex items-center gap-4 shadow-sm"><div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center shrink-0"><item.icon size={18} className="text-brand" /></div><div><h4 className="text-[14px] font-bold text-ink">{item.title}</h4><p className="text-[12px] text-slate-text">{item.desc}</p></div></div>))}</div>
            <div className="bg-white border border-line rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-[#f8fafc] border-b border-line p-4 flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-[10px] font-bold">DL</div><div><p className="text-[13px] font-bold text-ink">Daniel Lee</p><p className="text-[11px] text-slate-text flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> WhatsApp · Textify Inbox</p></div><div className="ml-auto text-[10px] text-slate-text bg-[#f8fafc] border border-line px-2 py-1 rounded">Emma (Sales)</div></div>
              <div className="p-4 space-y-4 bg-[#f8fafc] h-[400px] overflow-y-auto">
                <div className="bg-brand text-white text-[12px] p-3 rounded-lg rounded-tl-none w-[80%] shadow-sm"><p className="text-[9px] font-bold opacity-80 uppercase mb-1">Campaign</p><p className="font-semibold">New launch: Marina towers</p><div className="flex gap-2 mt-2"><div className="bg-white/20 px-2 py-1 rounded text-[9px]"><b>1,350</b> Sent</div><div className="bg-white/20 px-2 py-1 rounded text-[9px]"><b>214</b> Replies</div><div className="bg-white/20 px-2 py-1 rounded text-[9px]"><b>38</b> Viewings</div></div></div>
                <div className="bg-white border border-line text-[12px] p-3 rounded-lg rounded-tr-none w-[80%] ml-auto shadow-sm"><p className="text-slate-text">Hi, is the 2-bed still available in Marina towers?</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AN AGENT READS THE STORE */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12"><h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight mb-4">An agent reads the store.<br/><span className="text-brand">A bot reads a script.</span></h2></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-line rounded-2xl p-6 shadow-sm col-span-1 md:col-span-2"><h3 className="text-[15px] font-bold text-ink mb-4">Orders, bookings and quotes, right in the chat</h3><div className="flex flex-wrap gap-2 mb-4"><span className="bg-green-50 text-green-700 text-[10px] px-2 py-1 rounded-full flex items-center gap-1"><ShoppingCart size={10}/> Shopify order #1042 created</span><span className="bg-blue-50 text-blue-700 text-[10px] px-2 py-1 rounded-full flex items-center gap-1"><Calendar size={10}/> Viewing booked, Sat 11:00</span><span className="bg-yellow-50 text-yellow-700 text-[10px] px-2 py-1 rounded-full flex items-center gap-1"><FileText size={10}/> Quote for 500 units sent</span></div><p className="text-[11px] text-slate-text">The AI Agent answers day and night from your own information. It never takes payment.</p></div>
            <div className="bg-white border border-line rounded-2xl p-6 shadow-sm"><h3 className="text-[15px] font-bold text-ink mb-4">Every chat reaches the right team</h3><div className="flex items-center gap-2 text-[10px] mb-4"><span className="bg-[#f8fafc] border border-line px-2 py-1 rounded">"I was charged twice"</span><ArrowRight size={12} className="text-slate-text"/><span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">Billing</span><ArrowRight size={12} className="text-slate-text"/><span className="bg-green-50 text-green-700 px-2 py-1 rounded">Accounts team</span></div><p className="text-[11px] text-slate-text">AI reads each new chat, tags it and assigns it.</p></div>
            <div className="bg-white border border-line rounded-2xl p-6 shadow-sm"><h3 className="text-[15px] font-bold text-ink mb-4">Read a long chat in three lines</h3><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-[#f8fafc] flex items-center justify-center font-bold text-ink text-sm border border-line">42</div><div className="text-[11px] text-slate-text space-y-1"><p>• Asked about a refund</p><p>• Item was the wrong size</p><p>• Exchange agreed</p></div></div></div>
            <div className="bg-white border border-line rounded-2xl p-6 shadow-sm"><h3 className="text-[15px] font-bold text-ink mb-4">Share products and listings inside the chat</h3><div className="flex gap-2">{[{ name: 'Linen Shirt', price: '$39' }, { name: '2-bed Marina', price: 'AED 2.1M' }, { name: 'Steel fittings', price: '$1.20/unit' }].map((p, i) => (<div key={i} className="flex-1 bg-[#f8fafc] border border-line rounded-lg p-2 text-center"><div className="h-10 bg-white rounded border border-line mb-1"></div><p className="text-[10px] font-bold text-ink">{p.name}</p><p className="text-[9px] text-slate-text">{p.price}</p></div>))}</div></div>
            <div className="bg-white border border-line rounded-2xl p-6 shadow-sm"><h3 className="text-[15px] font-bold text-ink mb-4">Complaints never get lost</h3><div className="flex items-center gap-2 text-[10px] mb-4"><span className="bg-blue-50 text-blue-600 px-2 py-1 rounded">Open</span><ArrowRight size={12} className="text-slate-text"/><span className="bg-yellow-50 text-yellow-600 px-2 py-1 rounded">In progress</span><ArrowRight size={12} className="text-slate-text"/><span className="bg-green-50 text-green-600 px-2 py-1 rounded">Resolved</span></div><p className="text-[11px] text-slate-text">Every request has an owner, a department and a status.</p></div>
          </div>
        </div>
      </section>

      {/* 6. PLUG IN EVERY CHANNEL */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12"><div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">One place for every chat</span></div><h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight">Plug in every channel</h2></div>
          <div className="bg-[#eaf6fc] rounded-3xl p-8 md:p-12 max-w-5xl mx-auto border border-[#1c9ad4]/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="space-y-4"><p className="text-[10px] font-bold text-slate-text uppercase tracking-widest mb-4">Customers write on</p>{[{ name: "WhatsApp Business API", desc: "Official, your own number", icon: MessageSquare, color: "text-green-500" }, { name: "Instagram", desc: "Direct messages and comments", icon: Search, color: "text-pink-500" }, { name: "Email", desc: "Gmail and Outlook", icon: Mail, color: "text-blue-500" }, { name: "Website live chat", desc: "A chat widget on your site", icon: Globe, color: "text-brand" }].map((item, i) => (<div key={i} className="bg-white border border-line rounded-xl p-3 flex items-center gap-3 shadow-sm"><div className="w-8 h-8 rounded-full bg-[#f8fafc] flex items-center justify-center shrink-0"><item.icon size={14} className={item.color} /></div><div><p className="text-[12px] font-bold text-ink">{item.name}</p><p className="text-[10px] text-slate-text">{item.desc}</p></div></div>))}</div>
              <div className="flex justify-center relative"><div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex flex-col items-center justify-center border border-line z-10 relative"><div className="w-10 h-10 bg-orange-100 text-orange-500 rounded-xl flex items-center justify-center mb-2"><MessageSquare size={20} /></div><span className="text-[11px] font-bold text-ink">Textify</span></div><svg className="absolute inset-0 w-full h-full hidden md:block text-brand/30" style={{ strokeWidth: 1.5 }}><line x1="0%" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeDasharray="4 4" /></svg></div>
              <div className="space-y-4"><p className="text-[10px] font-bold text-slate-text uppercase tracking-widest mb-4">Your business gets</p>{[{ name: "Answers day and night", desc: "AI Agent plus your team", icon: Bell, color: "text-brand" }, { name: "Orders taken in chat", desc: "Created in Shopify", icon: ShoppingCart, color: "text-brand" }, { name: "Every chat tracked", desc: "Tickets, notes, history", icon: Shield, color: "text-brand" }, { name: "Campaigns that sell", desc: "Approved templates", icon: Zap, color: "text-brand" }].map((item, i) => (<div key={i} className="bg-white border border-line rounded-xl p-3 flex items-center gap-3 shadow-sm"><div className="w-8 h-8 rounded-full bg-[#f8fafc] flex items-center justify-center shrink-0"><item.icon size={14} className={item.color} /></div><div><p className="text-[12px] font-bold text-ink">{item.name}</p><p className="text-[10px] text-slate-text">{item.desc}</p></div></div>))}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MOBILE APP SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="bg-[#eaf6fc] rounded-3xl p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Mobile App</span></div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Never miss a <span className="text-brand">customer message</span></h2>
              <p className="text-slate-text leading-relaxed mb-8">Customers message whenever it suits them. With the Textify app you see it straight away and reply from wherever you are.</p>
              <div className="space-y-3">
                {[{ text: "Your phone tells you the moment a customer writes.", icon: Bell }, { text: "Reply on WhatsApp, Instagram or email, all from one app.", icon: MessageSquare }, { text: "See what the AI Agent already answered, and step in when you want to.", icon: Inbox }, { text: "Pass a chat to the right teammate in one tap.", icon: Users }].map((item, i) => (
                  <div key={i} className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-sm border border-line"><div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center shrink-0"><item.icon size={14} className="text-brand" /></div><p className="text-[13px] font-medium text-ink">{item.text}</p></div>
                ))}
              </div>
              <div className="flex gap-3 mt-8">
                <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2"><Smartphone size={16} /> App Store</button>
                <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2"><PlayCircle size={16} /> Google Play</button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-[280px] h-[550px] bg-white rounded-[2.5rem] border-[6px] border-slate-900 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-900 rounded-b-xl z-10"></div>
                <div className="pt-8 px-4 pb-4 h-full flex flex-col">
                  <div className="flex justify-between items-center mb-4 px-2"><span className="text-[10px] font-bold">9:41</span><div className="flex gap-1"><div className="w-3 h-3 bg-slate-900 rounded-sm"></div><div className="w-3 h-3 bg-slate-900 rounded-sm"></div></div></div>
                  <div className="flex-1 overflow-y-auto space-y-3">
                    {[{ name: "Daniel Lee", msg: "Is the 2-bed still available?", initial: "DL" }, { name: "Sarah Johnson", msg: "Where is my order?", initial: "SJ" }, { name: "Amira Khan", msg: "Price list for 500 units?", initial: "AK" }, { name: "Oliver Brown", msg: "Thanks, received!", initial: "OB" }].map((chat, i) => (
                      <div key={i} className="flex items-center gap-3 border-b border-line pb-2">
                        <div className="w-10 h-10 rounded-full bg-mist flex items-center justify-center text-xs font-bold text-slate-text shrink-0">{chat.initial}</div>
                        <div className="overflow-hidden"><p className="text-[12px] font-bold text-ink">{chat.name}</p><p className="text-[11px] text-slate-text truncate">{chat.msg}</p></div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-line pt-3 flex justify-around text-slate-text"><Inbox size={18} /><Ticket size={18} /><User size={18} /><Settings size={18} /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. WE SET IT UP. YOU SCALE. */}
      <section className="py-20 bg-[#f8fafc] border-y border-line text-center">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Done for you</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-16">We set it up. <span className="text-brand">You scale.</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            <div className="hidden md:block absolute top-6 left-[10%] right-[10%] h-[2px] bg-line z-0"></div>
            {[{ title: "We connect WhatsApp", desc: "Onboard via Facebook, or move your number with no downtime", icon: PhoneCall }, { title: "We connect your tools", desc: "Your website, Shopify, WordPress or CRM", icon: GitBranch }, { title: "We set up the AI Agent and flows", desc: "On your products and policies", icon: Settings }, { title: "We train your team. You scale.", desc: "We stay with you", icon: Users }].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center bg-white md:bg-transparent p-4 rounded-xl md:p-0">
                <div className="w-12 h-12 rounded-full bg-white border border-line flex items-center justify-center mb-3 shadow-sm"><step.icon size={20} className="text-brand" /></div>
                <h4 className="text-[14px] font-bold text-ink mb-1">{step.title}</h4>
                <p className="text-[12px] text-slate-text">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12"><Link to="#" className="bg-brand text-white px-6 py-3 rounded-full font-semibold hover:bg-brand-hover transition-colors inline-flex items-center gap-2">Book a free setup call <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      {/* 9. BUILT FOR STORES, TRADERS AND PROPERTY TEAMS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12"><div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Industries</span></div><h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight">Built for stores, traders<br/>and property teams</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-2">
              {industries.map((ind, i) => (
                <button key={i} onClick={() => setActiveIndustry(ind.name)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-[14px] font-medium transition-colors ${activeIndustry === ind.name ? 'bg-[#eaf6fc] border-brand text-brand' : 'bg-white border-line text-ink hover:bg-mist'}`}><ind.icon size={18} /> {ind.name}</button>
              ))}
            </div>
            <div className="md:col-span-7 bg-[#f8fafc] border border-line rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-ink">{activeIndustry}</h3><span className="bg-white border border-line text-[10px] px-2 py-1 rounded text-slate-text flex items-center gap-1"><MessageSquare size={10} className="text-green-500"/> WhatsApp</span></div>
              <div className="relative flex justify-between items-center mb-8 px-4">
                <div className="absolute top-4 left-[10%] right-[10%] h-[2px] bg-brand"></div>
                {['Question', 'Order in chat', 'Shipped', 'Delivered'].map((step, i) => (
                  <div key={i} className="relative z-10 flex flex-col items-center gap-2"><div className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold border-2 ${i === 3 ? 'bg-green-500 border-green-500 text-white' : 'bg-white border-brand text-brand'}`}>{i+1}</div><span className="text-[11px] font-semibold text-slate-text">{step}</span></div>
                ))}
              </div>
              <div className="space-y-4">
                <div className="bg-white border border-line rounded-xl p-4">
                  <p className="text-[10px] font-bold text-slate-text mb-1">Sarah Johnson</p>
                  <div className="bg-[#f8fafc] border border-line text-[12px] p-2 rounded-lg rounded-tl-none inline-block">Do you have the linen shirt in size M?</div>
                  <div className="bg-brand text-white text-[12px] p-2 rounded-lg rounded-tr-none inline-block mt-2 float-right">Yes! Size M is in stock for $39. Shall I place the order?</div>
                  <div className="clear-both"></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border border-line rounded-xl p-3"><p className="text-[10px] text-slate-text mb-1">Answered by</p><p className="text-[12px] font-bold text-brand">AI Agent</p></div>
                  <div className="bg-[#eaf6fc] border border-brand/20 rounded-xl p-3"><p className="text-[10px] text-brand mb-1">Next update</p><p className="text-[12px] font-bold text-ink">Template: order_shipped</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. LEARN MORE (BLOGS) */}
      <section className="py-20 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-10">
            <div><div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Guides</span></div><h2 className="text-3xl md:text-4xl font-semibold text-ink">Learn more about WhatsApp for business</h2></div>
            <Link to="#" className="text-[14px] font-semibold text-brand flex items-center gap-1 hover:underline">All articles <ArrowRight size={14} /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "WhatsApp AI Agent for business: how it answers customers 24/7 (and when it hands over to your team)", desc: "An AI agent answers your customers on WhatsApp in seconds, day and night, from your own products and policies. Here is what it does...", date: "Nov 21, 2026", read: "7 min read", image: aiAgentImage, imageAlt: "Illustration of an AI agent replying to customer messages" },
              { title: "WhatsApp Business API pricing in 2026: what you actually pay (and how to pay less)", desc: "WhatsApp API is billed per delivered message, by message type and the receiver's country. Here is what is free, what changed in October...", date: "Nov 21, 2026", read: "8 min read", image: apiPricingImage, imageAlt: "Illustration of a business messaging pricing chart" },
              { title: "WhatsApp Business API for Clinics, Schools and Service Businesses", desc: "WhatsApp is not just for online shops. Clinics, schools, property agents and any business that books appointments or answers the same...", date: "Oct 15, 2026", read: "6 min read", image: businessServicesImage, imageAlt: "Illustration of a local service business using messaging" },
            ].map((blog, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <img src={blog.image} alt={blog.imageAlt} className="mb-4 h-40 w-full rounded-xl object-cover" />
                  <p className="text-[11px] text-slate-text mb-2">{blog.date} · {blog.read}</p>
                  <h3 className="text-[16px] font-bold text-ink mb-2 leading-tight">{blog.title}</h3>
                  <p className="text-[13px] text-slate-text leading-relaxed mb-4">{blog.desc}</p>
                </div>
                <Link to="#" className="text-[13px] font-semibold text-brand flex items-center gap-1 hover:underline">Read article <ArrowRight size={14} /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONSULTATION FORM */}
      <section className="py-20 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Free Setup Call</span></div>
            <h2 className="text-3xl md:text-5xl font-bold text-ink leading-tight mb-6">Tell us how you talk to customers today</h2>
            <ul className="space-y-3 mb-8">
              {["A walkthrough on your own channels", "A setup plan for your number, flows and AI Agent", "No commitment"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-[15px] text-slate-text"><CheckCircle size={18} className="text-green-500 shrink-0" /> {item}</li>
              ))}
            </ul>
            <Link to="#" className="text-[14px] font-semibold text-brand flex items-center gap-1 hover:underline">Visit Textify <ExternalLink size={14} /></Link>
          </div>
          
          <div className="bg-white rounded-3xl border border-line p-6 md:p-10 shadow-sm">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Full name</label><input type="text" placeholder="Jane Smith" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Work email</label><input type="email" placeholder="jane@company.com" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Phone or WhatsApp</label><input type="text" placeholder="+1 555 123 4567" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Country</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white text-slate-text"><option>Select your country</option><option>United States</option><option>Pakistan</option></select></div>
              </div>
              <div className="flex items-center gap-2 bg-brand-light px-4 py-3 rounded-lg border border-brand/20"><CheckCircle size={16} className="text-brand shrink-0" /><span className="text-[13px] font-medium text-ink">Your enquiry: Textify</span></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Budget (optional)</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white text-slate-text"><option>Select a budget range</option><option>$500 - $2,000</option><option>$2,000+</option></select></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Tell us what you need</label><textarea rows={3} placeholder="A few lines about what you need for Textify." className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand resize-none"></textarea></div>
              <div className="flex items-center justify-between pt-2"><p className="text-[11px] text-slate-text">Your details stay private.</p><button type="button" className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-hover transition-colors">Send request</button></div>
              <p className="text-[10px] text-slate-text text-center">By sending this form you agree we may use your details to reply. See our <a href="#" className="underline">privacy notice</a>.</p>
            </form>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-semibold text-ink">Common questions</h2></div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-line pb-4">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex justify-between items-center text-left py-2 focus:outline-none">
                  <span className="text-[16px] font-semibold text-ink pr-4">{faq.q}</span>
                  <div className="w-6 h-6 rounded-full border border-line flex items-center justify-center shrink-0 bg-white">{openFaq === i ? <X size={14} className="text-slate-text" /> : <Plus size={14} className="text-slate-text" />}</div>
                </button>
                {openFaq === i && <p className="text-[14px] text-slate-text leading-relaxed pt-2 pr-10">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}