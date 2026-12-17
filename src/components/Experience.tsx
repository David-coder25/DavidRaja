import { useInView } from '../hooks/useInView';

const TECH = ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'SQL Server', 'JWT', 'LLMs', 'Jenkins', 'Docker'];

const RESPONSIBILITIES = [
  'Developed and maintained 3+ production applications spanning ERP, product lifecycle management and inspection management across frontend, backend, database and production support.',
  'Designed complex workflows for procurement, inventory, production, quality control and approvals, emphasizing transactional integrity, multi-tenancy and database performance.',
  'Built and maintained hosting deployments with Microsoft IIS and Nginx, and developed Jenkins CI/CD pipelines that reduced deployment time from approximately 45 minutes to 8 minutes.',
];

export default function Experience() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="experience" style={{ padding: '96px 0 112px', background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`section-animate${inView ? ' in-view' : ''}`}>
          <div
            className="font-mono-code uppercase mb-4"
            style={{ fontSize: '11px', color: 'var(--accent)', letterSpacing: '0.14em' }}
          >
            Experience
          </div>
          <h2
            className="font-display font-bold mb-16"
            style={{ fontSize: 'clamp(32px, 4vw, 48px)', color: 'var(--text)' }}
          >
            Where I've worked
          </h2>

          <div className="relative">
            {/* Timeline line — desktop */}
            <div
              className="hidden lg:block absolute"
              style={{
                left: 0,
                top: 0,
                bottom: 0,
                width: '1px',
                background: 'linear-gradient(to bottom, var(--accent), var(--border) 80%)',
              }}
            />

            <div style={{ paddingLeft: '0' }} className="lg:pl-12">
              {/* Timeline dot */}
              <div
                className="hidden lg:block absolute"
                style={{
                  left: '-5px',
                  top: '28px',
                  width: '11px',
                  height: '11px',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  boxShadow: '0 0 12px rgba(var(--accent-rgb),0.7)',
                }}
              />

              {/* Experience card */}
              <div
                style={{
                  borderRadius: '20px',
                  border: '1px solid var(--border)',
                  background: 'var(--surface-2)',
                  padding: '40px 44px',
                  transition: 'border-color 0.3s',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(var(--accent-rgb),0.35)')}
                onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)')}
              >
                {/* Header */}
                <div
                  className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6"
                >
                  <div>
                    <h3
                      className="font-display font-bold mb-1"
                      style={{ fontSize: '24px', color: 'var(--text)' }}
                    >
                      Full Stack Developer
                    </h3>
                    <div style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '15px' }}>
                      ASK Technology
                    </div>
                  </div>
                  <div
                    className="font-mono-code"
                    style={{
                      fontSize: '12px',
                      color: 'var(--muted)',
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      padding: '8px 16px',
                      whiteSpace: 'nowrap',
                      alignSelf: 'flex-start',
                    }}
                  >
                    Nov 2023 – Nov 2026
                  </div>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {TECH.map(t => (
                    <span
                      key={t}
                      className="font-mono-code"
                      style={{
                        fontSize: '11px',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        color: 'var(--muted)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Responsibilities */}
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {RESPONSIBILITIES.map((item, i) => (
                    <li
                      key={i}
                      style={{ display: 'flex', gap: '12px', fontSize: '14px', color: 'var(--muted)', lineHeight: 1.75 }}
                    >
                      <span
                        style={{
                          marginTop: '9px',
                          width: '5px',
                          height: '5px',
                          borderRadius: '50%',
                          background: 'var(--accent)',
                          flexShrink: 0,
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
