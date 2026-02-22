'use client';

const testimonials = [
  {
    id: 1,
    role: 'Lead AI Engineer (LLM Systems, Agents, Tooling)',
    period: 'Jan 29, 2026 – Feb 6, 2026',
    rating: 5.0,
    quote:
      'Danish did an excellent job stabilising our LLM workflows. He quickly identified issues in agent orchestration, tool calls, and prompt logic, and fixed them in a clean, production-ready way. Strong understanding of OpenAI, LangChain, and complex AI pipelines. Reliable, fast, and highly effective, would definitely work with him again.',
    tags: ['Reliable', 'Collaborative', 'Committed to Quality', 'Clear Communicator', 'Accountable for Outcomes'],
    initials: 'AI',
    tilt: -1.8,
    offsetX: -10,
  },
  {
    id: 2,
    role: 'AI Automation & n8n Integration',
    period: '2025',
    rating: 5.0,
    quote:
      'Great experience overall. He delivered on time, solved the problem without unnecessary complexity, and demonstrated strong expertise in AI automation and n8n. I would definitely recommend him to anyone looking for reliable automation or AI integration work and would happily work with him again.',
    tags: ['Reliable', 'Collaborative', 'Committed to Quality', 'Solution Oriented', 'Accountable for Outcomes'],
    initials: 'n8',
    tilt: 1.5,
    offsetX: 10,
  },
];

function Stars() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 20 20" fill="#f59e0b">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span style={{ color: '#f59e0b', fontWeight: 700, fontSize: '0.78rem', marginLeft: '4px' }}>5.0</span>
    </div>
  );
}

function TestimonialCard({ t }) {
  return (
    <div style={{
      transform: `rotate(${t.tilt}deg) translateX(${t.offsetX}px)`,
      marginBottom: '32px',
      filter: 'drop-shadow(0 24px 40px rgba(0,0,0,0.6))',
      transition: 'transform 0.3s ease',
    }}>
      <div style={{
        background: 'rgba(15, 23, 42, 0.97)',
        border: '1px solid rgba(16, 185, 129, 0.25)',
        borderRadius: '20px',
        padding: '28px',
        backdropFilter: 'blur(20px)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
            <div style={{
              flexShrink: 0,
              width: '44px', height: '44px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #10b981, #0d9488)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid rgba(16,185,129,0.5)',
              fontSize: '0.78rem', fontWeight: 800, color: 'white',
            }}>
              {t.initials}
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.85rem', lineHeight: 1.3, marginBottom: '3px' }}>{t.role}</p>
              <p style={{ color: '#475569', fontSize: '0.72rem' }}>{t.period}</p>
            </div>
          </div>
          {/* Upwork badge */}
          <div style={{
            flexShrink: 0, display: 'flex', alignItems: 'center', gap: '5px',
            background: 'rgba(111,218,68,0.08)', border: '1px solid rgba(111,218,68,0.25)',
            borderRadius: '999px', padding: '4px 10px',
          }}>
            <svg viewBox="0 0 32 32" width="13" height="13">
              <circle cx="16" cy="16" r="16" fill="#6FDA44"/>
              <text x="16" y="22" textAnchor="middle" fontSize="15" fontWeight="bold" fill="white">U</text>
            </svg>
            <span style={{ color: '#6FDA44', fontSize: '0.68rem', fontWeight: 700 }}>Upwork</span>
          </div>
        </div>

        <Stars />

        <blockquote style={{ margin: '14px 0 18px', paddingLeft: '14px', borderLeft: '2px solid rgba(16,185,129,0.35)' }}>
          <p style={{ color: '#cbd5e1', fontSize: '0.875rem', lineHeight: 1.75, fontStyle: 'italic' }}>
            "{t.quote}"
          </p>
        </blockquote>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {t.tags.map((tag) => (
            <span key={tag} style={{
              fontSize: '0.68rem', fontWeight: 600, padding: '3px 10px', borderRadius: '999px',
              color: '#6ee7b7', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)',
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section style={{
      padding: '80px 24px 100px',
      background: 'linear-gradient(to bottom, #0f172a, #020617)',
      borderTop: '1px solid rgba(16,185,129,0.1)',
    }}>
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>

        {/* Heading */}
        <div style={{ marginBottom: '56px', textAlign: 'center' }}>
          <p style={{ color: '#10b981', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '10px' }}>
            ✦ Client Feedback ✦
          </p>
          <h2 style={{ color: '#f1f5f9', fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: '8px' }}>
            What Clients Say
          </h2>
          <p style={{ color: '#475569', fontSize: '0.9rem' }}>
            Reviews from Upwork
          </p>
        </div>

        {/* Both cards — always visible, slightly tilted */}
        <div>
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </div>

        {/* Verified badge */}
        <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(16,185,129,0.15)',
            borderRadius: '999px', padding: '8px 18px', backdropFilter: 'blur(10px)',
          }}>
            <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Verified on</span>
            <span style={{ color: '#6FDA44', fontWeight: 700, fontSize: '0.8rem' }}>Upwork</span>
            <span style={{ color: '#f59e0b', fontWeight: 700, fontSize: '0.8rem' }}>★ 5.0</span>
          </div>
        </div>
      </div>
    </section>
  );
}