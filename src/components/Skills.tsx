import { useInView } from '../hooks/useInView';

const SKILL_GROUPS = [
  {
    label: 'Frontend',
    core: ['React.js', 'TypeScript', 'Next.js', 'JavaScript'],
    secondary: [
      'Redux', 'TanStack Query', 'React Native', 'Expo', 'React Router',
      'Responsive Development', 'Component Architecture', 'State Management',
      'Code Splitting', 'Pagination',
    ],
  },
  {
    label: 'Backend',
    core: ['Node.js', 'Express.js'],
    secondary: [
      'REST API Design', 'JWT Authentication', 'RBAC', 'Transaction Management',
      'Asynchronous Processing', 'Multi-Tenant Architecture',
    ],
  },
  {
    label: 'Databases',
    core: ['PostgreSQL', 'Microsoft SQL Server'],
    secondary: [
      'SQLite', 'SQL', 'Sequelize', 'Relational Modelling', 'Stored Procedures',
      'Query Optimization', 'Indexing', 'Transactions', 'Row-Level Locking',
      'Concurrency Control',
    ],
  },
  {
    label: 'DevOps & Tools',
    core: ['Git', 'Docker', 'Jenkins'],
    secondary: ['GitHub', 'Microsoft IIS', 'Nginx', 'CI/CD', 'Deployment Automation'],
  },
  {
    label: 'AI Integration',
    core: ['LLM APIs', 'Text-to-SQL'],
    secondary: ['RAG', 'Embeddings', 'Vector Similarity Search', 'Prompt Context', 'Context-Aware ERP'],
  },
];

export default function Skills() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="skills" style={{ padding: '96px 0 112px', background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`section-animate${inView ? ' in-view' : ''}`}>
          <div
            className="font-mono-code uppercase mb-4"
            style={{ fontSize: '11px', color: 'var(--accent)', letterSpacing: '0.14em' }}
          >
            Technical Expertise
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-14">
            <h2
              className="font-display font-bold"
              style={{ fontSize: 'clamp(32px, 4vw, 48px)', color: 'var(--text)' }}
            >
              What I work with
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--muted)', maxWidth: '300px', lineHeight: 1.7 }}>
              Highlighted technologies are my primary focus. Others are part of my working knowledge.
            </p>
          </div>

          {/* Core stack callout */}
          <div
            style={{
              borderRadius: '16px',
              border: '1px solid rgba(var(--accent-rgb),0.25)',
              background: 'rgba(var(--accent-rgb),0.06)',
              padding: '24px 28px',
              marginBottom: '40px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
            }}
          >
            <span
              className="font-mono-code uppercase"
              style={{ fontSize: '10px', color: 'var(--accent)', letterSpacing: '0.14em', marginRight: '8px' }}
            >
              Core Stack
            </span>
            {['React.js', 'TypeScript', 'Node.js', 'Express.js'].map(tech => (
              <span
                key={tech}
                className="font-display font-semibold"
                style={{
                  fontSize: '14px',
                  padding: '6px 16px',
                  borderRadius: '8px',
                  background: 'rgba(var(--accent-rgb),0.15)',
                  border: '1px solid rgba(var(--accent-rgb),0.4)',
                  color: 'var(--accent-strong)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Skill groups */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SKILL_GROUPS.map(group => (
              <div
                key={group.label}
                style={{
                  borderRadius: '16px',
                  border: '1px solid var(--border)',
                  background: 'var(--surface-2)',
                  padding: '28px',
                }}
              >
                <div
                  className="font-mono-code uppercase mb-5"
                  style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.14em' }}
                >
                  {group.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.core.map(tech => (
                    <span
                      key={tech}
                      className="font-mono-code"
                      style={{
                        fontSize: '12px',
                        padding: '5px 12px',
                        borderRadius: '7px',
                        background: 'rgba(var(--accent-rgb),0.1)',
                        border: '1px solid rgba(var(--accent-rgb),0.35)',
                        color: 'var(--accent-strong)',
                        fontWeight: 500,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {group.secondary.map(tech => (
                    <span
                      key={tech}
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
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
