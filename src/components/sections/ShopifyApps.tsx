import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const apps = [
  { name: "Whatomation", desc: "Automated WhatsApp order n...", icon: '💬', bg: 'bg-green-100 text-green-600' },
  { name: "Robo Calls Pakistan", desc: "Automated order confirmation...", icon: '📞', bg: 'bg-blue-100 text-blue-600' },
  { name: "Textify", desc: "Order updates on the official ...", icon: '💬', bg: 'bg-orange-100 text-orange-600' },
  { name: "Order Tracking Notifier", desc: "Branded tracking page and re...", icon: '📍', bg: 'bg-teal-100 text-teal-600' },
  { name: "KYC | Know Your Customer", desc: "Spot risky buyers and control ...", icon: '🆔', bg: 'bg-red-100 text-red-600' },
  { name: "Branded SMS Pakistan", desc: "Branded SMS notifications for ...", icon: '✉️', bg: 'bg-indigo-100 text-indigo-600' },
  { name: "Parcel Proof Video", desc: "Record every order as it's pac...", icon: '📦', bg: 'bg-purple-100 text-purple-600' },
  { name: "Cloud Call", desc: "Customer name and orders on...", icon: '☁️', bg: 'bg-blue-100 text-blue-600' },
];

export default function ShopifyApps() {
  return (
    <section className="py-16 bg-white border-t border-line">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-brand"></div>
              <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Our Shopify Apps</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink">25+ apps, 4.9 average rating</h2>
          </div>
          <Link to="#" className="bg-white border border-line px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors flex items-center gap-2 w-fit">
            All apps <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {apps.map((app, i) => (
            <div key={i} className="border border-line rounded-2xl p-4 flex items-center gap-3 hover:shadow-sm transition-shadow bg-white cursor-pointer">
              <div className={`w-10 h-10 rounded-xl ${app.bg} flex items-center justify-center text-lg shrink-0`}>
                {app.icon}
              </div>
              <div className="overflow-hidden">
                <h4 className="text-[13px] font-bold text-ink truncate">{app.name}</h4>
                <p className="text-[11px] text-slate-text truncate">{app.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}