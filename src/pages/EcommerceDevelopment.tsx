import { Helmet } from 'react-helmet-async';
import { ArrowRight, Mail, Phone, CheckCircle, FileText, Code, GraduationCap, Settings, ShoppingCart, Monitor, Layers, ExternalLink, Plus, X, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

// DATA
const services = [
  { num: "01", title: "Shopify stores", desc: "Our first choice for most brands: fast to launch, secure and easy to manage." },
  { num: "02", title: "WooCommerce stores", desc: "Flexible stores on WordPress when you need full control of content and hosting." },
  { num: "03", title: "Custom ecommerce", desc: "Marketplaces, B2B ordering portals and subscription platforms built to your rules." },
  { num: "04", title: "Payments and shipping", desc: "Local and international gateways, courier integrations and live shipping rates." },
  { num: "05", title: "Catalog and data", desc: "Bulk product imports, variants, filters and feeds for Google Shopping and Meta." },
  { num: "06", title: "Order automation", desc: "WhatsApp, SMS and email order updates, using the same tools our own apps run on." },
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

const tools = ["Shopify", "WooCommerce", "Laravel", "Next.js", "Stripe", "PayPal", "Google Merchant Center"];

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
  { q: "Shopify or WooCommerce?", a: "Shopify for most brands that want speed and less maintenance. WooCommerce when you need full control or already run WordPress. We explain the trade-offs for your case." },
  { q: "Can you connect my store to my courier or ERP?", a: "Yes, we integrate with local and international courier services, payment gateways and ERP systems to automate your order flow." },
];

export default function EcommerceDevelopment() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Helmet>
        <title>Ecommerce Website Development | Stores Built to Sell | H3 Technologies</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] py-16 md:py-24 border-b border-line">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-brand"></div>
                <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Ecommerce Development</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.1] mb-5 tracking-tight">
                Ecommerce website <br className="hidden md:block"/> development: stores <br className="hidden md:block"/> built to sell from day one
              </h1>
              <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-lg">
                From a first online store to a high-volume catalog with thousands of products, we build ecommerce sites that are easy to buy from and easy to run. We pick the platform that fits your business, not the one we prefer.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <Link to="#consultation-form" className="bg-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-brand-hover transition-colors">
                  Get a free consultation <ArrowRight size={16} />
                </Link>
                <Link to="#" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
                  See our work
                </Link>
              </div>
            </div>

                       {/* Right Mockup (Exact Square Shape Layout) */}
            <div className="relative hidden lg:block">
              <div className="bg-white border border-line rounded-2xl shadow-xl p-5 relative w-full max-w-[450px] ml-auto">
                
                {/* Floating Badge 1 */}
                <div className="absolute -top-3 left-6 bg-white border border-line rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-sm z-10">
                  <Store size={12} className="text-brand" />
                  <span className="text-[11px] font-semibold text-ink">Payments and shipping</span>
                </div>

                {/* Browser Header */}
                <div className="flex items-center gap-3 mb-5 border-b border-line pb-3">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 bg-[#f8fafc] border border-line rounded-md text-center py-1">
                    <span className="text-[10px] text-slate-text">yourstore.com</span>
                  </div>
                </div>

                {/* Main Grid Area */}
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Left Side: Products (Squares) */}
                  <div className="space-y-4">
                    {/* Product 1 */}
                    <div className="bg-[#f8fafc] border border-line rounded-xl p-3 flex flex-col justify-between h-[110px]">
                      <div className="w-full h-10 bg-[#fef3c7] rounded-md mb-2"></div>
                      <div>
                        <p className="text-[11px] font-bold text-ink">Linen shirt</p>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-[10px] text-slate-text">$48</span>
                          <span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">x2</span>
                        </div>
                      </div>
                    </div>
                    {/* Product 2 */}
                    <div className="bg-[#f8fafc] border border-line rounded-xl p-3 flex flex-col justify-between h-[110px]">
                      <div className="w-full h-10 bg-[#fef3c7] rounded-md mb-2"></div>
                      <div>
                        <p className="text-[11px] font-bold text-ink">Canvas tote</p>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-[10px] text-slate-text">$32</span>
                          <span className="text-[9px] bg-brand text-white px-1.5 py-0.5 rounded font-bold">x1</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Checkout Box */}
                  <div className="bg-white border border-line rounded-xl p-3 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-bold text-ink uppercase tracking-wider mb-3">Checkout</p>
                      
                      <div className="space-y-2 text-[10px]">
                        <div className="flex items-center justify-between border border-line rounded-md p-1.5">
                          <div className="flex flex-col">
                            <span className="font-semibold text-ink">Linen shirt</span>
                            <span className="text-[9px] text-slate-text">Qty 1</span>
                          </div>
                          <span className="font-bold text-ink">$48</span>
                        </div>
                        
                        <div className="flex justify-between items-center pt-1">
                          <span className="text-slate-text">Shipping</span>
                          <span className="font-medium text-ink">Free</span>
                        </div>
                        
                        <div className="flex justify-between items-center border-t border-line pt-2 mt-1">
                          <span className="font-bold text-ink text-[11px]">Total</span>
                          <span className="font-bold text-ink">$48.00</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex gap-1.5 mb-2 mt-4">
                        <div className="flex-1 bg-[#f8fafc] border border-line rounded text-[9px] font-medium text-center py-1.5">Card</div>
                        <div className="flex-1 bg-[#f8fafc] border border-line rounded text-[9px] font-medium text-center py-1.5">Wallet</div>
                      </div>
                      <button className="w-full bg-brand text-white text-[10px] py-2 rounded-md font-bold">Place order</button>
                    </div>
                  </div>

                </div>

                {/* Floating Badge 2 */}
                <div className="absolute -bottom-3 right-6 bg-white border border-line rounded-full px-3 py-1.5 shadow-sm flex items-center gap-1.5 z-10">
                  <CheckCircle size={12} className="text-green-500" />
                  <span className="text-[11px] font-semibold text-ink">Order updates</span>
                </div>

              </div>
            </div>
          </div>

          {/* Consultation Form */}
          <div id="consultation-form" className="bg-white rounded-3xl border border-line p-6 md:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 shadow-sm mt-16">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Free Consultation</span></div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-4">Get a free consultation for ecommerce development</h2>
              <p className="text-slate-text leading-relaxed mb-8">Tell us a little about your project. We will get back to you with questions, a timeline and a free quote.</p>
              <div className="space-y-3 text-sm text-slate-text">
                <p className="flex items-center gap-2"><Mail size={16} className="text-brand"/> info@h3techs.com</p>
                <p className="flex items-center gap-2"><Phone size={16} className="text-brand"/> +1 (346) 771-4288 (US)</p>
              </div>
            </div>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Full name</label><input type="text" placeholder="Jane Smith" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Work email</label><input type="email" placeholder="jane@company.com" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Phone or WhatsApp</label><input type="text" placeholder="+1 555 123 4567" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Country</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white text-slate-text"><option>Select your country</option><option>United States</option><option>Pakistan</option></select></div>
              </div>
              <div className="flex items-center gap-2 bg-brand-light px-4 py-3 rounded-lg border border-brand/20"><CheckCircle size={16} className="text-brand shrink-0" /><span className="text-[13px] font-medium text-ink">Your enquiry: Ecommerce Development</span></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Budget (optional)</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white text-slate-text"><option>Select a budget range</option><option>$5,000 - $10,000</option><option>$10,000+</option></select></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Tell us what you need</label><textarea rows={3} placeholder="A few lines about what you need for Ecommerce Development." className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand resize-none"></textarea></div>
              <div className="flex items-center justify-between pt-2"><p className="text-[11px] text-slate-text">Your details stay private.</p><button type="button" className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-hover transition-colors">Send request</button></div>
            </form>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE OFFER */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What we offer</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">Ecommerce Development services</h2>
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

      {/* 3. EVERY PROJECT INCLUDES */}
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

      {/* 4. HOW WE WORK & TOOLS */}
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

      {/* 5. RECENT WORK */}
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

      {/* 6. FAQ & RELATED */}
      <section className="py-16 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">FAQ</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight">Ecommerce Development: common questions</h2>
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
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h3 className="text-[15px] font-bold text-ink mb-4">Related services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Shopify Development", desc: "New stores, redesigns, migrations and...", icon: ShoppingCart },
              { title: "Custom Website Design", desc: "Fast, SEO-ready business websites...", icon: Monitor },
              { title: "Web App Development", desc: "SaaS products, portals and dashboard...", icon: Layers },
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