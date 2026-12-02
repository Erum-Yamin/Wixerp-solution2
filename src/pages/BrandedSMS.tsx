import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, ShieldCheck, Zap, Bell, Users, User, ShoppingBag, ExternalLink, X, Plus, Phone, FileText, Code, Clock, Megaphone } from 'lucide-react';

export default function BrandedSMS() {
  const [activeTab, setActiveTab] = useState('Order verification');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const tabs = [
    { name: 'Order verification', icon: CheckCircle },
    { name: 'OTP verification', icon: ShieldCheck },
    { name: 'Alerts and reminders', icon: Bell },
    { name: 'Bulk campaigns', icon: Megaphone },
    { name: 'Personalized SMS', icon: User },
    { name: 'Cart recovery', icon: ShoppingBag },
    { name: 'Voice calls', icon: Phone },
  ];

  const industries = [
    { name: "Retail and online stores", icon: ShoppingBag, msg: "YOURBRAND: Your order #2041 has been dispatched. Track: yourbrand.pk/u/2041" },
    { name: "Banks and finance", icon: FileText, msg: "YOURBRAND: Rs.15,000 debited from A/C ****4521 on 24 Oct. Not you? Call 021-111-000-000." },
    { name: "Clinics and hospitals", icon: ShieldCheck, msg: "YOURBRAND: Your appointment with Dr. Sana is confirmed for Monday 11:00 am." },
    { name: "Schools and colleges", icon: Users, msg: "YOURBRAND: Dear parent, fee for November is due by 10 Nov. Thank you." },
    { name: "Internet providers", icon: Zap, msg: "YOURBRAND: Your package expires tomorrow. Recharge now to stay connected." },
    { name: "Travel and transport", icon: Clock, msg: "YOURBRAND: Booking KHI to ISB confirmed. Departure 28 Oct, 8:30 am, Seat 14A." },
  ];

  const integrations = [
    "Shopify", "WooCommerce", "Magento", "Zoho", "WHMCS", "SAS Radius", "DMA Radius Manager", "Zai PRO Manager"
  ];

  const faqs = [
    { q: "What is branded SMS?", a: "Your messages arrive with your business name as the sender, like YOURBRAND, instead of an unknown mobile number. Customers recognise you and trust the message." },
    { q: "How fast can I start?", a: "You can start sending today. Account activation is instant, and you can use a shared sender ID while your custom brand name is being approved." },
    { q: "Can I send OTPs?", a: "Yes, we provide high-priority routes for OTPs to ensure they are delivered instantly when your customers need them." },
    { q: "Does it work with my store or software?", a: "We have ready plugins for Shopify, WooCommerce, and major ISP billing systems. For anything else, you can use our simple REST API." },
    { q: "Can I send to a big list?", a: "Yes, our platform is built to handle bulk campaigns. You can upload a CSV or use the API to send to thousands of numbers at once." },
    { q: "Is it only for online stores?", a: "No. While ecommerce is a major use case, businesses like banks, schools, clinics, and ISPs use branded SMS for alerts and updates." },
  ];

  return (
    <>
      <Helmet>
        <title>Bulk SMS Pakistan: Branded Messaging | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] pt-16 pb-20 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white border border-line px-3 py-1.5 rounded-full mb-6 shadow-sm">
              <div className="w-5 h-5 bg-brand rounded flex items-center justify-center text-white text-[10px] font-bold">SMS</div>
              <span className="text-[11px] font-semibold text-ink">BRANDED SMS PAKISTAN</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.1] mb-5 tracking-tight">
              Your brand name <br/>on <span className="text-brand">every SMS.</span>
            </h1>
            
            <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-lg">
              Order confirmations, OTPs, reminders and offers that arrive from <strong>YOURBRAND</strong>, not an unknown number. Across Pakistan.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Link to="#contact-form" className="bg-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-brand-hover transition-colors">
                Get started <ArrowRight size={16} />
              </Link>
              <Link to="#" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
                See what you can send
              </Link>
            </div>

            <div className="flex flex-wrap gap-4 text-[13px] text-slate-text">
              <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-500"/> Instant activation</span>
              <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-500"/> Urdu and English</span>
              <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-500"/> Dashboard or API</span>
            </div>
          </div>

          {/* Right Mockup (Phone) */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-[300px] bg-[#f8fafc] border-[8px] border-slate-900 rounded-[3rem] shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-3xl z-10"></div>
              <div className="bg-white pt-10 pb-4 px-4 h-[550px] flex flex-col">
                <div className="text-center mb-6">
                  <p className="text-5xl font-light text-ink">9:41</p>
                  <p className="text-[11px] text-slate-text mt-1">Friday, 24 October</p>
                </div>
                
                <div className="space-y-3 flex-1 overflow-y-auto">
                  {/* SMS 1 */}
                  <div className="bg-[#f8fafc] border border-line rounded-xl p-3">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-[10px] font-bold text-ink">+92 3**-***4471</span>
                      <span className="bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded font-bold">Not Verified ?</span>
                    </div>
                    <p className="text-[11px] text-slate-text">Your order is confirmed.</p>
                  </div>
                  {/* SMS 2 */}
                  <div className="bg-[#eaf6fc] border border-brand/20 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <div className="w-4 h-4 bg-brand rounded text-white flex items-center justify-center text-[8px] font-bold">YB</div>
                      <span className="text-[10px] font-bold text-ink">YOURBRAND</span>
                      <CheckCircle size={10} className="text-brand" />
                      <span className="text-[9px] text-slate-text ml-auto">now</span>
                    </div>
                    <p className="text-[11px] text-ink">Your order #2041 is confirmed. Reply 1 to confirm, 2 to cancel.</p>
                  </div>
                  {/* SMS 3 */}
                  <div className="bg-[#eaf6fc] border border-brand/20 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <div className="w-4 h-4 bg-brand rounded text-white flex items-center justify-center text-[8px] font-bold">YB</div>
                      <span className="text-[10px] font-bold text-ink">YOURBRAND</span>
                      <CheckCircle size={10} className="text-brand" />
                      <span className="text-[9px] text-slate-text ml-auto">1m</span>
                    </div>
                    <p className="text-[11px] text-ink">Your OTP code is 482913. It expires in 5 minutes.</p>
                  </div>
                  {/* SMS 4 */}
                  <div className="bg-[#eaf6fc] border border-brand/20 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <div className="w-4 h-4 bg-brand rounded text-white flex items-center justify-center text-[8px] font-bold">YB</div>
                      <span className="text-[10px] font-bold text-ink">YOURBRAND</span>
                      <CheckCircle size={10} className="text-brand" />
                      <span className="text-[9px] text-slate-text ml-auto">4m</span>
                    </div>
                    <p className="text-[11px] text-ink">Bill for Rs.2,550 is due on 30 Oct. Pay early to stay connected.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="py-12 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div><p className="text-4xl font-bold text-brand mb-1">30M+</p><p className="text-[13px] text-slate-text">SMS sent</p></div>
            <div><p className="text-4xl font-bold text-brand mb-1">2.5M+</p><p className="text-[13px] text-slate-text">orders verified</p></div>
            <div><p className="text-4xl font-bold text-brand mb-1">200+</p><p className="text-[13px] text-slate-text">businesses use it for OTP</p></div>
          </div>
        </div>
      </section>

      {/* 3. WHAT YOU CAN SEND */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What you can send</span></div>
            <h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight">Every message your <br/><span className="text-brand">customers need.</span></h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Tabs */}
            <div className="lg:col-span-4 space-y-2">
              {tabs.map((tab, i) => (
                <button key={i} onClick={() => setActiveTab(tab.name)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-[14px] font-medium transition-colors ${activeTab === tab.name ? 'bg-[#eaf6fc] border-brand text-brand' : 'bg-white border-line text-ink hover:bg-mist'}`}>
                  <tab.icon size={18} /> {tab.name}
                </button>
              ))}
            </div>

            {/* Right Content */}
            <div className="lg:col-span-8 bg-[#f8fafc] border border-line rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <p className="text-[11px] font-bold text-slate-text uppercase mb-2">01 · {activeTab}</p>
                <h3 className="text-2xl font-bold text-ink mb-4">Confirm every order before it ships.</h3>
                <ul className="space-y-3 mb-6">
                  {['Sent the moment an order comes in', 'Customer confirms with one reply', 'Fewer fake orders and returns'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-[13px] text-slate-text"><CheckCircle size={14} className="text-brand" /> {item}</li>
                  ))}
                </ul>
                <p className="text-[12px] text-slate-text"><strong className="text-ink">Great for:</strong> Online stores and cash on delivery.</p>
              </div>

              {/* Right Chat Preview */}
              <div className="w-full md:w-[280px] bg-white border border-line rounded-2xl p-4 shadow-sm shrink-0">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-line">
                  <div className="w-6 h-6 bg-brand rounded text-white flex items-center justify-center text-[9px] font-bold">YB</div>
                  <div><p className="text-[11px] font-bold text-ink">YOURBRAND</p><p className="text-[9px] text-slate-text flex items-center gap-1"><CheckCircle size={8} className="text-brand"/> Text message</p></div>
                </div>
                <div className="space-y-3">
                  <div className="bg-mist text-[11px] p-2 rounded-lg rounded-tl-none">YOURBRAND: Assalam o Alaikum Ayesha, your order #2041 of Rs. 4,650 is placed. Reply 1 to confirm, 2 to cancel.</div>
                  <div className="bg-brand text-white text-[11px] p-2 rounded-lg rounded-tr-none ml-auto w-[50%]">1</div>
                  <div className="bg-mist text-[11px] p-2 rounded-lg rounded-tl-none">YOURBRAND: Thank you! Order #2041 is confirmed and will ship today.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NOT JUST FOR SHOPS */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Who uses it</span></div>
            <h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight">Not just for shops.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {industries.map((ind, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-light flex items-center justify-center text-brand"><ind.icon size={16} /></div>
                  <h3 className="text-[14px] font-bold text-ink">{ind.name}</h3>
                </div>
                <div className="bg-[#f8fafc] border border-line rounded-lg p-3">
                  <p className="text-[10px] font-bold text-slate-text mb-1">YOURBRAND</p>
                  <p className="text-[12px] text-slate-text leading-snug">{ind.msg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WORKS WITH WHAT YOU ALREADY USE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Connect it</span></div>
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Works with what <br/><span className="text-brand">you already use.</span></h2>
            <p className="text-slate-text leading-relaxed mb-8">Ready plugins for stores, CRMs and ISP billing. Anything else connects through the API.</p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {integrations.map((item, i) => (
                <div key={i} className="bg-white border border-line rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm">
                  <div className="w-8 h-8 bg-mist rounded-full mb-2 flex items-center justify-center text-slate-text"><Code size={14} /></div>
                  <span className="text-[10px] font-semibold text-ink">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="flex gap-4 text-[13px] font-semibold text-brand">
              <Link to="#" className="hover:underline">Shopify app &rarr;</Link>
              <Link to="#" className="hover:underline">WordPress plugin &rarr;</Link>
            </div>
          </div>

          <div className="bg-[#0f172a] rounded-2xl p-4 shadow-xl overflow-x-auto">
             <div className="flex gap-2 mb-3">
               <button className="bg-[#1e293b] text-white text-[10px] px-3 py-1 rounded">PHP</button>
               <button className="text-slate-400 text-[10px] px-3 py-1 hover:text-white">Python</button>
               <button className="text-slate-400 text-[10px] px-3 py-1 hover:text-white">cURL</button>
             </div>
             <pre className="text-[12px] text-green-400 font-mono leading-relaxed">
{`// send a branded sms
$data = [
  "email" => "you@yourbrand.pk",
  "key"   => "YOUR_API_KEY",
  "mask"  => "YOURBRAND",
  "to"    => "923001234567",
  "message" => "Your code is 482913"
];

post("https://api.example.com/sms", $data);
`}
             </pre>
             <p className="text-slate-400 text-[10px] mt-2">// delivered to 92300 1234567</p>
          </div>
        </div>
      </section>

      {/* 6. HOW TO START */}
      <section className="py-20 bg-[#f8fafc] border-y border-line text-center">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">How to start</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-16">Sending today. <span className="text-brand">Your name soon.</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <div className="hidden md:block absolute top-6 left-[15%] right-[15%] h-[2px] bg-line z-0"></div>
            {[{ title: "Sign up", desc: "Your account is active right away", icon: User }, { title: "Register your brand name", desc: "Use a ready sender in the meantime.", icon: ShieldCheck }, { title: "Start sending", desc: "From the dashboard, a spreadsheet or the API.", icon: Zap }].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center bg-white md:bg-transparent p-4 rounded-xl md:p-0">
                <div className="w-12 h-12 rounded-full bg-white border border-line flex items-center justify-center mb-3 shadow-sm"><step.icon size={20} className="text-brand" /></div>
                <h4 className="text-[14px] font-bold text-ink mb-1">{step.title}</h4>
                <p className="text-[12px] text-slate-text max-w-[200px] mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TALK TO OUR TEAM (FORM) & FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Form */}
          <div id="contact-form">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Talk to our team</span></div>
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">Put your name on <br/>every message.</h2>
            <ul className="space-y-3 mb-8">
              {["Help registering your brand name", "Setup for your store, CRM or app", "Advice on OTP, alerts and campaigns"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-[14px] text-slate-text"><CheckCircle size={16} className="text-green-500 shrink-0" /> {item}</li>
              ))}
            </ul>
            <Link to="#" className="text-[14px] font-semibold text-brand flex items-center gap-1 hover:underline">Visit brandedsmspakistan.com <ExternalLink size={14} /></Link>
          </div>
          
          <div className="bg-[#f8fafc] rounded-3xl border border-line p-6 md:p-8 shadow-sm">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Full name</label><input type="text" placeholder="Jane Smith" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Work email</label><input type="email" placeholder="jane@company.com" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Phone or WhatsApp</label><input type="text" placeholder="+1 555 123 4567" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Country</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white text-slate-text"><option>Select your country</option><option>United States</option><option>Pakistan</option></select></div>
              </div>
              <div className="flex items-center gap-2 bg-[#eaf6fc] px-4 py-3 rounded-lg border border-brand/20"><CheckCircle size={16} className="text-brand shrink-0" /><span className="text-[13px] font-medium text-ink">Your enquiry: Branded SMS Pakistan</span></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Budget (optional)</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white text-slate-text"><option>Select a budget range</option><option>$500 - $2,000</option><option>$2,000+</option></select></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Tell us what you need</label><textarea rows={3} placeholder="A few lines about what you need for Branded SMS Pakistan." className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand resize-none bg-white"></textarea></div>
              <div className="flex items-center justify-between pt-2"><p className="text-[11px] text-slate-text">Your details stay private.</p><button type="button" className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-hover transition-colors">Send request</button></div>
              <p className="text-[10px] text-slate-text text-center">By sending this form you agree we may use your details to reply. See our <a href="#" className="underline">privacy notice</a>.</p>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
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