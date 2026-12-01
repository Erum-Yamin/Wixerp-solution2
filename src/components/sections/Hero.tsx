export default function Hero() {
  return (
    <section className="relative bg-white py-12 md:py-16 overflow-hidden border-b border-line">
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-[750px]">
          
          {/* Tag with Line */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-[2px] bg-brand"></div>
            <span className="text-[11px] font-bold tracking-[0.15em] text-slate-text uppercase">
              Services
            </span>
          </div>

          {/* Main Heading (Chota kiya gaya) */}
          <h1 className="text-[32px] md:text-[42px] lg:text-[46px] font-semibold text-ink leading-[1.15] tracking-[-0.02em] mb-4">
            Web development and software <br className="hidden md:block" />
            services for businesses worldwide
          </h1>

          {/* Sub-text (Chota kiya gaya) */}
          <p className="text-[16px] md:text-[18px] text-slate-text leading-[1.6] max-w-[600px]">
            Complete solutions, not just code: we plan, build, connect your tools, train your team and support you after launch.
          </p>
          
        </div>
      </div>
    </section>
  )
}