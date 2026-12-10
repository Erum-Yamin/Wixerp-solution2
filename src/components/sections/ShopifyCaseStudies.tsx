import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const studies = [
  { name: "EarthlySoul Elements", desc: "Custom Shopify product...", logo: "🌍" },
  { name: "ZENVY", desc: "WhatsApp order confirmation wit...", logo: "Z" },
  { name: "Snaaplet", desc: "COD confirmation with Textify", logo: "S" },
  { name: "RONIN", desc: "Automated COD order...", logo: "R" },
  { name: "K-Linen", desc: "Robo call + WhatsApp...", logo: "K" },
  { name: "LAAM", desc: "Shopify app & order notifications", logo: "L" },
  { name: "ALDO", desc: "Systems integration", logo: "A" },
  { name: "Shomi", desc: "Custom apps & integrations", logo: "S" },
  { name: "Zubaidas", desc: "Ecommerce store", logo: "Z" },
];

export default function ShopifyCaseStudies() {
  return (
    <section className="py-16 bg-white border-t border-line">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-brand"></div>
              <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Recent Work</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight">Shopify stores and <br/> apps we've delivered</h2>
          </div>
          <Link to="#" className="bg-white border border-line px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors flex items-center gap-2 w-fit">
            All case studies <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {studies.map((item, i) => (
            <div key={i} className="border border-line rounded-2xl p-5 hover:shadow-md transition-shadow bg-white cursor-pointer group">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-full bg-mist flex items-center justify-center font-bold text-slate-text shrink-0 border border-line">
                  {item.logo}
                </div>
                <h4 className="text-[14px] font-bold text-ink">{item.name}</h4>
              </div>
              <div className="flex justify-between items-end">
                <p className="text-[12px] text-slate-text leading-snug">{item.desc}</p>
                <ExternalLink size={14} className="text-blue-brand opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}