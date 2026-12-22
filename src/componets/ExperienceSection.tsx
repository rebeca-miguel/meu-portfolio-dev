import { Briefcase } from 'lucide-react';
import { experiences } from '../data/portfolioData';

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

export default function ExperienceSection({ theme }: Props) {
    return (
        <section id="experiencia" style={{ display: 'grid', gap: '20px' }}>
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
                <Briefcase color={theme.accent} /> Experiência Profissional
            </h2>

            <div style={{ display: 'grid', gap: '16px' }}>
                {experiences.map((exp) => (
                    <div
                        key={exp.company}
                        style={{
                            backgroundColor: theme.surface,
                            border: `1px solid ${theme.border}`,
                            borderRadius: '14px',
                            padding: '24px',
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                            <div>
                                <h3 style={{ margin: 0, color: theme.text }}>{exp.role}</h3>
                                <p style={{ color: theme.accent, fontWeight: 600, margin: '4px 0 10px' }}>{exp.company}</p>
                            </div>
                            <span style={{ color: theme.muted, fontSize: '0.9rem' }}>{exp.period}</span>
                        </div>
                        <p style={{ color: theme.muted, lineHeight: 1.6, margin: '0 0 14px' }}>{exp.description}</p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            {exp.tags.map((tag) => (
                                <span
                                    key={tag}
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
                  {tag}
                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}