import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, PhoneCall, Users, BarChart3, Settings, Play, CheckCircle, Mic, Headphones, Clock, Zap, LayoutDashboard, List, MessageSquare, Search, Bell, GitBranch } from 'lucide-react';

export default function CloudCall() {
  return (
    <>
      <Helmet>
        <title>Cloud Call: Cloud Phone System & Call Center | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] pt-16 pb-0 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-line px-4 py-1.5 rounded-full mb-6 shadow-sm">
            <Phone size={14} className="text-brand" />
            <span className="text-[12px] font-semibold text-ink">Cloud Call - Cloud Phone System</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-semibold text-ink leading-[1.1] mb-6 tracking-tight">
            Your whole call center, <br className="hidden md:block"/> <span className="text-brand">in the browser.</span>
          </h1>
          
          <p className="text-[16px] md:text-[18px] text-slate-text leading-relaxed max-w-2xl mx-auto mb-8">
            Make and receive calls, manage your team, and track performance from one dashboard. No hardware, no complex setup. We get your team up and running in minutes.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <Link to="#consultation-form" className="bg-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-brand-hover transition-colors">
              Book a free setup call <ArrowRight size={16} />
            </Link>
            <Link to="#" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors flex items-center gap-2">
              See how it works <Play size={16} />
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-[13px] font-medium text-slate-text mb-12">
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-500"/> No hardware required</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-500"/> Works on mobile & desktop</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-500"/> Set up in 5 minutes</span>
          </div>
        </div>

        {/* 2. DASHBOARD MOCKUP (Call Center View) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-white border border-line rounded-t-3xl shadow-2xl overflow-hidden border-b-0">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-line px-4 py-3 bg-[#f8fafc]">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-blue-500 rounded text-white flex items-center justify-center text-xs font-bold"><Phone size={12} /></div>
                  <span className="text-[13px] font-bold text-ink">Cloud Call</span>
                </div>
                <div className="h-4 w-px bg-line"></div>
                <div className="flex items-center gap-2 text-[12px] text-slate-text">
                  <span>Live Agent Dashboard</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <input type="text" placeholder="Search number..." className="w-48 border border-line rounded-md pl-3 pr-8 py-1.5 text-[11px] bg-white focus:outline-none" />
                  <Search size={12} className="absolute right-2 top-2 text-slate-text" />
                </div>
                <Bell size={16} className="text-slate-text" />
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold">JD</div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="flex h-[500px]">
              
              {/* Sidebar */}
              <div className="w-[200px] border-r border-line bg-white py-4 flex flex-col gap-1 shrink-0">
                <div className="px-4 text-[10px] font-bold text-slate-text uppercase mb-2">Call Center</div>
                {[
                  { name: 'Dashboard', icon: LayoutDashboard, active: true },
                  { name: 'Live Calls', icon: PhoneCall, badge: '3' },
                  { name: 'History', icon: List },
                  { name: 'Contacts', icon: Users },
                  { name: 'Messages', icon: MessageSquare },
                  { name: 'Analytics', icon: BarChart3 },
                  { name: 'Settings', icon: Settings },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center justify-between px-4 py-2 text-[12px] cursor-pointer ${item.active ? 'bg-brand-light text-brand border-r-2 border-brand font-semibold' : 'text-slate-text hover:bg-mist'}`}>
                    <div className="flex items-center gap-2"><item.icon size={14} /> {item.name}</div>
                    {item.badge && <span className="bg-red-100 text-red-600 text-[9px] px-1.5 rounded-full font-bold">{item.badge}</span>}
                  </div>
                ))}
              </div>

              {/* Main Panel */}
              <div className="flex-1 bg-[#f8fafc] p-6 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {/* Agent Stats */}
                  <div className="bg-white border border-line rounded-xl p-4 shadow-sm">
                    <p className="text-[11px] text-slate-text mb-1 flex items-center gap-1"><Headphones size={12}/> Active Agents</p>
                    <p className="text-2xl font-bold text-ink mb-2">12</p>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div><span className="text-[10px] text-slate-text">8 Online</span>
                      <div className="w-2 h-2 rounded-full bg-yellow-500 ml-2"></div><span className="text-[10px] text-slate-text">3 Busy</span>
                    </div>
                  </div>
                  {/* Call Stats */}
                  <div className="bg-white border border-line rounded-xl p-4 shadow-sm">
                    <p className="text-[11px] text-slate-text mb-1 flex items-center gap-1"><PhoneCall size={12}/> Today's Calls</p>
                    <p className="text-2xl font-bold text-ink mb-2">248</p>
                    <p className="text-[10px] text-green-600 bg-green-50 inline-block px-1.5 rounded">+15% vs yesterday</p>
                  </div>
                  {/* Wait Time */}
                  <div className="bg-white border border-line rounded-xl p-4 shadow-sm">
                    <p className="text-[11px] text-slate-text mb-1 flex items-center gap-1"><Clock size={12}/> Avg Wait Time</p>
                    <p className="text-2xl font-bold text-ink mb-2">1m 12s</p>
                    <p className="text-[10px] text-green-600 bg-green-50 inline-block px-1.5 rounded">Target: &lt; 2m</p>
                  </div>
                </div>

                {/* Live Calls Table */}
                <div className="bg-white border border-line rounded-xl shadow-sm overflow-hidden mb-6">
                  <div className="px-4 py-3 border-b border-line flex justify-between items-center">
                    <p className="text-[12px] font-bold text-ink">Live Calls</p>
                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">3 Active</span>
                  </div>
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-[#f8fafc] text-slate-text border-b border-line">
                      <tr><th className="px-4 py-2 font-medium">Caller</th><th className="px-4 py-2 font-medium">Agent</th><th className="px-4 py-2 font-medium">Duration</th><th className="px-4 py-2 font-medium">Status</th></tr>
                    </thead>
                    <tbody>
                      {[
                        { caller: '+1 (555) 019-2834', agent: 'Sarah J.', duration: '04:12', status: 'Talking' },
                        { caller: '+1 (555) 882-1102', agent: 'Mike T.', duration: '01:45', status: 'Talking' },
                        { caller: '+92 300 1234567', agent: 'Unassigned', duration: '00:32', status: 'Ringing' },
                      ].map((call, i) => (
                        <tr key={i} className="border-b border-line last:border-0 hover:bg-mist">
                          <td className="px-4 py-2 font-medium text-ink">{call.caller}</td>
                          <td className="px-4 py-2 text-slate-text">{call.agent}</td>
                          <td className="px-4 py-2 text-slate-text">{call.duration}</td>
                          <td className="px-4 py-2">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${call.status === 'Talking' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{call.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Agent List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white border border-line rounded-xl p-4 shadow-sm">
                    <p className="text-[12px] font-bold text-ink mb-3">Agent Status</p>
                    <div className="space-y-2">
                      {[{ name: 'Sarah J.', status: 'On Call', color: 'bg-green-500' }, { name: 'Mike T.', status: 'On Call', color: 'bg-green-500' }, { name: 'David R.', status: 'Available', color: 'bg-blue-500' }, { name: 'Emma W.', status: 'Break', color: 'bg-yellow-500' }].map((agent, i) => (
                        <div key={i} className="flex items-center justify-between text-[11px]">
                          <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-mist flex items-center justify-center text-[9px] font-bold text-slate-text">{agent.name.charAt(0)}</div><span className="font-medium text-ink">{agent.name}</span></div>
                          <div className="flex items-center gap-1"><div className={`w-1.5 h-1.5 rounded-full ${agent.color}`}></div><span className="text-slate-text">{agent.status}</span></div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white border border-line rounded-xl p-4 shadow-sm flex flex-col justify-center items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-brand-light text-brand flex items-center justify-center mb-2"><Mic size={20} /></div>
                    <p className="text-[12px] font-bold text-ink">Call Recording</p>
                    <p className="text-[10px] text-slate-text mt-1">All calls are recorded for quality.</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURES SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Features</span></div>
            <h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight">Everything you need <br/> to run a call center</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Browser-based Calling", desc: "Make and receive calls directly from your Chrome or Safari browser. No desk phones.", icon: PhoneCall },
              { title: "Smart IVR", desc: "Build multi-level IVR menus to route calls to the right department or agent automatically.", icon: GitBranch },
              { title: "Call Recording", desc: "Record every call for training, quality assurance, and compliance purposes.", icon: Mic },
              { title: "Agent Management", desc: "Monitor agent status (Available, Busy, Break) in real-time and manage shifts.", icon: Users },
              { title: "Detailed Analytics", desc: "Track call volume, wait times, agent performance, and customer satisfaction scores.", icon: BarChart3 },
              { title: "CRM Integration", desc: "Connect with your CRM to see customer details and call history right on your screen.", icon: Zap },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center mb-4"><item.icon size={20} className="text-brand" /></div>
                <h3 className="text-[16px] font-bold text-ink mb-2">{item.title}</h3>
                <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONSULTATION FORM (Optional) */}
      <section id="consultation-form" className="py-20 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Free Setup Call</span></div>
            <h2 className="text-3xl md:text-5xl font-bold text-ink leading-tight mb-6">Tell us how you talk to customers today</h2>
            <ul className="space-y-3 mb-8">
              {["A walkthrough on your own channels", "A setup plan for your number and flows", "No commitment"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-[15px] text-slate-text"><CheckCircle size={18} className="text-green-500 shrink-0" /> {item}</li>
              ))}
            </ul>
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
              <div className="flex items-center gap-2 bg-brand-light px-4 py-3 rounded-lg border border-brand/20"><CheckCircle size={16} className="text-brand shrink-0" /><span className="text-[13px] font-medium text-ink">Your enquiry: Cloud Call</span></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Tell us what you need</label><textarea rows={3} placeholder="A few lines about what you need." className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand resize-none"></textarea></div>
              <div className="flex items-center justify-between pt-2"><p className="text-[11px] text-slate-text">Your details stay private.</p><button type="button" className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-hover transition-colors">Send request</button></div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}