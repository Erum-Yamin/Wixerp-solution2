import { ShoppingCart, Monitor, Layers, Smartphone, PenTool, Box, Settings, ArrowRight, Wrench, Cloud, Megaphone, Phone, Users } from 'lucide-react';

const buildServices = [
  { title: "Shopify Development", desc: "New stores, redesigns, migrations and ongoing support from a Shopify Select Partner.", icon: ShoppingCart },
  { title: "Custom Website Design", desc: "Fast, SEO-ready business websites designed around your customers.", icon: Monitor },
  { title: "Ecommerce Development", desc: "Online stores on Shopify, WooCommerce or a custom platform.", icon: Layers },
  { title: "Web App Development", desc: "SaaS products, portals and dashboards built to scale.", icon: Smartphone },
  { title: "Mobile App Development", desc: "iOS and Android apps from one codebase, published for you.", icon: Smartphone },
  { title: "UI/UX & Branding", desc: "Product design, brand identity and creative content.", icon: PenTool },
];

const shopifyServices = [
  { title: "Shopify agency", desc: "Everything we do for Shopify stores, in one place.", icon: ShoppingCart },
  { title: "Shopify App Development", desc: "Public and custom Shopify apps from a team with 25+ apps on the App Store.", icon: Box },
  { title: "Shopify Theme Development", desc: "Custom Online Store 2.0 themes that are fast and easy to edit.", icon: Monitor },
  { title: "Shopify Custom App Development", desc: "Private apps built for your store: automation, integrations and admin tools.", icon: Settings },
  { title: "Shopify Store Maintenance", desc: "Monthly fixes, updates and improvements for your Shopify store.", icon: Wrench },
  { title: "Shopify Store Migration", desc: "Move to Shopify from WooCommerce, Magento or any platform, safely.", icon: ArrowRight },
  { title: "Shopify Store Revamp", desc: "Redesign your Shopify store for a better look and more sales.", icon: Layers },
];

const growServices = [
  { title: "ERP Solutions", desc: "Custom ERP and business systems for inventory, sales and finance.", icon: Box },
  { title: "Cloud Services", desc: "Hosting, migration and DevOps on secure cloud infrastructure.", icon: Cloud },
  { title: "Website Optimization", desc: "Speed, Core Web Vitals and technical SEO fixes.", icon: Monitor },
  { title: "Digital Marketing", desc: "SEO, Google Ads and Meta Ads that bring measurable leads.", icon: Megaphone },
  { title: "Voice Services", desc: "IVR, robo calls, voice OTP, call center and business phone systems.", icon: Phone },
  { title: "Staff Augmentation", desc: "Add sales, support, design, marketing and tech people to your team.", icon: Users },
];

export default function ServicesList() {
  return (
    <div className="bg-white">
      {/* 1. BUILD SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-[22px] font-bold text-ink mb-3">Build</h2>
            <p className="text-[15px] text-slate-text leading-[1.6]">
              Websites, stores and software, designed and developed end to end.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {buildServices.map((item, i) => (
              <div key={i} className="border border-line rounded-2xl p-6 hover:shadow-sm transition-shadow bg-white flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center shrink-0">
                  <item.icon size={20} className="text-brand" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-ink mb-1.5">{item.title}</h3>
                  <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="border-line max-w-7xl mx-auto" />

      {/* 2. SHOPIFY SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-[22px] font-bold text-ink mb-3">Shopify</h2>
            <p className="text-[15px] text-slate-text leading-[1.6]">
              Deep Shopify work from a team that publishes its own App Store apps.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {shopifyServices.map((item, i) => (
              <div key={i} className="border border-line rounded-2xl p-6 hover:shadow-sm transition-shadow bg-white flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center shrink-0">
                  <item.icon size={20} className="text-brand" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-ink mb-1.5">{item.title}</h3>
                  <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="border-line max-w-7xl mx-auto" />

      {/* 3. RUN AND GROW SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-[22px] font-bold text-ink mb-3">Run and grow</h2>
            <p className="text-[15px] text-slate-text leading-[1.6]">
              Systems, hosting and marketing that keep your business moving.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {growServices.map((item, i) => (
              <div key={i} className="border border-line rounded-2xl p-6 hover:shadow-sm transition-shadow bg-white flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center shrink-0">
                  <item.icon size={20} className="text-brand" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-ink mb-1.5">{item.title}</h3>
                  <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}