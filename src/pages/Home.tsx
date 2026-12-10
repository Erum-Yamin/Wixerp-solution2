import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle, Search, FileText, Code, Plug, GraduationCap, Settings, 
  ShoppingCart, Monitor, Layers, Smartphone, Cloud, Phone, Target, Users, 
  PenTool, Megaphone, MessageSquare, Globe, Star, Mail
} from 'lucide-react';
import CaptchaForm from '../components/forms/CaptchaForm';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Software Development Company | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f0f9ff] py-12 md:py-16 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20" style={{ backgroundImage: `radial-gradient(circle, #0056b3 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Left Text */}
          <div className="pt-4">
            <div className="inline-flex items-center gap-2 bg-white border border-line px-3 py-1.5 rounded-full mb-6 shadow-sm">
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-semibold text-ink leading-[1.15] mb-5">
              We build the digital <br/> backbone your <br/>business <span className="text-[#0056b3]">runs on.</span>
            </h1>
            <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-lg">
              From custom websites and Shopify stores to mobile apps and AI automation — we handle the planning, building, and launching. Then we connect everything to the tools you already use, train your team, and stay with you long after the project goes live.
            </p>
            
            <div className="space-y-4">
              <p className="text-[13px] font-bold text-ink">What are you looking to do?</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { title: "Build a project", desc: "Website, Shopify store or app", icon: Code },
                  { title: "Hire a dedicated team", desc: "Staff augmentation", icon: Users },
                  { title: "Get a ready solution", desc: "Set up, connected and trained", icon: Layers },
                  { title: "Partner with us", desc: "White label, referral, affiliate", icon: Target },
                ].map((item, i) => (
                  <div key={i} className="bg-white border border-line rounded-xl p-4 flex items-center gap-3 shadow-sm cursor-pointer hover:border-[#0056b3] transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-[#e6f0fa] flex items-center justify-center text-[#0056b3] shrink-0"><item.icon size={16} /></div>
                    <div>
                      <p className="text-[13px] font-bold text-ink">{item.title}</p>
                      <p className="text-[11px] text-slate-text">{item.desc}</p>
                    </div>
                    <ArrowRight size={14} className="text-slate-text ml-auto" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-white rounded-2xl border border-line shadow-xl p-6 md:p-8">
            <p className="text-[10px] font-bold text-[#0056b3] uppercase tracking-wider mb-1">Start a project</p>
            <h2 className="text-2xl font-bold text-ink mb-1">Tell us what you need</h2>
            <p className="text-[13px] text-slate-text mb-6">Get a free consultation and a clear plan.</p>
            
            <CaptchaForm
              className="space-y-4"
              renderSubmit={(isVerifying) => (
                <>
                  <div className="flex items-center justify-between pt-2">
                    <p className="text-[10px] text-slate-text">Your details stay private.</p>
                    <button type="submit" disabled={isVerifying} className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-hover transition-colors disabled:opacity-60">Send request</button>
                  </div>
                  <p className="text-[9px] text-slate-text text-center">By sending this form you agree we may use your details to reply. See our <a href="#" className="underline">privacy notice</a>.</p>
                </>
              )}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="text-[11px] font-semibold text-ink block mb-1">Full name</label><input type="text" placeholder="Jane Smith" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0056b3]" /></div>
                <div><label className="text-[11px] font-semibold text-ink block mb-1">Work email</label><input type="email" placeholder="jane@company.com" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0056b3]" /></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="text-[11px] font-semibold text-ink block mb-1">Phone or WhatsApp</label><input type="text" placeholder="+1 555 123 4567" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0056b3]" /></div>
                <div><label className="text-[11px] font-semibold text-ink block mb-1">Country</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0056b3] bg-white text-slate-text"><option>Select your country</option><option>United States</option><option>Pakistan</option></select></div>
              </div>
              <div><label className="text-[11px] font-semibold text-ink block mb-1">What do you need?</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0056b3] bg-white text-slate-text"><option>Choose a service or product</option></select></div>
              <div><label className="text-[11px] font-semibold text-ink block mb-1">Budget (optional)</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0056b3] bg-white text-slate-text"><option>Select a budget range</option></select></div>
              <div><label className="text-[11px] font-semibold text-ink block mb-1">Tell us more</label><textarea rows={3} placeholder="A few lines about your project, or which product you want a demo of." className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0056b3] resize-none"></textarea></div>
              
            </CaptchaForm>

            {/* Testimonial Card */}
            <div className="mt-6 bg-[#f8fafc] border border-line rounded-xl p-4">
               <div className="flex items-center gap-3 mb-2">
                 <div className="w-8 h-8 rounded-full bg-[#0056b3] text-white flex items-center justify-center text-[10px] font-bold">EA</div>
                 <div><p className="text-[10px] text-slate-text">Verified on Shopify Partners</p></div>
               </div>
               <p className="text-[11px] text-slate-text leading-relaxed italic mb-2">"Working with wixerp Technologies was a great experience from start to finish. They took the time to understand exactly what I needed, communicated clearly throughout, and delivered a polished, professional result that exceeded my expectations."</p>
               <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-ink">EarthlySoul Elements</span>
                  <span className="flex items-center gap-0.5 text-yellow-500"><Star size={10} className="fill-yellow-500"/> 5.0</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="py-10 bg-[#0056b3] text-white border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap justify-between items-center gap-4">
           <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white"><Target size={12}/></div><span className="text-[12px] font-medium">16+ years of building since 2010</span></div>
           <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white"><Users size={12}/></div><span className="text-[12px] font-medium">5000+ businesses trust our work</span></div>
           <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white"><Star size={12}/></div><span className="text-[12px] font-medium">4.9/5 from 486+ App Store reviews</span></div>
           <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white"><CheckCircle size={12}/></div><span className="text-[12px] font-medium">Certified partner with Meta & Shopify</span></div>
        </div>
      </section>

      {/* 3. BRANDS LOGOS */}
      <section className="py-10 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <p className="text-[10px] font-bold tracking-widest text-slate-text uppercase mb-6">Trusted by brands across retail, fashion, manufacturing, and real estate</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-50">
             {['ALDO', 'Anwar & Sons', 'ChaseUp', 'CRAFTSMAN', 'SHEFA', 'habitt', 'Infantino', 'LAAM', 'LEDVANCE', 'Liquido'].map((brand, i) => (
               <span key={i} className="text-xl font-bold text-ink">{brand}</span>
             ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT & CENTRAL HUB (Updated) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-6 h-[2px] bg-brand"></div>
            <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">About Wixerp</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold leading-tight mb-4">
            <span className="text-[#0056b3]">One team</span> <br/> behind your <span className="text-brand">entire digital journey.</span>
          </h2>
          <p className="text-[15px] text-slate-text leading-relaxed max-w-3xl mx-auto mb-12">Since 2010, we've been building software that solves real problems. Today, we're a Meta Business Partner and Shopify Select Partner with offices in Houston, Dubai, Karachi, and Lahore. We don't just write code — we run our own products, place experts inside client teams, and build for businesses across the globe.</p>

          {/* Central Hub Diagram with Lines */}
          <div className="relative max-w-5xl mx-auto bg-[#f8fafc] rounded-3xl border border-line p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4">
              
              {/* Left Side: What we build for you */}
              <div className="w-full md:w-[35%] space-y-4 relative z-10">
                <p className="text-[9px] font-bold tracking-widest text-slate-text uppercase text-left mb-3">What we build for you</p>
                {[
                  { title: "Websites & apps", desc: "Design and custom builds", icon: Code },
                  { title: "Shopify stores", desc: "New stores, revamps, migrations", icon: ShoppingCart },
                  { title: "Mobile apps", desc: "iOS and Android", icon: Smartphone },
                  { title: "Dedicated teams", desc: "Our experts inside your team", icon: Users },
                ].map((item, i) => (
                  <div key={i} className="bg-white border border-line rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm relative">
                    <div className="w-8 h-8 rounded-lg bg-[#e6f0fa] flex items-center justify-center text-[#0056b3] shrink-0"><item.icon size={14} /></div>
                    <div className="text-left">
                      <p className="text-[12px] font-bold text-ink">{item.title}</p>
                      <p className="text-[10px] text-slate-text">{item.desc}</p>
                    </div>
                    <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#0056b3]"></div>
                  </div>
                ))}
              </div>

              {/* Center: Logo */}
              <div className="relative z-20 w-28 h-28 bg-white rounded-3xl shadow-xl border border-line flex flex-col items-center justify-center shrink-0">
                <div className="w-12 h-12 bg-brand rounded-xl flex items-center justify-center text-white font-bold text-2xl mb-1">h3</div>
                <p className="text-[8px] text-slate-text uppercase tracking-widest">One team</p>
                <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#0056b3]"></div>
                <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#0056b3]"></div>
              </div>

              {/* Right Side: Products we run */}
              <div className="w-full md:w-[35%] space-y-4 relative z-10">
                <p className="text-[9px] font-bold tracking-widest text-slate-text uppercase text-left mb-3">Products we run</p>
                {[
                  { title: "Textify", desc: "One inbox for every conversation", icon: MessageSquare, bg: 'bg-orange-500' },
                  { title: "Cloud Call", desc: "Business phone system in the cloud", icon: Globe, bg: 'bg-blue-500' },
                  { title: "ISP Boost", desc: "RADIUS and billing platform for ISPs", icon: Cloud, bg: 'bg-indigo-500' },
                  { title: "25+ Shopify apps", desc: "On the Shopify App Store", icon: ShoppingCart, bg: 'bg-black' },
                ].map((item, i) => (
                  <div key={i} className="bg-white border border-line rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm relative">
                    <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#0056b3]"></div>
                    <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center text-white shrink-0`}><item.icon size={14} /></div>
                    <div className="text-left">
                      <p className="text-[12px] font-bold text-ink">{item.title}</p>
                      <p className="text-[10px] text-slate-text">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" style={{ strokeWidth: 1.5 }}>
              <line x1="35%" y1="25%" x2="43%" y2="50%" stroke="#0056b3" strokeDasharray="4 4" opacity="0.3" />
              <line x1="35%" y1="42%" x2="43%" y2="50%" stroke="#0056b3" strokeDasharray="4 4" opacity="0.3" />
              <line x1="35%" y1="58%" x2="43%" y2="50%" stroke="#0056b3" strokeDasharray="4 4" opacity="0.3" />
              <line x1="35%" y1="75%" x2="43%" y2="50%" stroke="#0056b3" strokeDasharray="4 4" opacity="0.3" />
              <line x1="57%" y1="50%" x2="65%" y2="25%" stroke="#0056b3" strokeDasharray="4 4" opacity="0.3" />
              <line x1="57%" y1="50%" x2="65%" y2="42%" stroke="#0056b3" strokeDasharray="4 4" opacity="0.3" />
              <line x1="57%" y1="50%" x2="65%" y2="58%" stroke="#0056b3" strokeDasharray="4 4" opacity="0.3" />
              <line x1="57%" y1="50%" x2="65%" y2="75%" stroke="#0056b3" strokeDasharray="4 4" opacity="0.3" />
            </svg>
          </div>

          {/* Numbers with Dividers */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-12 border-t border-line pt-8 max-w-4xl mx-auto">
            <div className="text-center border-r border-line px-4"><p className="text-3xl font-bold text-[#0056b3] mb-1">16+</p><p className="text-[11px] text-slate-text">Years in business</p></div>
            <div className="text-center border-r border-line px-4"><p className="text-3xl font-bold text-[#0056b3] mb-1">25+</p><p className="text-[11px] text-slate-text">Own Shopify apps</p></div>
            <div className="text-center border-r border-line px-4"><p className="text-3xl font-bold text-[#0056b3] mb-1">486+</p><p className="text-[11px] text-slate-text">Merchant reviews</p></div>
            <div className="text-center px-4"><p className="text-3xl font-bold text-[#0056b3] mb-1">4.9</p><p className="text-[11px] text-slate-text">Average app rating</p></div>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-8 mt-8 opacity-60">
             <span className="text-sm font-bold text-ink">Meta Business Partner</span>
             <span className="text-sm font-bold text-ink">Shopify Select Partner</span>
             <span className="text-sm font-bold text-ink">PSEB Registered</span>
             <span className="text-sm font-bold text-ink">P@SHA Member</span>
          </div>
          <p className="text-[11px] text-slate-text mt-4">Our clients are based in the United States, UK, Canada, Europe, the Gulf, Australia, and Pakistan.</p>
        </div>
      </section>

      {/* 5. SERVICES */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What we do</span></div>
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight mb-4">
              <span className="text-[#0056b3]">Everything your business needs,</span> <br/> <span className="text-brand">all under one roof.</span>
            </h2>
            <p className="text-[15px] text-slate-text max-w-2xl mx-auto">From custom builds and Shopify stores to ready-made software and dedicated teams — every service comes with setup, integrations, training, and ongoing support.</p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {['Development', 'Shopify', 'Products', 'Dedicated teams', 'Partner & earn'].map((tab, i) => (
              <button key={i} className={`px-4 py-2 rounded-full text-[12px] font-semibold border ${i === 0 ? 'bg-brand text-white border-brand' : 'bg-white text-slate-text border-line hover:bg-[#e6f0fa]'}`}>{tab}</button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
             <div className="md:col-span-4 bg-white border border-line rounded-2xl p-6">
                <div className="w-10 h-10 rounded-xl bg-[#e6f0fa] flex items-center justify-center mb-4"><Code size={20} className="text-[#0056b3]" /></div>
                <h3 className="text-xl font-bold text-ink mb-2">Websites, apps <br/> and software built <br/> around your business</h3>
                <p className="text-[13px] text-slate-text mb-6">We handle the planning, design, build, and launch — then connect everything to your systems, train your team, and keep improving it over time.</p>
                <Link to="/services" className="bg-brand text-white px-5 py-2 rounded-full text-[12px] font-bold flex items-center gap-2 w-fit">All services <ArrowRight size={14}/></Link>
             </div>
             
             <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
               {[
                 { title: "Shopify Development", desc: "Stores, Shopify Plus, apps and migrations", icon: ShoppingCart },
                 { title: "Website Solutions", desc: "Modern, fast and SEO-ready websites", icon: Monitor },
                 { title: "Web App Development", desc: "SaaS products, portals and dashboards", icon: Layers },
                 { title: "Mobile App Development", desc: "iOS and Android apps from one codebase", icon: Smartphone },
                 { title: "E-Commerce", desc: "Online stores that sell and scale", icon: ShoppingCart },
                 { title: "ERP Solutions", desc: "Custom ERPs built around how you work", icon: Settings },
                 { title: "Creative Services", desc: "Brand, UI/UX and visuals that stand out", icon: PenTool },
                 { title: "Digital Marketing", desc: "SEO, Google Ads and Meta Ads", icon: Megaphone },
                 { title: "Cloud Services", desc: "Secure, scalable hosting and DevOps", icon: Cloud },
                 { title: "Voice Services", desc: "Cloud calling, IVR and robo calls", icon: Phone },
               ].map((item, i) => (
                 <div key={i} className="bg-white border border-line rounded-xl p-4 hover:shadow-md transition-shadow">
                   <div className="w-8 h-8 rounded-lg bg-[#e6f0fa] flex items-center justify-center mb-3"><item.icon size={16} className="text-[#0056b3]" /></div>
                   <h4 className="text-[13px] font-bold text-ink mb-1">{item.title}</h4>
                   <p className="text-[11px] text-slate-text leading-snug">{item.desc}</p>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* 6. HOW WE DELIVER (Process) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">How we deliver</span></div>
          <h2 className="text-3xl md:text-5xl font-semibold leading-tight mb-4">
            <span className="text-[#0056b3]">A complete solution,</span> <br/> not just software.
          </h2>
          <p className="text-[15px] text-slate-text max-w-2xl mx-auto mb-16">Whether it’s a brand-new build or setting up one of our products, we handle the whole job — from planning and building to connecting your tools, training your team, and supporting you along the way.</p>

          <div className="relative flex flex-col md:flex-row justify-between items-start gap-8 md:gap-4 mb-20">
            <div className="hidden md:block absolute top-[28px] left-[5%] right-[5%] h-[2px] bg-line z-0"></div>
            {[
              { num: "01", title: "Understand your business", desc: "How you sell, serve and work today.", icon: Search },
              { num: "02", title: "Plan the solution", desc: "Written scope, timeline and free quote.", icon: FileText },
              { num: "03", title: "Build or set up", desc: "Custom build, or our software set up for you.", icon: Code },
              { num: "04", title: "Connect your tools", desc: "Your store, ads, CRM, phone and more.", icon: Plug },
              { num: "05", title: "Train your team", desc: "Hands-on training for every role.", icon: GraduationCap },
              { num: "06", title: "Support and grow", desc: "We stay with you after launch.", icon: Settings },
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center w-full md:w-1/6">
                <div className="w-14 h-14 rounded-full bg-white border border-line flex items-center justify-center mb-4 shadow-sm"><step.icon size={22} className="text-[#0056b3]" /></div>
                <span className="text-[10px] font-bold text-slate-text mb-1">{step.num}</span>
                <h4 className="text-sm font-bold text-ink mb-2 leading-tight">{step.title}</h4>
                <p className="text-xs text-slate-text leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <p className="text-xs font-bold tracking-widest text-slate-text uppercase mb-6">We connect to the tools you already use</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: "Shopify", icon: "🛍️" }, { name: "WooCommerce", icon: "🛒" }, { name: "WordPress", icon: "🌐" },
                { name: "Facebook", icon: "📘" }, { name: "Instagram", icon: "📸" }, { name: "WhatsApp", icon: "💬" },
                { name: "Google", icon: "🔍" }, { name: "Zoho", icon: "📊" }, { name: "Hubspot", icon: "🧲" }, { name: "Your own systems by API", icon: "⚙️" },
              ].map((tool, i) => (
                <div key={i} className="flex items-center gap-2 bg-white border border-line px-4 py-2 rounded-full shadow-sm hover:border-[#0056b3] transition-colors cursor-default">
                  <span className="text-lg">{tool.icon}</span><span className="text-sm font-medium text-ink">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGIES */}
      <section className="py-12 bg-[#f8fafc] border-y border-line text-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <p className="text-xs font-bold tracking-widest text-slate-text uppercase mb-8">Technologies we work with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Shopify', 'React', 'Next.js', 'Laravel', 'Node.js', 'Flutter', 'WordPress', 'WooCommerce', 'TypeScript', 'PHP', 'Vue.js', 'Tailwind CSS', 'Figma', 'Firebase', 'Google Cloud', 'Docker', 'MySQL', 'PostgreSQL', 'Stripe', 'Meta', 'Veris'].map((tech, i) => (
              <span key={i} className="bg-white border border-line px-4 py-1.5 rounded-full text-[12px] font-medium text-ink shadow-sm flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-200"></div> {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TWO WAYS TO WORK */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">How to work with us</span></div>
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight mb-4">
              <span className="text-[#0056b3]">Two ways to work</span> with <span className="text-brand">Wixerp</span>
            </h2>
            <p className="text-[15px] text-slate-text max-w-2xl mx-auto">Hand us the whole solution, add our people to your team, or do both.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white border border-line rounded-3xl p-8 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#e6f0fa] flex items-center justify-center mb-6"><Target size={20} className="text-[#0056b3]" /></div>
              <h3 className="text-2xl font-bold text-ink mb-3">Get a complete solution</h3>
              <p className="text-[14px] text-slate-text mb-6">Tell us your goal. We’ll plan it, build or set it up, connect your tools, train your team, and support it all.</p>
              <ul className="space-y-3 mb-8">
                {['Written scope and free quote before work starts', 'Dedicated project manager', 'Integrations with the tools you already use', 'Team training and support after launch'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-[13px] text-slate-text"><CheckCircle size={14} className="text-brand" /> {item}</li>
                ))}
              </ul>
              <Link to="/contact-us" className="bg-brand text-white px-6 py-2.5 rounded-full text-[13px] font-bold flex items-center gap-2 w-fit hover:bg-brand-hover transition-colors">Get a free consultation <ArrowRight size={14} /></Link>
            </div>
            
            <div className="bg-[#e6f0fa] border border-[#0056b3]/20 rounded-3xl p-8 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-6"><Users size={20} className="text-[#0056b3]" /></div>
              <h3 className="text-2xl font-bold text-ink mb-3">Add experts to your team</h3>
              <p className="text-[14px] text-slate-text mb-6">Experts for any of our services join your team full time and work on your roadmap.</p>
              <ul className="space-y-3 mb-8">
                {['Web, app, ecommerce, ERP, cloud, design, marketing and voice experts', 'They work in your tools and follow your process', 'We handle hiring, payroll and equipment', 'Scale the team up or down as you need'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-[13px] text-slate-text"><CheckCircle size={14} className="text-brand" /> {item}</li>
                ))}
              </ul>
              <Link to="/contact-us" className="bg-white border border-line text-ink px-6 py-2.5 rounded-full text-[13px] font-bold flex items-center gap-2 w-fit hover:bg-mist transition-colors">Hire a dedicated team <ArrowRight size={14} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CLIENTS */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Clients and projects</span></div>
              <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-4">
                <span className="text-[#0056b3]">Brands we've</span> built for.
              </h2>
              <p className="text-[14px] text-slate-text">Some of the brands that trust Wixerp with their stores, apps and integrations.</p>
            </div>
            <Link to="#" className="bg-white border border-line px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors flex items-center gap-2 w-fit">All case studies <ArrowRight size={16} /></Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
             {[
               { name: "EarthlySoul Elements", desc: "Custom Shopify product...", logo: "🌍" },
               { name: "ZENVY", desc: "WhatsApp order confirmation with...", logo: "Z" },
               { name: "Snaaplet", desc: "COD confirmation with Textify", logo: "S" },
               { name: "RONIN", desc: "Automated COD order...", logo: "R" },
               { name: "K-Linen", desc: "Robo call + WhatsApp...", logo: "K" },
               { name: "LAAM", desc: "Shopify app & order notifications", logo: "L" },
               { name: "ALDO", desc: "Systems integration", logo: "A" },
               { name: "Shomi", desc: "Custom apps & integrations", logo: "S" },
               { name: "Zubaidas", desc: "Ecommerce store", logo: "Z" },
             ].map((item, i) => (
               <div key={i} className="bg-white border border-line rounded-2xl p-5 hover:shadow-md transition-shadow cursor-pointer group">
                 <div className="flex items-center gap-4 mb-3">
                   <div className="w-10 h-10 rounded-full bg-mist flex items-center justify-center font-bold text-slate-text shrink-0 border border-line">{item.logo}</div>
                   <h4 className="text-[14px] font-bold text-ink">{item.name}</h4>
                 </div>
                 <div className="flex justify-between items-end"><p className="text-[12px] text-slate-text leading-snug">{item.desc}</p><ArrowRight size={14} className="text-brand opacity-0 group-hover:opacity-100 transition-opacity shrink-0" /></div>
               </div>
             ))}
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50 pt-4 border-t border-line">
            <span className="text-[10px] font-bold text-slate-text uppercase tracking-widest mr-4">Also working with</span>
            {['WALKEAZE', 'SHAHZEB SAEED', 'Infantino', 'WALKEAZE', 'SHAHZEB SAEED'].map((brand, i) => (
              <span key={i} className="text-lg font-bold text-ink">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CLIENT REVIEWS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Client Reviews</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold mb-3">
            <span className="text-[#0056b3]">What our clients</span> say.
          </h2>
          <p className="text-[13px] text-slate-text mb-10">Verified 5-star reviews from clients on our Shopify Partner Directory profile.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { text: '"Working with H3 Technologies was a great experience from start to finish. They took the time to understand exactly what I needed, communicated clearly throughout, and delivered a polished, professional result that exceeded my expectations."', author: "EarthlySoul Elements", location: "United States" },
              { text: '"This has been a great experience. ... The communication has been excellent. I love every aspect of the work that has been done to my site. I will be using them again."', author: "Fusion Gourmet LLC", location: "United States" },
              { text: '"They have great services with KYC and Robocall confirmation on top of the list. It has greatly helped in our order confirmation which used to be a hassle before but with H3, it\'s been quite smooth."', author: "ALDO", location: "Pakistan" },
            ].map((review, i) => (
              <div key={i} className="bg-[#f8fafc] border border-line rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-3">{[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-yellow-400 text-yellow-400" />)}</div>
                  <p className="text-[14px] text-ink leading-relaxed mb-6">{review.text}</p>
                </div>
                <div className="border-t border-line pt-4"><p className="text-[13px] font-bold text-ink">{review.author} <span className="text-slate-text font-normal">- {review.location}</span></p></div>
              </div>
            ))}
          </div>
          <div className="mt-8"><Link to="#" className="border border-line bg-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors inline-flex items-center gap-2"><CheckCircle size={16} className="text-green-500"/> All reviews on Shopify Partner Directory <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      {/* 11. BLOGS */}
      <section className="py-20 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-10">
            <div><div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">From our blog</span></div><h2 className="text-3xl md:text-4xl font-semibold leading-tight"><span className="text-[#0056b3]">Guides from the team</span> <br/> behind our products.</h2></div>
            <Link to="/blogs" className="text-[14px] font-semibold text-brand flex items-center gap-1 hover:underline">All articles <ArrowRight size={14} /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { 
                title: "How much does it cost to build a mobile app in 2026? (US and UK prices)", 
                desc: "A simple app costs about $5k to $50k in the US and £15k to £30k in the UK; medium and complex apps cost far more. Here is what drives...", 
                date: "Nov 21, 2026", 
                read: "7 min read",
                image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop"
              },
              { 
                title: "WhatsApp AI agent for business: how it answers customers 24/7 (and when it hands over to your team)", 
                desc: "An AI agent answers your customers on WhatsApp in seconds, day and night, from your own products and policies. Here is what it does...", 
                date: "Nov 21, 2026", 
                read: "8 min read",
                image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600&h=400&fit=crop"
              },
              { 
                title: "WhatsApp Business API pricing in 2026: what you actually pay (and how to pay less)", 
                desc: "WhatsApp API is billed per delivered message, by message type and the receiver's country. Here is what is free, what changed in October...", 
                date: "Nov 21, 2026", 
                read: "8 min read",
                image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
              },
            ].map((blog, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-shadow group">
                <div className="h-40 overflow-hidden">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <p className="text-[11px] text-slate-text mb-2">{blog.date} · {blog.read}</p>
                    <h3 className="text-[16px] font-bold text-ink mb-2 leading-tight group-hover:text-brand transition-colors">{blog.title}</h3>
                    <p className="text-[13px] text-slate-text leading-relaxed mb-4">{blog.desc}</p>
                  </div>
                  <Link to="/blogs" className="text-[13px] font-semibold text-brand flex items-center gap-1 hover:underline">Read article <ArrowRight size={14} /></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CTA (Split Green/Blue) */}
      <section className="py-20 px-4 md:px-8 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Side: Green */}
          <div className="bg-brand p-10 md:p-16 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready for a development partner you can rely on?
            </h2>
            <p className="text-white/90 text-lg leading-relaxed mb-6">
              Tell us a bit about your project, and we’ll come back with next steps and a free quote. No pressure, just a clear plan.
            </p>
            <Link to="/contact-us" className="bg-white text-brand px-6 py-3 rounded-full font-semibold flex items-center gap-2 w-fit hover:bg-gray-50 transition-colors">
              Get a free consultation <ArrowRight size={18} />
            </Link>
          </div>

          {/* Right Side: Blue */}
          <div className="bg-[#0056b3] p-10 md:p-16 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-white mb-4">Prefer to talk first?</h3>
            <p className="text-white/90 text-[15px] leading-relaxed mb-6">
              Drop us an email or give us a call. We’re happy to answer your questions and see if we’re a good fit.
            </p>
            <div className="flex flex-col gap-3">
              <a href="mailto:info@wixerp.com" className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/30 transition-colors">
                <Mail size={16} /> info@wixerp.com
              </a>
              <a href="tel:+922138661018" className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/30 transition-colors">
                <Phone size={16} /> +92 21 3866 1018
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}