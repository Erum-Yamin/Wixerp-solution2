import { Search, FileText, Code, Plug, GraduationCap, Settings } from 'lucide-react';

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

export default function Process() {
  return (
    <section className="bg-[#f8fafc] py-20 border-y border-line">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        
        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-6 h-[2px] bg-brand"></div>
          <span className="text-xs font-bold tracking-widest text-slate-text uppercase">How we deliver</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight tracking-tight mb-6">
          A complete solution, <br className="hidden md:block"/> not just software
        </h2>
        <p className="text-lg text-slate-text max-w-3xl mx-auto mb-16">
          Whether we build something new or set up one of our products, you get the whole job done: planned, built, connected to your tools, with training and support.
        </p>

        {/* Steps Timeline */}
        <div className="relative flex flex-col md:flex-row justify-between items-start gap-8 md:gap-4 mb-20">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden md:block absolute top-[28px] left-[5%] right-[5%] h-[2px] bg-line z-0"></div>

          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center w-full md:w-1/6">
              <div className="w-14 h-14 rounded-full bg-white border border-line flex items-center justify-center mb-4 shadow-sm">
                <step.icon size={22} className="text-brand" />
              </div>
              <span className="text-[10px] font-bold text-slate-text mb-1">{step.num}</span>
              <h4 className="text-sm font-bold text-ink mb-2 leading-tight">{step.title}</h4>
              <p className="text-xs text-slate-text leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Tools Section */}
        <div className="mt-16">
          <p className="text-xs font-bold tracking-widest text-slate-text uppercase mb-8">We connect to the tools you already use</p>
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
  );
}