import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Shopify', 'Websites', 'Web Apps', 'Mobile Apps'];

  const projects = [
    {
      title: "EarthlySoul Elements",
      category: "Shopify",
      desc: "A refreshed Shopify storefront and tailored app experience for a jewelry business in the United States.",
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=400&fit=crop",
      tags: ["Shopify", "App Development", "Store Design"]
    },
    {
      title: "ZENVY",
      category: "Shopify",
      desc: "Spanish-language WhatsApp order checks and customer assistance supported by an AI agent.",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop",
      tags: ["Shopify", "WhatsApp API", "AI Agent"]
    },
    {
      title: "LAAM",
      category: "Web Apps",
      desc: "A Shopify app that connects order updates with a large fashion marketplace.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
      tags: ["Shopify App", "API Integration", "Notifications"]
    },
    {
      title: "ALDO",
      category: "Web Apps",
      desc: "Connected business systems and a tailored order workflow for an international footwear company.",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=400&fit=crop",
      tags: ["ERP Integration", "Order Management", "API"]
    },
    {
      title: "Snaaplet",
      category: "Shopify",
      desc: "WhatsApp order verification and delivery messages for a cosmetics retailer.",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=400&fit=crop",
      tags: ["Shopify", "WhatsApp", "COD"]
    },
    {
      title: "K-Linen",
      category: "Shopify",
      desc: "Automated voice calls and WhatsApp workflows for a home-textile company.",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=400&fit=crop",
      tags: ["Robo Calls", "WhatsApp", "Automation"]
    },
    {
      title: "Wixerp Website",
      category: "Websites",
      desc: "A company website and publishing platform created with React and Tailwind CSS.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop",
      tags: ["React", "Tailwind CSS", "CMS"]
    },
    {
      title: "Textify Dashboard",
      category: "Web Apps",
      desc: "A shared inbox and AI workspace for handling customer messages across channels.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      tags: ["SaaS", "Dashboard", "AI"]
    },
    {
      title: "Cloud Call Mobile",
      category: "Mobile Apps",
      desc: "A mobile extension for the Cloud Call business telephony platform.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      tags: ["iOS", "Android", "VoIP"]
    },
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <>
      <Helmet>
        <title>Portfolio | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] py-16 md:py-24 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-blue-brand"></div>
            <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Project highlights</span>
          </div>
          <h1 className="text-3xl md:text-6xl font-semibold text-ink leading-[1.1] mb-6 tracking-tight">
            Digital work <br/><span className="text-blue-brand">made for real businesses</span>
          </h1>
          <p className="text-[16px] md:text-[18px] text-slate-text leading-relaxed max-w-2xl mx-auto">
            Explore a selection of websites, Shopify stores, web applications, and mobile products we’ve created for businesses around the world.
          </p>
        </div>
      </section>

      {/* 2. FILTERS & GRID */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {filters.map((filter, i) => (
              <button 
                key={i} 
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full text-[13px] font-semibold border transition-colors ${
                  activeFilter === filter 
                    ? 'bg-blue-brand text-white border-blue-brand' 
                    : 'bg-white text-slate-text border-line hover:bg-mist'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition-shadow group">
                <div className="h-52 overflow-hidden relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-blue-brand text-[10px] font-bold px-2 py-1 rounded-full">
                    {project.category}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[18px] font-bold text-ink mb-2 group-hover:text-blue-brand transition-colors">{project.title}</h3>
                    <p className="text-[13px] text-slate-text leading-relaxed mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, j) => (
                        <span key={j} className="bg-[#e6f0fa] text-blue-brand text-[10px] font-medium px-2 py-1 rounded-md">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <Link to="#" className="text-[13px] font-semibold text-blue-brand flex items-center gap-1 hover:underline mt-2">
                    Explore project <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="border border-line text-ink px-6 py-3 rounded-full text-sm font-semibold hover:bg-mist transition-colors inline-flex items-center gap-2">
              Show more projects <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 3. CTA SECTION */}
      <section className="py-20 px-4 md:px-8 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto bg-blue-brand rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What would you like to create?</h2>
            <p className="text-white/90 text-lg leading-relaxed">Share your goals with us. We’ll respond with a suggested approach, an estimated schedule, and a free quote.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link to="/contact-us" className="bg-white text-blue-brand px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
              Tell us about your idea <ArrowRight size={18} />
            </Link>
            <button className="bg-transparent border border-white/50 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
              info@wixerp.com
            </button>
          </div>
        </div>
      </section>
    </>
  );
}