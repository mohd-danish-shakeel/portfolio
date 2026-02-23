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

            {/* Email */}
            <div className="glass p-8 rounded-lg hover:glow transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <h3 className="text-emerald-400 font-bold text-lg">Email</h3>
              </div>
              <a href="mailto:mohd.danish.shakil@gmail.com" className="text-slate-300 hover:text-emerald-400 transition font-semibold">
                mohd.danish.shakil@gmail.com
              </a>
            </div>

            {/* GitHub */}
            <div className="glass p-8 rounded-lg hover:glow transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
                <h3 className="text-emerald-400 font-bold text-lg">GitHub</h3>
              </div>
              <a href="https://github.com/mohd-danish-shakeel" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-emerald-400 transition font-semibold">
                github.com/mohd-danish-shakeel
              </a>
            </div>

            {/* Twitter / X */}
            <div className="glass p-8 rounded-lg hover:glow transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <h3 className="text-emerald-400 font-bold text-lg">Twitter / X</h3>
              </div>
              <a href="https://x.com/_md_shakil" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-emerald-400 transition font-semibold">
                x.com/_md_shakil
              </a>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}