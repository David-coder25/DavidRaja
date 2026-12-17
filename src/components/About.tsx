import { useInView } from '../hooks/useInView';

const STACK_MAP = [
  { label: 'Frontend', tech: 'React.js + TypeScript' },
  { label: 'Backend', tech: 'Node.js + Express.js' },
  { label: 'Database', tech: 'PostgreSQL · MSSQL' },
  { label: 'Mobile', tech: 'React Native' },
];

export default function About() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="about" style={{ padding: '96px 0 112px' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center section-animate${inView ? ' in-view' : ''}`}
        >
          {/* Left: Content */}
          <div>
            <div
              className="font-mono-code uppercase mb-4"
              style={{ fontSize: '11px', color: 'var(--accent)', letterSpacing: '0.14em' }}
            >
              About
            </div>
            <h2
              className="font-display font-bold leading-tight mb-6"
              style={{ fontSize: 'clamp(32px, 4vw, 48px)', color: 'var(--text)' }}
            >
              I build things that
              <br />
              <span style={{ color: 'var(--muted)' }}>actually work.</span>
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '15px' }}>
                I'm a Full Stack Developer with 3 years of experience designing, developing and
                maintaining production applications across ERP, product lifecycle management and
                inspection platforms. My work spans React/TypeScript interfaces, Node.js APIs,
                relational databases and offline-first mobile systems.
              </p>
              <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '15px' }}>
                I specialize in multi-tenant architecture and transactional systems: procurement,
                inventory, production, quality control and approval workflows. I understand that
                these applications require concurrency control, data integrity and precise rollback
                handling to remain reliable under real-world use.
              </p>
              <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '15px' }}>
                At ASK Technology, I also integrate LLMs into enterprise workflows, including
                natural-language Text-to-SQL and RAG-based ERP assistance. I have also automated
                deployment through Jenkins and helped improve release times from approximately
                45 minutes to 8 minutes.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5 mt-8">
              {STACK_MAP.map(item => (
                <div key={item.label}>
                  <span
                    className="font-mono-code uppercase block mb-1"
                    style={{ fontSize: '9px', color: 'var(--accent)', letterSpacing: '0.14em' }}
                  >
                    {item.label}
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 500 }}>
                    {item.tech}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Abstract visual */}
          <div className="relative flex items-center justify-center" style={{ height: '380px' }}>
            {/* Recognition card */}
            <div
              style={{
                position: 'absolute',
                top: '10px',
                right: '0',
                padding: '16px 18px',
                borderRadius: '14px',
                border: '1px solid var(--border)',
                background: 'var(--surface)',
                maxWidth: '200px',
                zIndex: 2,
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)', marginBottom: '4px', lineHeight: 1.4 }}>
                Bachelor of Engineering
              </div>
              <div className="font-mono-code" style={{ fontSize: '10px', color: 'var(--muted)' }}>
                Electronics & Communication
              </div>
              <div className="font-mono-code" style={{ fontSize: '9px', color: 'var(--muted)', marginTop: '4px' }}>
                DMI Engineering College · 2018–2022
              </div>
            </div>

            {/* Abstract geometry */}
            <div style={{ position: 'relative', width: '260px', height: '260px' }}>
              {/* Outer ring */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  border: '1px solid rgba(var(--accent-rgb),0.15)',
                  animation: 'spin-slow 22s linear infinite',
                }}
              />
              {/* Mid ring */}
              <div
                style={{
                  position: 'absolute',
                  inset: '32px',
                  borderRadius: '50%',
                  border: '1px solid rgba(var(--accent-rgb),0.22)',
                  animation: 'spin-slow-rev 15s linear infinite',
                }}
              />
              {/* Inner */}
              <div
                style={{
                  position: 'absolute',
                  inset: '72px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(var(--accent-rgb),0.18), rgba(var(--accent-2-rgb),0.08))',
                  border: '1px solid rgba(var(--accent-rgb),0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: '2px',
                }}
              >
                <div
                  className="font-display font-black"
                  style={{ fontSize: '28px', color: 'var(--text)', lineHeight: 1 }}
                >
                  3
                </div>
                <div
                  className="font-mono-code uppercase"
                  style={{ fontSize: '8px', color: 'var(--muted)', letterSpacing: '0.14em' }}
                >
                  Years
                </div>
              </div>

              {/* Orbit dots — outer ring */}
              {[0, 90, 180, 270].map(deg => (
                <div
                  key={deg}
                  style={{
                    position: 'absolute',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    boxShadow: '0 0 8px rgba(var(--accent-rgb),0.7)',
                    top: `calc(50% + ${Math.sin((deg * Math.PI) / 180) * 128}px - 4px)`,
                    left: `calc(50% + ${Math.cos((deg * Math.PI) / 180) * 128}px - 4px)`,
                  }}
                />
              ))}

              {/* Orbit dots — mid ring */}
              {[45, 135, 225, 315].map(deg => (
                <div
                  key={deg}
                  style={{
                    position: 'absolute',
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: 'var(--accent-2)',
                    opacity: 0.6,
                    top: `calc(50% + ${Math.sin((deg * Math.PI) / 180) * 96}px - 2.5px)`,
                    left: `calc(50% + ${Math.cos((deg * Math.PI) / 180) * 96}px - 2.5px)`,
                  }}
                />
              ))}
            </div>

            {/* Company tag */}
            <div
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '0',
                padding: '10px 16px',
                borderRadius: '10px',
                border: '1px solid var(--border)',
                background: 'var(--surface)',
              }}
            >
              <div className="font-mono-code" style={{ fontSize: '10px', color: 'var(--muted)', marginBottom: '2px', letterSpacing: '0.08em' }}>
                Current Employer
              </div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>
                ASK Technology
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
