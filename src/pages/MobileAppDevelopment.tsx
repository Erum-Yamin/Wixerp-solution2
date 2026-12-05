import { Helmet } from 'react-helmet-async';
import MobileAppHero from '../components/sections/MobileAppHero';
import { ArrowRight, ExternalLink, Plus, X, Monitor, ShoppingCart, Layers, FileText, Code, GraduationCap, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

// DATA
const services = [
  { num: "01", title: "Cross-platform apps", desc: "One Flutter or React Native codebase for iOS and Android, so you launch faster and spend less." },
  { num: "02", title: "App design", desc: "Clear screens and flows designed and tested before any code is written." },
  { num: "03", title: "Backend and APIs", desc: "Secure APIs, admin panels and push notifications to power your app." },
  { num: "04", title: "Store publishing", desc: "App Store and Google Play listings, screenshots, privacy forms and review handled for you." },
  { num: "05", title: "Companion apps", desc: "Mobile apps for your existing web platform, store or SaaS product." },
  { num: "06", title: "Updates and support", desc: "OS updates, crash monitoring and new features after launch." },
];

const inclusions = [
  { title: "Clear plan and quote", desc: "Written scope and timeline before work starts.", icon: FileText },
  { title: "Integrations included", desc: "Connected to the systems you already use.", icon: Code },
  { title: "Handover and training", desc: "Your team learns how to run and update it.", icon: GraduationCap },
  { title: "Support after launch", desc: "Fixes, improvements and growth, month after month.", icon: Settings },
];

const steps = [
  { num: "01", title: "Discover", desc: "A short call to understand your goals, users and deadline. You get a written scope and a fixed quote." },
  { num: "02", title: "Design", desc: "Wireframes and visual designs you review and approve before any code is written." },
  { num: "03", title: "Build", desc: "Development in short sprints with regular demos, so you always see progress and there are no surprises." },
  { num: "04", title: "Launch & grow", desc: "Testing, launch, training for your team, then support and improvements every month." },
];

const tools = ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Laravel", "Node.js"];

const works = [
  { name: "EarthlySoul Elements", desc: "Custom Shopify product...", logo: "🌍" },
  { name: "ZENVY", desc: "WhatsApp order confirmation with...", logo: "Z" },
  { name: "Snaaplet", desc: "COD confirmation with Textify", logo: "S" },
  { name: "RONIN", desc: "Automated COD order...", logo: "R" },
  { name: "K-Linen", desc: "Robo call + WhatsApp...", logo: "K" },
  { name: "LAAM", desc: "Shopify app & order notifications", logo: "L" },
  { name: "ALDO", desc: "Systems integration", logo: "A" },
  { name: "Shomi", desc: "Custom apps & integrations", logo: "S" },
  { name: "Zubaidas", desc: "Ecommerce store", logo: "Z" },
];

const faqs = [
  { q: "Do you build native or cross-platform?", a: "Mostly cross-platform with Flutter or React Native, which suits most business apps. We use native code where a feature needs it." },
  { q: "Will you publish the app for me?", a: "Yes, we handle the App Store and Google Play submission process, including screenshots, privacy forms and review." },
  { q: "How much does a mobile app cost?", a: "Costs depend on complexity. Read our guide: How much mobile app development costs in the US and UK. We provide a free quote after understanding your needs." },
];

export default function MobileAppDevelopment() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Helmet>
        <title>Mobile App Development Company | iOS & Android | H3 Technologies</title>
      </Helmet>

      <MobileAppHero />

      {/* 1. WHAT WE OFFER */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What we offer</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">Mobile App Development services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((item, i) => (
              <div key={i} className="border border-line rounded-2xl p-6 hover:shadow-md transition-shadow bg-white">
                <span className="text-brand text-[13px] font-bold block mb-3">{item.num}</span>
                <h3 className="text-[16px] font-bold text-ink mb-2">{item.title}</h3>
                <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EVERY PROJECT INCLUDES */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-[#eaf6fc] rounded-3xl p-8 md:p-12 border border-[#1c9ad4]/20">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Every project includes</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-8">More than code: a working solution</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {inclusions.map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 border border-line shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center mb-3"><item.icon size={20} className="text-brand" /></div>
                  <h4 className="text-[14px] font-bold text-ink mb-1.5">{item.title}</h4>
                  <p className="text-[12px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW WE WORK & TOOLS */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">How we work</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">From first call to launch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {steps.map((step, i) => (
              <div key={i} className="bg-[#f8fafc] border border-line rounded-2xl p-6 shadow-sm">
                <span className="text-brand text-[13px] font-bold block mb-3">{step.num}</span>
                <h3 className="text-[16px] font-bold text-ink mb-2">{step.title}</h3>
                <p className="text-[13px] text-slate-text leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div>
            <h4 className="text-[13px] font-bold text-ink mb-3">Tools and technology</h4>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool, i) => (<span key={i} className="bg-white border border-line px-4 py-1.5 rounded-full text-[12px] font-medium text-ink shadow-sm">{tool}</span>))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. RECENT WORK */}
      <section className="py-16 md:py-24 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Recent Work</span></div>
              <h2 className="text-3xl md:text-4xl font-semibold text-ink">Projects we've delivered</h2>
            </div>
            <Link to="#" className="bg-white border border-line px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors flex items-center gap-2 w-fit">All case studies <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {works.map((item, i) => (
              <div key={i} className="border border-line rounded-2xl p-5 hover:shadow-md transition-shadow bg-white cursor-pointer group">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-full bg-mist flex items-center justify-center font-bold text-slate-text shrink-0 border border-line">{item.logo}</div>
                  <h4 className="text-[14px] font-bold text-ink">{item.name}</h4>
                </div>
                <div className="flex justify-between items-end"><p className="text-[12px] text-slate-text leading-snug">{item.desc}</p><ExternalLink size={14} className="text-brand opacity-0 group-hover:opacity-100 transition-opacity shrink-0" /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ & RELATED */}
      <section className="py-16 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">FAQ</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight">Mobile App Development: common questions</h2>
          </div>
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-line pb-4">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex justify-between items-center text-left py-2 focus:outline-none">
                  <span className="text-[16px] font-semibold text-ink pr-4">{faq.q}</span>
                  <div className="w-6 h-6 rounded-full border border-line flex items-center justify-center shrink-0 bg-white">{openFaq === i ? <X size={14} className="text-slate-text" /> : <Plus size={14} className="text-slate-text" />}</div>
                </button>
                {openFaq === i && <p className="text-[14px] text-slate-text leading-relaxed pt-2 pr-10">{faq.a}</p>}
              </div>
            ))}
            <p className="text-[13px] text-slate-text pt-4">Planning your budget? Read <a href="#" className="text-brand hover:underline">How much mobile app development costs in the US and UK.</a></p>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h3 className="text-[15px] font-bold text-ink mb-4">Related services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Shopify Development", desc: "New stores, redesigns, migrations and...", icon: ShoppingCart },
              { title: "Custom Website Design", desc: "Fast, SEO-ready business websites...", icon: Monitor },
              { title: "Ecommerce Development", desc: "Online stores on Shopify, WooCommerce...", icon: Layers },
            ].map((item, i) => (
              <Link key={i} to="#" className="border border-line rounded-2xl p-4 flex items-center gap-3 hover:border-brand transition-colors bg-white group">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center shrink-0"><item.icon size={18} className="text-brand" /></div>
                <div className="min-w-0 flex-1"><h4 className="text-[14px] font-bold text-ink group-hover:text-brand">{item.title}</h4><p className="text-[12px] text-slate-text truncate">{item.desc}</p></div>
                <ArrowRight size={16} className="text-slate-text group-hover:text-brand shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}