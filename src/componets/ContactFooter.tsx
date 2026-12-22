import { Mail, Phone } from 'lucide-react';
import { profile } from '../data/portfolioData';

interface Props {
    theme: {
        bg: string;
        surface: string;
        border: string;
        text: string;
        muted: string;
        accent: string;
    };
}

export default function ContactFooter({ theme }: Props) {
    return (
        <>
            <section
                id="contato"
                style={{
                    backgroundColor: theme.surface,
                    border: `1px solid ${theme.border}`,
                    borderRadius: '14px',
                    textAlign: 'center',
                    padding: '40px 24px',
                }}
            >
                <h2 style={{ marginTop: 0, color: theme.text }}>Vamos conversar?</h2>
                <p style={{ color: theme.muted, maxWidth: '520px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                    Disponível para oportunidades remotas, híbridas ou presenciais em São Paulo (SP).
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <a
                        href={`mailto:${profile.email}`}
                        style={{
                            backgroundColor: theme.accent,
                            color: '#06281e',
                            padding: '10px 18px',
                            borderRadius: '10px',
                            fontWeight: 600,
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                        }}
                    >
                        <Mail size={18} /> {profile.email}
                    </a>
                    <a
                        href={profile.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                            backgroundColor: theme.bg,
                            color: theme.text,
                            border: `1px solid ${theme.border}`,
                            padding: '10px 18px',
                            borderRadius: '10px',
                            fontWeight: 600,
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                        }}
                    >
                        <Phone size={18} /> {profile.phone}
                    </a>
                    <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                            backgroundColor: theme.bg,
                            color: theme.text,
                            border: `1px solid ${theme.border}`,
                            padding: '10px 18px',
                            borderRadius: '10px',
                            fontWeight: 600,
                            textDecoration: 'none',
                        }}
                    >
                        LinkedIn
                    </a>
                    <a
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                            backgroundColor: theme.bg,
                            color: theme.text,
                            border: `1px solid ${theme.border}`,
                            padding: '10px 18px',
                            borderRadius: '10px',
                            fontWeight: 600,
                            textDecoration: 'none',
                        }}
                    >
                        GitHub
                    </a>
                </div>
            </section>

            <footer
                style={{
                    borderTop: `1px solid ${theme.border}`,
                    padding: '24px',
                    textAlign: 'center',
                    color: theme.muted,
                    fontSize: '0.9rem',
                }}
            >
                © {new Date().getFullYear()} {profile.name} · Desenvolvido com React + TypeScript
            </footer>
        </>
    );
}