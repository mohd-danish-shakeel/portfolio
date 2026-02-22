import Link from 'next/link';
import { getAboutContent } from '@/lib/content';

export const metadata = {
  title: 'About - Danish Shakil',
  description: 'AI Solutions Architect & Strategy Consultant - Learn about Danish Shakil',
};

export default function About() {
  const about = getAboutContent();

  return (
    <div>
      {/* Hero / Profile Section */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-b border-emerald-500/10 grid-bg">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
            
            {/* Profile Image — centered on mobile, left on desktop */}
            <div className="flex-shrink-0 flex justify-center">
              <div className="float">
                <div className="w-56 h-56 md:w-72 md:h-72 rounded-full border-2 border-emerald-400/50 bg-gradient-to-br from-emerald-400/20 to-teal-600/20 overflow-hidden glow">
                  <img
                    src="/photos/profile.jpg"
                    alt="Danish Shakil"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bio Text */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-5xl md:text-6xl font-black mb-3 text-slate-100 slide-in-left">
                Danish Shakil
              </h1>
              <p className="text-emerald-400 text-xl md:text-2xl font-semibold mb-6 fade-in">
                AI Solutions Architect &amp; Strategy Consultant
              </p>
              <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-2xl">
                {about.headline}
              </p>
              <div className="flex gap-4 flex-wrap justify-center lg:justify-start">
                <Link href="/contact" className="btn-primary group">
                  📅 Free Consultation
                  <span className="inline-block group-hover:translate-x-2 transition">→</span>
                </Link>
                <Link href="/projects" className="btn-secondary group">
                  See My Work
                  <span className="inline-block group-hover:translate-x-2 transition">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Background */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-slate-100">Background</h2>
          <div className="space-y-5">
            {about.background_sections.map((para, i) => (
              <p key={i} className="text-slate-400 text-lg leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Grid */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gradient-to-b from-slate-800/50 to-slate-900 border-t border-emerald-500/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-slate-100">Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {about.expertise.map((area, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-lg hover:glow transition-all duration-300"
              >
                <h3 className="text-emerald-400 font-bold text-lg mb-4">{area.category}</h3>
                <ul className="space-y-2">
                  {area.skills.map((skill, si) => (
                    <li key={si} className="text-slate-300 text-sm flex items-start gap-2">
                      <span className="text-emerald-500 mt-0.5">▸</span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-slate-100">My Philosophy</h2>
          <div className="space-y-4">
            {about.philosophy.map((point, i) => (
              <div key={i} className="flex items-start gap-4 glass p-5 rounded-lg">
                <span className="text-emerald-400 text-xl font-black mt-0.5 flex-shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-slate-300 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gradient-to-r from-slate-800 via-emerald-900/20 to-slate-800 border-t border-emerald-500/20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-slate-100">Ready to Work Together?</h2>
          <p className="text-lg text-slate-400 mb-8">
            Let's discuss how AI can drive growth and innovation in your organization.
          </p>
          <Link href="/contact" className="btn-primary inline-block">
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}