'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Build a mailto link so the message actually reaches your inbox
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    const mailtoLink = `mailto:mohd.danish.shakil@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;

    // Open the user's mail client with the pre-filled message
    window.location.href = mailtoLink;

    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-b border-emerald-500/10 grid-bg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-black mb-6 text-slate-100 slide-in-left">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-slate-400 fade-in">
            Have a project in mind or want to discuss your AI strategy? I&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-slate-900">
        <div className="max-w-2xl mx-auto">
          <div className="glass p-8 md:p-12 rounded-lg">
            {submitted && (
              <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                <p className="text-emerald-300 font-semibold">
                  ✓ Your mail client has opened with the message pre-filled. Hit send and I'll get back to you soon!
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2 text-slate-300">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-emerald-400 text-slate-100 placeholder-slate-500 transition"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2 text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-emerald-400 text-slate-100 placeholder-slate-500 transition"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold mb-2 text-slate-300">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-emerald-400 text-slate-100 placeholder-slate-500 transition"
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2 text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-emerald-400 text-slate-100 placeholder-slate-500 resize-none transition"
                  placeholder="Tell me about your project or question..."
                />
              </div>

              <button
                type="submit"
                className="w-full btn-primary justify-center"
              >
                Send Message →
              </button>

              <p className="text-slate-500 text-xs text-center">
                Clicking &quot;Send Message&quot; will open your email client with this message pre-filled.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-slate-900/50 border-t border-emerald-500/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-slate-100">Other Ways to Connect</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="glass p-8 rounded-lg hover:glow transition-all duration-300">
              <h3 className="text-emerald-400 font-bold text-lg mb-3">📧 Email</h3>
              <a
                href="mailto:mohd.danish.shakil@gmail.com"
                className="text-slate-300 hover:text-emerald-400 transition font-semibold"
              >
                mohd.danish.shakil@gmail.com
              </a>
            </div>

            <div className="glass p-8 rounded-lg hover:glow transition-all duration-300">
              <h3 className="text-emerald-400 font-bold text-lg mb-3">🐙 GitHub</h3>
              {/* Fixed: removed duplicate https:// */}
              <a
                href="https://github.com/mohd-danish-shakeel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-emerald-400 transition font-semibold"
              >
                github.com/mohd-danish-shakeel
              </a>
            </div>

            <div className="glass p-8 rounded-lg hover:glow transition-all duration-300">
              <h3 className="text-emerald-400 font-bold text-lg mb-3">𝕏 Twitter / X</h3>
              <a
                href="https://x.com/_md_shakil"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-emerald-400 transition font-semibold"
              >
                x.com/_md_shakil
              </a>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}