import { ArrowRight, Star, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ShopifyHero() {
  return (
    <section className="relative bg-[#f8fafc] py-16 md:py-20 border-b border-line">
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <div>
            {/* Shopify Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-line px-3 py-1.5 rounded-lg mb-6 shadow-sm">
              <div className="w-6 h-6 bg-ink rounded flex items-center justify-center text-white font-bold text-xs">S</div>
              <div className="flex flex-col leading-tight">
                <span className="text-[10px] font-bold text-ink uppercase tracking-wider">Shopify</span>
                <span className="text-[9px] text-slate-text uppercase">Select Partner</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold text-ink leading-[1.1] tracking-tight mb-5">
              Shopify agency:<br/>
              your store <span className="text-brand">built and grown</span> by one team
            </h1>
            
            <p className="text-[16px] text-slate-text leading-relaxed mb-7 max-w-lg">
              New stores, migrations, themes, custom apps and monthly care. We also make 25+ apps of our own for the Shopify App Store, so we know the platform inside out.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Link to="#" className="bg-brand text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-brand-hover transition-colors">
                Get a free Shopify consultation <ArrowRight size={16} />
              </Link>
              <Link to="#" className="bg-white border border-line text-ink px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors">
                See what we do
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 bg-white border border-line rounded-2xl p-3 w-fit shadow-sm">
              <div className="text-center px-3 border-r border-line">
                <p className="text-[11px] text-slate-text mb-1">Apps on the App Store</p>
                <p className="text-xl font-bold text-ink">25+</p>
              </div>
              <div className="text-center px-3 border-r border-line">
                <p className="text-[11px] text-slate-text mb-1">Average rating</p>
                <p className="text-xl font-bold text-ink flex items-center justify-center gap-1">4.9 <Star size={14} className="fill-brand text-brand" /></p>
              </div>
              <div className="text-center px-3">
                <p className="text-[11px] text-slate-text mb-1">Merchant reviews</p>
                <p className="text-xl font-bold text-ink">48+</p>
              </div>
            </div>
          </div>

          {/* Right Side Mockup (Apps Box) */}
          <div className="relative hidden lg:block">
             <div className="w-full bg-white border border-line rounded-3xl shadow-xl p-6 relative">
                {/* Top Badge */}
                <div className="absolute -top-3 left-6 bg-white border border-line rounded-full px-3 py-1 flex items-center gap-1 shadow-sm">
                   <CheckCircle size={14} className="text-green-500" />
                   <span className="text-[11px] font-semibold text-ink">4 Built for Shopify apps</span>
                </div>

                <div className="flex justify-between items-center mt-4 mb-4">
                  <span className="text-[10px] font-bold text-slate-text uppercase tracking-widest">Shopify App Store</span>
                  <span className="flex items-center gap-1 text-xs font-bold text-ink"><Star size={12} className="fill-yellow-400 text-yellow-400"/> 4.9</span>
                </div>
                
                <h3 className="text-xl font-bold text-ink mb-5">Apps by wixerp Technologies</h3>

                {/* App Grid (Icons ke saath) */}
                <div className="grid grid-cols-4 gap-3 mb-6">
                  {[
                    { name: 'WhatsApp', bg: 'bg-green-500', icon: '💬' },
                    { name: 'Robo Call', bg: 'bg-blue-500', icon: '📞' },
                    { name: 'Textify', bg: 'bg-orange-500', icon: '📝' },
                    { name: 'Tracking', bg: 'bg-teal-500', icon: '📍' },
                    { name: 'KYC', bg: 'bg-red-500', icon: '🆔' },
                    { name: 'SMS', bg: 'bg-blue-600', icon: '✉️' },
                    { name: 'Parcel', bg: 'bg-indigo-500', icon: '📦' },
                    { name: 'Cloud Call', bg: 'bg-blue-700', icon: '☁️' },
                  ].map((app, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <div className={`w-12 h-12 rounded-2xl ${app.bg} flex items-center justify-center text-xl shadow-sm`}>
                        {app.icon}
                      </div>
                      <span className="text-[10px] text-center text-slate-text font-medium truncate w-full">{app.name}</span>
                    </div>
                  ))}
                </div>
                
                <div className="bg-mist rounded-xl p-3 text-center border border-line">
                   <p className="text-[13px] font-semibold text-brand">See all 25+ apps</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}