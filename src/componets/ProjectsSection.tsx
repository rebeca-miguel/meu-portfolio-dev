import { useState } from 'react';
import { ExternalLink, GraduationCap } from 'lucide-react';
import { projects } from '../data/portfolioData.ts';

interface Props {
    theme: {
        surface: string;
        border: string;
        text: string;
        muted: string;
        accent: string;
        accentSoft: string;
    };
}

const categories = ['Todos', 'Full-Stack', 'Back-end', 'Cloud'] as const;

export default function ProjectsSection({ theme }: Props) {
    const [selected, setSelected] = useState<(typeof categories)[number]>('Todos');

    const filtered =
        selected === 'Todos'
            ? projects
            : projects.filter((p) => p.category === selected);

    return (
        <section id="projetos" style={{ display: 'grid', gap: '24px' }}>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '16px',
                }}
            >
                <h2
                    style={{
                        fontSize: '1.6rem',
                        margin: 0,
                        color: theme.text,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                    }}
                >
                    <GraduationCap color={theme.accent} /> Projetos em Destaque
                </h2>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {categories.map((cat) => {
                        const active = selected === cat;
                        return (
                            <button
                                key={cat}
                                onClick={() => setSelected(cat)}
                                style={{
                                    padding: '6px 14px',
                                    borderRadius: '999px',
                                    border: `1px solid ${active ? theme.accent : theme.border}`,
                                    backgroundColor: active ? theme.accent : theme.surface,
                                    color: active ? '#06281e' : theme.muted,
                                    fontWeight: 600,
                                    fontSize: '0.85rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                }}
                            >
                                {cat}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                    gap: '18px',
                }}
            >
                {filtered.map((project) => (
                    <article
                        key={project.title}
                        style={{
                            backgroundColor: theme.surface,
                            border: `1px solid ${theme.border}`,
                            borderRadius: '14px',
                            padding: '24px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            gap: '16px',
                        }}
                    >
                        <div>
              <span
                  style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: theme.accent,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                  }}
              >
                {project.category}
              </span>
                            <h3 style={{ margin: '8px 0 10px', color: theme.text }}>
                                {project.title}
                            </h3>
                            <p style={{ color: theme.muted, lineHeight: 1.6, margin: 0 }}>
                                {project.description}
                            </p>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '14px' }}>
                                {project.techs.map((tech) => (
                                    <span
                                        key={tech}
                                        style={{
                                            display: 'inline-block',
                                            backgroundColor: theme.accentSoft,
                                            color: theme.accent,
                                            padding: '4px 10px',
                                            borderRadius: '999px',
                                            fontSize: '0.78rem',
                                            fontWeight: 600,
                                        }}
                                    >
                    {tech}
                  </span>
                                ))}
                            </div>
                        </div>

                        <a
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                color: theme.accent,
                                textDecoration: 'none',
                                fontWeight: 600,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                            }}
                        >
                            Ver repositório no GitHub <ExternalLink size={16} />
                        </a>
                    </article>
                ))}
            </div>
        </section>
    );
}