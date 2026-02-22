import Link from 'next/link';
import { getAllProjects } from '@/lib/content';

export const metadata = {
  title: 'Projects - AI Solutions & Consulting Portfolio',
  description: 'View my case studies and completed projects in AI architecture, implementation, and consulting.',
};

export default function Projects() {
  const projects = getAllProjects();

  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 py-16 md:py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-b border-emerald-500/10 grid-bg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 text-slate-100 slide-in-left">Projects & Case Studies</h1>
          <p className="text-base md:text-xl text-slate-400 fade-in">
            Explore the work I've done helping organizations implement AI solutions and transform their operations.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 md:px-12 lg:px-16 py-16 md:py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.slug}`}>
                <div className="glass group rounded-lg overflow-hidden hover:glow transition-all duration-300 cursor-pointer h-full flex flex-col">
                  <div className="relative h-44 bg-gradient-to-br from-emerald-500/20 to-teal-600/20 flex items-center justify-center overflow-hidden">
                    {project.featured_image ? (
                      <img
                        src={project.featured_image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <span className="text-slate-500 text-sm">Project Image</span>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-base font-bold text-slate-100 mb-2 group-hover:text-emerald-400 transition">{project.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 flex-grow leading-relaxed">{project.description}</p>
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-emerald-500/10 text-emerald-300 px-2 py-1 rounded border border-emerald-500/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 lg:px-16 py-16 md:py-20 bg-gradient-to-r from-slate-800 via-emerald-900/20 to-slate-800 border-t border-emerald-500/20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-slate-100">Interested in a Project?</h2>
          <p className="text-base md:text-lg text-slate-400 mb-8">
            Whether you need AI implementation, strategy consulting, or architecture design, let's talk.
          </p>
          <Link href="/contact" className="btn-primary inline-flex">
            Start a Project →
          </Link>
        </div>
      </section>
    </div>
  );
}