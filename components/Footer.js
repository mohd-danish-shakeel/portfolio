import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 border-t border-emerald-500/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand - full width on smallest screens */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-bold text-xl bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-3">
              DANISH SHAKIL
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              AI Solutions Architect helping leaders turn AI into measurable ROI.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-slate-100 mb-3 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {[['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/projects', 'Projects']].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-slate-400 hover:text-emerald-400 transition">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-slate-100 mb-3 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm">
              {['AI Chatbots', 'Doc Processing', 'LLM Integration', 'AI Strategy'].map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-slate-400 hover:text-emerald-400 transition">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-slate-100 mb-3 text-sm uppercase tracking-wider">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:mohd.danish.shakil@gmail.com" className="text-slate-400 hover:text-emerald-400 transition">Email</a>
              </li>
              <li>
                <a href="https://github.com/mohd-danish-shakeel" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-400 transition">GitHub</a>
              </li>
              <li>
                <a href="https://x.com/_md_shakil" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-400 transition">Twitter / X</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-500/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-slate-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Danish Shakil. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/" className="text-slate-500 hover:text-emerald-400 text-xs transition">Privacy Policy</Link>
            <Link href="/" className="text-slate-500 hover:text-emerald-400 text-xs transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}