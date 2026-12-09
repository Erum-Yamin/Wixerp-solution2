import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle, GraduationCap, Briefcase, Crown, BookOpen, 
  TrendingUp, Zap, User, Users, Target, MapPin, Phone, Mail, Search,
  Code, PenTool, Shield, Headphones, Megaphone, DollarSign, Globe
} from 'lucide-react';
import { useState } from 'react';

export default function Careers() {
  const [activeTeam, setActiveTeam] = useState('All');

  const teams = [
    { name: "Development team", desc: "Web, Shopify, Laravel, React, Flutter and AI developers.", icon: Code, location: "Karachi and Lahore" },
    { name: "Design team", desc: "UI/UX, brand and creative designers.", icon: PenTool, location: "Karachi and Lahore" },
    { name: "Quality team", desc: "Manual and automated testers.", icon: Shield, location: "Karachi and Lahore" },
    { name: "Support team", desc: "Tech and customer support for clients and app users.", icon: Headphones, location: "Karachi and Lahore" },
    { name: "Marketing team", desc: "SEO, Google Ads, Meta Ads and content.", icon: Megaphone, location: "Karachi and Lahore" },
    { name: "Sales team", desc: "Business development and account management.", icon: DollarSign, location: "Karachi and Lahore" },
  ];

  const filters = ['All', 'Development', 'Design', 'Quality', 'Support', 'Marketing', 'Sales'];

  const filteredTeams = activeTeam === 'All' 
    ? teams 
    : teams.filter(t => t.name.includes(activeTeam));

  return (
    <>
      <Helmet>
        <title>Careers at Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] py-16 md:py-24 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-line px-4 py-1.5 rounded-full mb-6 shadow-sm">
            <span className="text-[12px] font-semibold text-ink">Careers at Wixerp</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold text-ink leading-[1.1] mb-6 tracking-tight">
            One step closer <br/> to <span className="text-brand">your dream job</span>
          </h1>
          <p className="text-[16px] md:text-[18px] text-slate-text leading-relaxed max-w-2xl mx-auto mb-8">
            Join the team behind client projects worldwide, our own products and 25+ Shopify apps.
          </p>
          <div className="flex justify-center gap-3 mb-12">
            <a href="#apply" className="bg-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-brand-hover transition-colors">
              Apply now <ArrowRight size={16} />
            </a>
            <Link to="/about-us" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
              Life at Wixerp
            </Link>
          </div>

          {/* Image Gallery (Placeholder) */}
          <div className="flex justify-center gap-4 overflow-hidden">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={`w-32 h-40 md:w-48 md:h-56 rounded-2xl bg-slate-200 border border-line overflow-hidden ${i === 3 ? 'scale-110 shadow-lg z-10' : 'opacity-70 mt-4'}`}>
                <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-text">Team Photo {i}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FIND YOUR PLACE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Start here</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink">Find your place at Wixerp</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Interns and fresh graduates", tag: "Early Career", desc: "Start your career on real projects, with seniors who review your work and help you grow.", icon: GraduationCap, link: "#internships" },
              { title: "Experienced professionals", tag: "Experienced", desc: "Bring your skills to client projects and our own products used by businesses around the world.", icon: Briefcase, link: "#open-roles" },
              { title: "Leads and managers", tag: "Leadership", desc: "Lead teams, own delivery and help shape how Wixerp builds and sells software.", icon: Crown, link: "#open-roles" },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center mb-4"><item.icon size={20} className="text-brand" /></div>
                  <p className="text-[10px] font-bold text-brand uppercase tracking-wider mb-2">{item.tag}</p>
                  <h3 className="text-[18px] font-bold text-ink mb-2">{item.title}</h3>
                  <p className="text-[13px] text-slate-text leading-relaxed mb-6">{item.desc}</p>
                </div>
                <a href={item.link} className="text-[13px] font-semibold text-brand flex items-center gap-1 hover:underline">See roles <ArrowRight size={14} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. H3 ACADEMY */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-white border border-line rounded-3xl p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Wixerp Academy</span></div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-4">Learning built <br/> into your work</h2>
              <p className="text-[15px] text-slate-text leading-relaxed mb-6">Wixerp Academy is our own learning portal, built right into our HR system. Everyone at Wixerp has access to it from their first day, so learning is part of the job, not something you do alone after hours.</p>
              <Link to="#" className="border border-line text-ink px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors inline-flex items-center gap-2">Internships at Wixerp <ArrowRight size={14} /></Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Courses in one place", desc: "Learning material for every team, from development to sales and support.", icon: BookOpen },
                { title: "Track your progress", desc: "See what you have finished and what comes next, right in the HR portal.", icon: TrendingUp },
                { title: "Start strong", desc: "New joiners and interns get a clear path for their first weeks.", icon: Zap },
                { title: "Grow your skills", desc: "Keep learning new tools and technologies, including AI, as you grow.", icon: User },
              ].map((item, i) => (
                <div key={i} className="bg-[#f8fafc] border border-line rounded-xl p-5 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center mb-3"><item.icon size={16} className="text-brand" /></div>
                  <h4 className="text-[14px] font-bold text-ink mb-1">{item.title}</h4>
                  <p className="text-[12px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERNSHIPS */}
      <section id="internships" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-white border border-line rounded-3xl p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Internships</span></div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-4">Start your career at Wixerp</h2>
              <p className="text-[15px] text-slate-text leading-relaxed mb-6">Our internship programme is for students and fresh graduates who want real work experience, not just coffee runs. You join a team, work on live projects with a mentor, and learn through Wixerp Academy, our learning portal.</p>
              <div className="flex gap-3">
                <a href="#apply" className="bg-brand text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-hover transition-colors flex items-center gap-2">Apply for an internship <ArrowRight size={14} /></a>
                <Link to="/about-us" className="border border-line text-ink px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors">Life at Wixerp</Link>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { title: "Who can apply", desc: "Students in their final years and fresh graduates.", icon: GraduationCap },
                { title: "Teams that take interns", desc: "Development, design, quality, support, marketing and sales.", icon: Users },
                { title: "A mentor from day one", desc: "A senior from your team guides you and reviews your work.", icon: User },
                { title: "Learn with Wixerp Academy", desc: "Courses and a clear learning path in our own portal.", icon: BookOpen },
              ].map((item, i) => (
                <div key={i} className="bg-[#f8fafc] border border-line rounded-xl p-4 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0"><item.icon size={16} className="text-brand" /></div>
                  <div><h4 className="text-[14px] font-bold text-ink">{item.title}</h4><p className="text-[12px] text-slate-text">{item.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. HIRING PROCESS */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Hiring process</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-12">Four simple steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { num: "01", title: "Apply", desc: "Send your details and CV with the form below, or email hr@wixerp.com.", icon: Target },
              { num: "02", title: "Intro call", desc: "A short call with our HR team about you, the role and what you are looking for.", icon: Phone },
              { num: "03", title: "Skills check", desc: "An interview with the team lead, and a short practical task for some roles.", icon: CheckCircle },
              { num: "04", title: "Offer and onboarding", desc: "An offer, a start date and a first week of getting to know the team and tools.", icon: Zap },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-6 shadow-sm text-left relative overflow-hidden">
                <div className="absolute top-2 right-4 text-5xl font-bold text-slate-100 z-0">{item.num}</div>
                <div className="relative z-10">
                  <div className="w-8 h-8 rounded-lg bg-brand-light flex items-center justify-center mb-4"><item.icon size={16} className="text-brand" /></div>
                  <h4 className="text-[16px] font-bold text-ink mb-2">{item.title}</h4>
                  <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OPEN ROLES */}
      <section id="open-roles" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Open roles</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-2">Teams we hire for</h2>
            <p className="text-[15px] text-slate-text">No roles are listed right now, but every team takes applications. Pick a team and apply.</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {filters.map((filter, i) => (
              <button 
                key={i} 
                onClick={() => setActiveTeam(filter)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium border transition-colors ${
                  activeTeam === filter 
                    ? 'bg-brand text-white border-brand' 
                    : 'bg-white text-slate-text border-line hover:bg-mist'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Team Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTeams.map((team, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-light flex items-center justify-center shrink-0"><team.icon size={18} className="text-brand" /></div>
                  <div>
                    <h4 className="text-[15px] font-bold text-ink mb-1">{team.name}</h4>
                    <p className="text-[12px] text-slate-text">{team.desc}</p>
                    <p className="text-[10px] text-slate-text mt-1 flex items-center gap-1"><MapPin size={10}/> {team.location} · On-site</p>
                  </div>
                </div>
                <a href="#apply" className="bg-white border border-line text-ink px-4 py-1.5 rounded-full text-[12px] font-semibold hover:bg-mist transition-colors whitespace-nowrap">Apply</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. APPLY NOW FORM */}
      <section id="apply" className="py-20 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Apply now</span></div>
            <h2 className="text-4xl md:text-5xl font-semibold text-ink leading-tight mb-6">Don't see your <br/> role? Apply anyway</h2>
            <ul className="space-y-3">
              {[
                "A real person from our HR team reads every application.",
                "We reply when a role that fits you opens up.",
                "Interns and fresh graduates are welcome.",
                "Prefer email? Send your CV to hr@wixerp.com."
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-[14px] text-slate-text"><CheckCircle size={16} className="text-brand shrink-0" /> {item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-line p-6 md:p-8 shadow-sm">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Full name</label><input type="text" placeholder="Your name" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Email</label><input type="email" placeholder="you@email.com" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Phone or WhatsApp</label><input type="text" placeholder="+92 300 1234567" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">City</label><input type="text" placeholder="Karachi" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Role you are interested in</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white text-slate-text"><option>Choose a role</option></select></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Experience</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand bg-white text-slate-text"><option>Choose one</option></select></div>
              </div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">LinkedIn, GitHub or portfolio link</label><input type="url" placeholder="https://" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand" /></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">CV (PDF or Word, up to 5 MB)</label><div className="border border-line rounded-lg px-3 py-2 flex items-center gap-3 bg-white"><button type="button" className="bg-[#eaf6fc] text-brand text-[12px] font-semibold px-3 py-1 rounded">Choose File</button><span className="text-[12px] text-slate-text">No file chosen</span></div></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Anything else?</label><textarea rows={3} placeholder="Tell us a little about yourself" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand resize-none"></textarea></div>
              <div className="flex items-center justify-between pt-2">
                <p className="text-[10px] text-slate-text">Your details are only used for hiring. See our <a href="#" className="underline">privacy notice</a>.</p>
                <button type="button" className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-hover transition-colors">Send application</button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 8. OUR OFFICES */}
      <section className="py-20 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-8"><div className="w-8 h-[2px] bg-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Where we work</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">Our offices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { city: "Karachi (HQ)", address: "1st Floor, 61 T, Block 6, PECHS, Karachi", flag: "🇵🇰" },
              { city: "Lahore", address: "160 Pine Avenue, Lahore", flag: "🇵🇰" },
              { city: "Houston", address: "United States", flag: "🇺🇸" },
              { city: "Dubai", address: "United Arab Emirates", flag: "🇦🇪" },
            ].map((office, i) => (
              <div key={i} className="bg-[#f8fafc] border border-line rounded-xl p-5 flex items-center gap-3">
                <span className="text-2xl">{office.flag}</span>
                <div><h4 className="text-[14px] font-bold text-ink">{office.city}</h4><p className="text-[12px] text-slate-text">{office.address}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}