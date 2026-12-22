import { Sun, Moon } from 'lucide-react';
import { profile } from '../data/portfolioData';

interface Props {
    darkMode: boolean;
    onToggleTheme: () => void;
    theme: {
        bg: string;
        surface: string;
        border: string;
        text: string;
        muted: string;
        accent: string;
    };
}

export default function Header({ darkMode, onToggleTheme, theme }: Props) {
    return (
        <header
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 10,
                backgroundColor: theme.bg,
                borderBottom: `1px solid ${theme.border}`,
                padding: '16px 24px',
            }}
        >
            <div
                style={{
                    maxWidth: '1040px',
                    margin: '0 auto',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '16px',
                    flexWrap: 'wrap',
                }}
            >
        <span style={{ fontWeight: 700, fontSize: '1.1rem', color: theme.text }}>
          {profile.name.split(' ')[0]}{' '}
            <span style={{ color: theme.accent }}>{profile.name.split(' ')[1]}</span>
        </span>

                <nav style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '0.95rem' }}>
                    <a href="#experiencia" style={{ color: theme.muted, textDecoration: 'none' }}>Experiência</a>
                    <a href="#projetos" style={{ color: theme.muted, textDecoration: 'none' }}>Projetos</a>
                    <a href="#contato" style={{ color: theme.muted, textDecoration: 'none' }}>Contato</a>
                    <button
                        onClick={onToggleTheme}
                        aria-label="Alternar tema"
                        style={{
                            background: theme.surface,
                            border: `1px solid ${theme.border}`,
                            color: theme.text,
                            borderRadius: '8px',
                            padding: '6px 10px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                        }}
                    >
                        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </nav>
            </div>
        </header>
    );
}