const VALUES = [
  { label: '3 Years', sub: 'Professional Experience' },
  { label: 'React · Node · SQL', sub: 'Core Technology Stack' },
  { label: 'ERP · Inspection · PLM', sub: 'Production Domains' },
  { label: 'LLMs · Text-to-SQL', sub: 'AI Integration' },
];

export default function ValueStrip() {
  return (
    <section style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div
          className="grid grid-cols-2 lg:grid-cols-4"
          style={{ gap: '1px', background: 'var(--border)' }}
        >
          {VALUES.map((v, i) => (
            <div
              key={i}
              style={{
                background: 'var(--surface)',
                padding: '28px 32px',
              }}
            >
              <div
                className="font-display font-bold mb-1.5"
                style={{ fontSize: '18px', color: 'var(--text)' }}
              >
                {v.label}
              </div>
              <div
                className="font-mono-code uppercase"
                style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.1em' }}
              >
                {v.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
