import { Sparkles } from 'lucide-react';
import { profile } from '../data/portfolioData';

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

const GithubIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
);

const LinkedinIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
);

export default function Hero({ theme }: Props) {
    return (
        <section style={{ display: 'grid', gap: '18px' }}>
      <span
          style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              width: 'fit-content',
              backgroundColor: theme.accentSoft,
              color: theme.accent,
              padding: '6px 12px',
              borderRadius: '999px',
              fontSize: '0.82rem',
              fontWeight: 600,
          }}
      >
        <Sparkles size={14} /> {profile.role} · {profile.location}
      </span>

            <h1
                style={{
                    fontSize: 'clamp(2.2rem, 5vw, 3.3rem)',
                    lineHeight: 1.15,
                    margin: 0,
                    color: theme.text,
                    fontWeight: 800,
                }}
            >
                Olá, eu sou a <span style={{ color: theme.accent }}>{profile.name}</span>
            </h1>

            <p style={{ color: theme.muted, fontSize: '1.12rem', maxWidth: '720px', lineHeight: 1.65, margin: 0 }}>
                Desenvolvedora Full-Stack com foco em <strong>Java, Spring Boot e React/TypeScript</strong>, com
                experiência no setor financeiro pela <strong>GFT Brasil (Projeto Santander)</strong> e pela{' '}
                <strong>Núclea</strong>. Apaixonada por construir APIs robustas, interfaces modernas e explorar{' '}
                <strong>Inteligência Artificial e LLMs</strong>.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '8px' }}>
                <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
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
                    <GithubIcon /> GitHub
                </a>
                <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                        backgroundColor: theme.surface,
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
                    <LinkedinIcon /> LinkedIn
                </a>
                <a
                    href="#projetos"
                    style={{
                        backgroundColor: theme.surface,
                        color: theme.text,
                        border: `1px solid ${theme.border}`,
                        padding: '10px 18px',
                        borderRadius: '10px',
                        fontWeight: 600,
                        textDecoration: 'none',
                    }}
                >
                    Ver Projetos
                </a>
            </div>
        </section>
    );
}