import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto bg-[#1c9ad4] rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Tell us what you want to build</h2>
          <p className="text-white/90 text-lg leading-relaxed">
            Share a few details about your project and we will get back to you with next steps and a free quote.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <button className="bg-white text-brand px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
            Get a free consultation <ArrowRight size={18} />
          </button>
          <button className="bg-transparent border border-white/50 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
            info@h3techs.com
          </button>
        </div>
      </div>
    </section>
  );
}