
import Link from 'next/link';
import { getAllProjects, getProjectBySlug } from '@/lib/content';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }
  return {
    title: `${project.title} - Projects`,
    description: project.description,
  };
}

export default async function ProjectDetail({ params }) {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);
  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === resolvedParams.slug);
  const nextProject = allProjects[currentIndex + 1];
  const previousProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;

  if (!project) {
    notFound();
  }

  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 py-12 bg-gradient-to-b from-slate-800/50 to-slate-900 border-b border-emerald-500/10">
        <div className="max-w-4xl mx-auto">
          <Link href="/projects" className="text-emerald-400 hover:text-emerald-300 mb-4 inline-flex items-center transition">
            ← Back to Projects
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">{project.title}</h1>
          <p className="text-xl text-slate-300 mb-6">{project.description}</p>
          <div className="flex gap-4 flex-wrap mb-8">
            {project.tags.map((tag) => (
              <span key={tag} className="text-sm bg-emerald-500/10 text-emerald-300 px-4 py-2 rounded border border-emerald-500/30">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {project.featured_image && (
        <section className="px-6 md:px-12 lg:px-16 py-8 bg-slate-900/50 border-b border-emerald-500/10">
          <div className="max-w-4xl mx-auto">
            <div className="relative h-96 bg-gradient-to-br from-emerald-500/20 to-teal-600/20 rounded overflow-hidden">
              <img
                src={project.featured_image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Project Details */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-slate-900/50 border-b border-emerald-500/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {project.client && (
              <div>
                <h3 className="text-sm font-bold uppercase text-emerald-400 mb-2">Client</h3>
                <p className="text-lg font-semibold text-slate-100">{project.client}</p>
              </div>
            )}
            {project.duration && (
              <div>
                <h3 className="text-sm font-bold uppercase text-emerald-400 mb-2">Duration</h3>
                <p className="text-lg font-semibold text-slate-100">{project.duration}</p>
              </div>
            )}
            {project.result && (
              <div>
                <h3 className="text-sm font-bold uppercase text-emerald-400 mb-2">Result</h3>
                <p className="text-lg font-semibold text-slate-100">{project.result}</p>
              </div>
            )}
          </div>

          <div className="prose prose-sm max-w-none mb-12">
            <h2 className="text-3xl font-bold text-slate-100 mb-6">Overview</h2>
            <div className="text-slate-300 space-y-4 mb-12">
              {project.content.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="leading-relaxed">{paragraph.trim()}</p>
              ))}
            </div>
          </div>

          {project.challenge && (
            <div className="mb-12 p-8 bg-slate-800/50 rounded-lg border border-emerald-500/20">
              <h3 className="text-2xl font-bold text-slate-100 mb-4">The Challenge</h3>
              <p className="text-slate-300 text-lg leading-relaxed">{project.challenge}</p>
            </div>
          )}

          {project.solution && (
            <div className="mb-12 p-8 bg-slate-800/50 rounded-lg border border-emerald-500/20">
              <h3 className="text-2xl font-bold text-slate-100 mb-4">The Solution</h3>
              <p className="text-slate-300 text-lg leading-relaxed">{project.solution}</p>
            </div>
          )}

          {project.outcomes && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-slate-100 mb-6">Key Outcomes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.outcomes.map((outcome, idx) => (
                  <div key={idx} className="p-4 border border-emerald-500/30 rounded-lg bg-emerald-500/5">
                    <p className="text-slate-300 flex items-start">
                      <span className="text-emerald-400 mr-3 font-bold">✓</span>
                      {outcome}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Video Demo (if available) */}
      {project.demo_video && (
        <section className="px-6 md:px-12 lg:px-16 py-20 bg-slate-900/50 border-b border-emerald-500/10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-100 mb-8">Demo & Walkthrough</h2>
            <div className="relative bg-slate-950 rounded-lg overflow-hidden" style={{ paddingBottom: '56.25%', height: 0 }}>
              <video
                controls
                className="absolute top-0 left-0 w-full h-full"
                poster={project.featured_image}
              >
                <source src={project.demo_video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </section>
      )}

      {/* Technologies Used */}
      {project.technologies && (
        <section className="px-6 md:px-12 lg:px-16 py-20 bg-slate-900/50 border-b border-emerald-500/10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-100 mb-8">Technologies & Tools</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {project.technologies.map((tech, idx) => (
                <div key={idx} className="p-4 bg-emerald-500/10 rounded-lg text-center border border-emerald-500/30 hover:border-emerald-500/50 transition">
                  <p className="font-semibold text-slate-200 text-sm">{tech}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation to next/previous projects */}
      <section className="px-6 md:px-12 lg:px-16 py-16 bg-slate-900/50 border-t border-emerald-500/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {previousProject ? (
              <Link href={`/projects/${previousProject.slug}`}>
                <div className="p-6 border border-emerald-500/30 rounded-lg hover:border-emerald-400 hover:bg-emerald-500/5 transition cursor-pointer">
                  <p className="text-sm text-emerald-400 mb-2">← Previous Project</p>
                  <p className="font-bold text-lg text-slate-100 hover:text-emerald-400 transition">{previousProject.title}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextProject ? (
              <Link href={`/projects/${nextProject.slug}`}>
                <div className="p-6 border border-emerald-500/30 rounded-lg hover:border-emerald-400 hover:bg-emerald-500/5 transition cursor-pointer text-right">
                  <p className="text-sm text-emerald-400 mb-2">Next Project →</p>
                  <p className="font-bold text-lg text-slate-100 hover:text-emerald-400 transition">{nextProject.title}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gradient-to-r from-slate-800 via-emerald-900/20 to-slate-800 border-t border-emerald-500/20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-100 mb-6">Like What You See?</h2>
          <p className="text-lg text-slate-300 mb-8">
            Let's discuss how similar expertise can benefit your organization.
          </p>
          <Link href="/contact" className="inline-block px-8 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg hover:from-emerald-400 hover:to-emerald-500 transition font-medium shadow-lg shadow-emerald-500/20">
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
