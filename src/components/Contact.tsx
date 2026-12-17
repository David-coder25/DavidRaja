import { useInView } from '../hooks/useInView';

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: 'davidraja4013@gmail.com',
    href: 'mailto:davidraja4013@gmail.com',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" transform="scale(0.75) translate(3,3)" />
        <polyline points="22,6 12,13 2,6" transform="scale(0.75) translate(3,3)" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/davidraja25',
    href: 'https://linkedin.com/in/davidraja25',
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'GitHub Profile',
    href: 'https://github.com/David-coder25',
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+91 91595 78900',
    href: 'tel:+919159578900',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.33 1.78.62 2.63a2 2 0 01-.45 2.11L8 9.73a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0122 16.92z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="contact" style={{ padding: '96px 0 112px', background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`section-animate${inView ? ' in-view' : ''}`}>
          <div
            style={{
              borderRadius: '24px',
              border: '1px solid var(--border)',
              background: 'var(--bg)',
              padding: 'clamp(40px, 6vw, 80px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Background glow */}
            <div
              style={{
                position: 'absolute',
                top: '-100px',
                right: '-100px',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'radial-gradient(ellipse at center, rgba(var(--accent-rgb),0.1) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left: Text */}
              <div>
                <div
                  className="font-mono-code uppercase mb-4"
                  style={{ fontSize: '11px', color: 'var(--accent)', letterSpacing: '0.14em' }}
                >
                  Get in Touch
                </div>
                <h2
                  className="font-display font-bold leading-tight mb-6"
                  style={{ fontSize: 'clamp(32px, 4vw, 52px)', color: 'var(--text)' }}
                >
                  Let's build something
                  <br />
                  <span style={{ color: 'var(--muted)' }}>meaningful.</span>
                </h2>
                <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '36px', maxWidth: '420px' }}>
                  I'm open to new opportunities and always happy to connect.
                  Whether you have a role in mind, a project to discuss, or
                  just want to say hello — reach out.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="mailto:davidraja4013@gmail.com"
                    style={{
                      padding: '13px 28px',
                      borderRadius: '10px',
                      background: 'var(--accent)',
                      color: '#fff',
                      fontSize: '14px',
                      fontWeight: 600,
                      textDecoration: 'none',
                      display: 'inline-block',
                      transition: 'background 0.2s, transform 0.2s',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'var(--accent-hover)';
                      (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'var(--accent)';
                      (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                    }}
                  >
                    Let's Connect
                  </a>
                  <a
                    href="/resume.pdf"
                    download="DavidRaja_Resume.pdf"
                    style={{
                      padding: '13px 28px',
                      borderRadius: '10px',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                      fontSize: '14px',
                      fontWeight: 600,
                      textDecoration: 'none',
                      display: 'inline-block',
                      transition: 'border-color 0.2s, color 0.2s',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--accent)';
                      (e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent-strong)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)';
                      (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text)';
                    }}
                  >
                    Download Resume
                  </a>
                </div>
              </div>

              {/* Right: Contact links */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {CONTACT_LINKS.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '18px 20px',
                      borderRadius: '14px',
                      border: '1px solid var(--border)',
                      background: 'var(--surface)',
                      textDecoration: 'none',
                      transition: 'border-color 0.25s, background 0.25s',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLAnchorElement;
                      el.style.borderColor = 'rgba(var(--accent-rgb),0.35)';
                      el.style.background = 'var(--surface-2)';
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLAnchorElement;
                      el.style.borderColor = 'var(--border)';
                      el.style.background = 'var(--surface)';
                    }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'rgba(var(--accent-rgb),0.1)',
                        border: '1px solid rgba(var(--accent-rgb),0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--accent)',
                        flexShrink: 0,
                      }}
                    >
                      {link.icon}
                    </div>
                    <div>
                      <div
                        className="font-mono-code uppercase"
                        style={{ fontSize: '9px', color: 'var(--muted)', letterSpacing: '0.12em', marginBottom: '3px' }}
                      >
                        {link.label}
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 500 }}>
                        {link.value}
                      </div>
                    </div>
                    <div style={{ marginLeft: 'auto', color: 'var(--muted)' }}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M3 7h8M7 3l4 4-4 4" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
