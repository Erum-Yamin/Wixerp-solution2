import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, XCircle, ChevronLeft, ChevronRight, Calendar, Clock } from 'lucide-react';
import { useState } from 'react';

export default function Blogs() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    "All", "Shopify guides", "Fraud & returns", "WhatsApp, SMS & calls", 
    "Orders & delivery", "Customer support", "Websites & teams", "ISP software", "Company news"
  ];

  const blogs = [
    { 
      title: "How much does it cost to build a mobile app in 2026? (US and UK prices)", 
      desc: "A simple app costs about $5k to $50k in the US and £15k to £30k in the UK; medium and complex apps cost far more. Here is what...", 
      date: "Nov 27, 2026", read: "8 min read", category: "Websites & teams",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop"
    },
    { 
      title: "WhatsApp AI agent for business: how it answers customers 24/7 (and when it hands over to your team)", 
      desc: "An AI agent answers your customers on WhatsApp in seconds, day and night, from your own products and policies. Here is what it does...", 
      date: "Nov 21, 2026", read: "7 min read", category: "WhatsApp, SMS & calls",
      image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600&h=400&fit=crop"
    },
    { 
      title: "WhatsApp Business API pricing in 2026: what you actually pay (and how to pay less)", 
      desc: "WhatsApp API is billed per delivered message, by message type and the receiver's country. Here is what is free, what changed in October...", 
      date: "Nov 21, 2026", read: "8 min read", category: "WhatsApp, SMS & calls",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
    },
    { 
      title: "H3 Technologies at Web Summit Lisbon 2026: showing Textify at stand A6-12", 
      desc: "From 9 to 12 November 2026 we exhibited Textify at stand A6-12 in the ALPHA area of Web Summit Lisbon. Here is what we showed...", 
      date: "Nov 13, 2026", read: "4 min read", category: "Company news",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop"
    },
    { 
      title: "How Much Does a Custom Shopify App Cost?", 
      desc: "What makes a custom Shopify app cost more or less, what you pay after launch, and how to get a fair fixed quote. With real examples from our...", 
      date: "Nov 12, 2026", read: "7 min read", category: "Shopify guides",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop"
    },
    { 
      title: "WooCommerce to Shopify Migration: The Complete Checklist", 
      desc: "A plain step by step checklist for moving from WooCommerce to Shopify: backups, data, redirects, testing and launch day.", 
      date: "Nov 11, 2026", read: "8 min read", category: "Shopify guides",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
    },
    { 
      title: "H3 Technologies at Tech Show Madrid 2026: Shopify, ecommerce and AI at IFEMA", 
      desc: "On 4 and 5 November 2026 our team was at Tech Show Madrid at IFEMA. We spent time in the Shopify Partner Village and met...", 
      date: "Nov 5, 2026", read: "4 min read", category: "Company news",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop"
    },
    { 
      title: "Shopify vs Shopify Plus: 9 reasons growing brands choose Plus", 
      desc: "What Shopify Plus is, how it compares with regular Shopify, the 9 features growing brands move for, and how to tell if you are ready.", 
      date: "Nov 2, 2026", read: "7 min read", category: "Shopify guides",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
    },
    { 
      title: "Shopify website cost in 2026: how much does a Shopify store cost in the US and UK?", 
      desc: "A clear breakdown in US dollars and UK pounds: what you pay Shopify every month, what it costs to get a store built, and how to keep both low.", 
      date: "Oct 28, 2026", read: "8 min read", category: "Shopify guides",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
    },
    { 
      title: "WhatsApp Business API for Clinics, Schools and Service Businesses", 
      desc: "WhatsApp is not just for online shops. Clinics, schools, property agents and any business that books appointments or answers the same...", 
      date: "Oct 15, 2026", read: "6 min read", category: "WhatsApp, SMS & calls",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop"
    },
    { 
      title: "How to Hire a Shopify Expert: What They Do and 10 Questions to Ask First", 
      desc: "To hire the right Shopify expert: write down what you need and why, look for a team that has built stores like yours and shows real results,...", 
      date: "Oct 12, 2026", read: "7 min read", category: "Shopify guides",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop"
    },
    { 
      title: "How to Choose a Cloud Business Phone System in Pakistan", 
      desc: "A cloud phone system lets your team make and take business calls from a browser or mobile app, using business numbers, without a PBX box...", 
      date: "Oct 9, 2026", read: "4 min read", category: "WhatsApp, SMS & calls",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop"
    },
  ];

  const comparisonRows = [
    { label: "Communication", usual: "Hard to reach, unclear progress", h3: "A dedicated project manager and regular updates" },
    { label: "Scope & budget", usual: "Surprise costs and missed dates", h3: "Written scope and a clear quote before work starts" },
    { label: "Experience", usual: "General developers learning on your project", h3: "16+ years of building software, a Shopify Select Partner with 25+ apps of our own" },
    { label: "Team", usual: "Freelancers who come and go", h3: "In-house designers, developers and QA" },
    { label: "After launch", usual: "Hand-over, then you are on your own", h3: "Ongoing support and improvements" },
  ];

  return (
    <>
      <Helmet>
        <title>Blogs | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] py-16 md:py-24 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">H3 Blog</span></div>
          <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.1] mb-5">
            Guides for <span className="text-brand">growing <br/> businesses</span>
          </h1>
          <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-2xl">Practical articles on websites, Shopify, apps, WhatsApp, calling, SMS and building a team, written by the people at H3 who do this work every day.</p>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat, i) => (
              <button key={i} onClick={() => setActiveCategory(cat)} className={`px-4 py-1.5 rounded-full text-[12px] font-medium border transition-colors ${activeCategory === cat ? 'bg-brand text-white border-brand' : 'bg-white text-slate-text border-line hover:bg-mist'}`}>
                {cat}
              </button>
            ))}
          </div>
          <p className="text-[13px] text-slate-text mt-6">67 articles</p>
        </div>
      </section>

      {/* 2. BLOG GRID */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-shadow group">
                <div className="h-48 overflow-hidden">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block bg-[#f0f9ff] text-brand text-[10px] font-bold px-2 py-0.5 rounded-full mb-2">{blog.category}</span>
                    <p className="text-[11px] text-slate-text mb-2 flex items-center gap-2">
                      <span className="flex items-center gap-1"><Calendar size={10}/> {blog.date}</span>
                      <span className="flex items-center gap-1"><Clock size={10}/> {blog.read}</span>
                    </p>
                    <h3 className="text-[16px] font-bold text-ink mb-2 leading-tight group-hover:text-brand transition-colors">{blog.title}</h3>
                    <p className="text-[13px] text-slate-text leading-relaxed mb-4">{blog.desc}</p>
                  </div>
                  <Link to="#" className="text-[13px] font-semibold text-brand flex items-center gap-1 hover:underline">Read article <ArrowRight size={14} /></Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 mt-12">
            <button className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-slate-text hover:bg-mist"><ChevronLeft size={14}/></button>
            {[1, 2, 3, 4, 5, 6].map((num, i) => (
              <button key={i} className={`w-8 h-8 rounded-full text-[12px] font-bold ${num === 1 ? 'bg-brand text-white' : 'bg-white border border-line text-slate-text hover:bg-mist'}`}>{num}</button>
            ))}
            <button className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-slate-text hover:bg-mist"><ChevronRight size={14}/></button>
          </div>
        </div>
      </section>

      {/* 3. H3 VS THE USUAL EXPERIENCE */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight mb-4">H3 vs. the usual experience</h2>
            <p className="text-[15px] text-slate-text">Software projects should not add stress. Here is what changes when you work with us.</p>
          </div>

          <div className="bg-white border border-line rounded-2xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-3 bg-[#f8fafc] border-b border-line p-4 text-[11px] font-bold text-slate-text uppercase tracking-wider">
              <div>What matters</div>
              <div>The usual way</div>
              <div className="text-brand">With H3</div>
            </div>
            {comparisonRows.map((row, i) => (
              <div key={i} className="grid grid-cols-3 border-b border-line last:border-0 p-4 items-center">
                <div className="text-[13px] font-semibold text-ink">{row.label}</div>
                <div className="flex items-start gap-2 text-[13px] text-slate-text">
                  <XCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
                  {row.usual}
                </div>
                <div className="flex items-start gap-2 text-[13px] text-slate-text">
                  <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                  {row.h3}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/contact-us" className="bg-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 mx-auto w-fit hover:bg-brand-hover transition-colors">
              Work with H3 <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto bg-[#1c9ad4] rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Need help with your Shopify store?</h2>
            <p className="text-white/90 text-lg leading-relaxed">From new stores to custom apps, our team builds and grows ecommerce brands worldwide. Tell us what you need.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link to="/contact-us" className="bg-white text-brand px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">Get a free consultation <ArrowRight size={18} /></Link>
            <button className="bg-transparent border border-white/50 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">info@h3techs.com</button>
          </div>
        </div>
      </section>
    </>
  );
}