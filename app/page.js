import Link from 'next/link';
import { getAllProjects, getAllServices } from '@/lib/content';
import Testimonials from '@/components/Testimonials';

export const metadata = {
  title: 'Home - AI Solutions & Consulting Portfolio',
  description: 'AI Solutions Architect & Strategy Consultant - Helping leaders turn AI into ROI',
};

export default function Home() {
  const projects = getAllProjects().slice(0, 3);
  const services = getAllServices();

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-16 py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative grid-bg">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl w-full mx-auto relative z-10 flex flex-col lg:flex-row items-center lg:items-center gap-10 lg:gap-16">

          {/* Profile Image — top on mobile, right on desktop */}
          <div className="flex-shrink-0 flex justify-center order-first lg:order-last lg:ml-auto">
            <div className="float">
              <div className="w-44 h-44 sm:w-56 sm:h-56 lg:w-96 lg:h-96 rounded-full border-2 border-emerald-400/50 bg-gradient-to-br from-emerald-400/20 to-teal-600/20 overflow-hidden glow">
                <img
                  src="/photos/profile.jpg"
                  alt="Danish Shakil"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="slide-in-left mb-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-4 leading-tight">
                I HELP LEADERS
              </h1>
            </div>

            <div className="fade-in mb-6">
              <p className="typewriter text-xl sm:text-2xl md:text-3xl">
                TURN AI INTO ROI
              </p>
            </div>

            <div className="slide-in-left mb-6">
              <p className="text-slate-400 text-base md:text-xl mb-4">
                <span className="text-emerald-400 font-semibold">Danish Shakil</span><br/>
                <span className="text-emerald-300">AI Solutions Architect & Strategy Consultant</span>
              </p>
            </div>

            <div className="fade-in flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/contact" className="btn-primary group">
                📅 Free Consultation
                <span className="inline-block group-hover:translate-x-2 transition">→</span>
              </Link>
              <Link href="/projects" className="btn-secondary group">
                See Portfolio
                <span className="inline-block group-hover:translate-x-2 transition">→</span>
              </Link>
            </div>

            <div className="mt-10 flex justify-center lg:justify-start">
              <p className="text-emerald-400 text-sm font-semibold flex items-center gap-2">
                <span className="inline-block w-8 h-0.5 bg-gradient-to-r from-emerald-400 to-transparent"></span>
                Reducing AI latency
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Services Highlight */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gradient-to-b from-slate-800/50 to-slate-900 border-t border-emerald-500/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold mb-12 text-slate-100">What I Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div 
                key={service.id} 
                className="glass group hover:glow p-6 rounded-lg transition-all duration-300 cursor-pointer"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-100 mb-3 group-hover:text-emerald-400 transition">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold mb-12 text-slate-100">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.slug}`}>
                <div className="glass group rounded-lg overflow-hidden hover:glow transition-all duration-300 cursor-pointer h-full flex flex-col">
                  <div className="relative h-48 bg-gradient-to-br from-emerald-500/20 to-teal-600/20 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    {project.featured_image ? (
                      <img
                        src={project.featured_image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-slate-500">Project Image</span>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-emerald-400 transition">{project.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 flex-grow">{project.description}</p>
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs bg-emerald-500/10 text-emerald-300 px-3 py-1 rounded border border-emerald-500/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/projects" className="btn-secondary inline-block">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gradient-to-r from-slate-800 via-emerald-900/20 to-slate-800 border-t border-emerald-500/20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="text-2xl sm:text-4xl font-bold mb-6 text-slate-100">Ready to Transform Your AI Strategy?</h2>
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