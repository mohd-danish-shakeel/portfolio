import Link from 'next/link';
import { getAllServices } from '@/lib/content';

export const metadata = {
  title: 'Services - AI Solutions & Consulting Portfolio',
  description: 'Explore my consulting services: AI strategy, architecture, implementation, and mentoring.',
};

export default function Services() {
  const services = getAllServices();

  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 py-16 md:py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-b border-emerald-500/10 grid-bg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 text-slate-100 slide-in-left">Services</h1>
          <p className="text-base md:text-xl text-slate-400 fade-in">
            I offer comprehensive AI consulting and implementation services tailored to your business needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 md:px-12 lg:px-16 py-16 md:py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div key={service.id} className="glass p-6 md:p-8 rounded-lg hover:glow transition-all duration-300">
                <div className="text-3xl font-black text-emerald-400/40 mb-4">0{service.id}</div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-slate-100">{service.title}</h3>
                <p className="text-slate-400 mb-6 leading-relaxed text-sm md:text-base">{service.description}</p>

                {service.highlights && (
                  <div className="mb-6">
                    <h4 className="font-bold text-xs mb-3 uppercase text-emerald-400 tracking-wider">Key Highlights:</h4>
                    <ul className="space-y-2">
                      {service.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                          <span className="text-emerald-400 mt-0.5 flex-shrink-0">▸</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Link href="/contact" className="text-emerald-400 font-semibold hover:text-emerald-300 transition inline-flex items-center gap-1 text-sm">
                  Get Started →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="px-6 md:px-12 lg:px-16 py-16 md:py-20 bg-gradient-to-b from-slate-800/50 to-slate-900 border-t border-emerald-500/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold mb-10 text-slate-100">My Approach</h2>
          <div className="space-y-6">
            {[
              { n: '01', title: 'Discovery & Assessment', body: 'I begin by understanding your current state, business goals, and challenges. This thorough assessment forms the foundation for all subsequent recommendations.' },
              { n: '02', title: 'Strategy & Planning', body: "Together, we develop a comprehensive AI strategy that aligns with your business objectives, technical constraints, and resource availability." },
              { n: '03', title: 'Implementation & Support', body: 'I guide your team through implementation, provide hands-on support, and ensure successful adoption of AI solutions within your organization.' },
            ].map(({ n, title, body }) => (
              <div key={n} className="flex gap-4 md:gap-6 glass p-5 md:p-6 rounded-lg">
                <div className="text-2xl md:text-3xl font-black text-emerald-400/50 flex-shrink-0">{n}</div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 text-slate-100">{title}</h3>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 lg:px-16 py-16 md:py-20 bg-gradient-to-r from-slate-800 via-emerald-900/20 to-slate-800 border-t border-emerald-500/20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-slate-100">Ready to Get Started?</h2>
          <p className="text-base md:text-lg text-slate-400 mb-8">
            Let's discuss which service is the best fit for your needs.
          </p>
          <Link href="/contact" className="btn-primary inline-flex">
            Get in Touch →
          </Link>
        </div>
      </section>
    </div>
  );
}