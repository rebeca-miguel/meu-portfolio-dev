import { useState } from 'react';
import { Sun, Moon, Sparkles, Briefcase, FolderKanban, Mail } from 'lucide-react';
import Hero from './componets/Hero';
import ExperienceSection from './componets/ExperienceSection.tsx';
import ProjectsSection from './componets/ProjectsSection.tsx';
import ContactFooter from './componets/ContactFooter.tsx';
import { profile, projects, experiences } from './data/portfolioData';
import './portfolio.css';

function App() {
    const [darkMode, setDarkMode] = useState(true);

    const theme = {
        bg: darkMode ? '#070f1a' : '#f4f7f6',
        surface: darkMode ? '#0f1c2e' : '#ffffff',
        border: darkMode ? '#1e334d' : '#dce6e3',
        text: darkMode ? '#ffffff' : '#0f172a',
        muted: darkMode ? '#b6c7d9' : '#475569',
        accent: '#10b981',
        accentSoft: darkMode ? 'rgba(16, 185, 129, 0.16)' : 'rgba(16, 185, 129, 0.12)',
        gold: darkMode ? '#fbbf24' : '#d97706',
    };

    return (
        <div
            className="portfolio-shell"
            style={
                {
                    backgroundColor: theme.bg,
                    color: theme.text,
                    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                    '--bg': theme.bg,
                    '--surface': theme.surface,
                    '--border': theme.border,
                    '--text': theme.text,
                    '--muted': theme.muted,
                    '--accent': theme.accent,
                    '--accent-soft': theme.accentSoft,
                    '--gold': theme.gold,
                } as React.CSSProperties
            }
        >
            {/* Sidebar estilo dashboard */}
            <aside className="portfolio-sidebar">
                <div style={{ display: 'grid', gap: '28px' }}>
                    <div>
                        <div style={{ fontWeight: 800, fontSize: '1.25rem', color: theme.text }}>
                            {profile.name.split(' ')[0]}{' '}
                            <span style={{ color: theme.accent }}>{profile.name.split(' ')[1]}</span>
                        </div>
                        <div style={{ fontSize: '0.82rem', color: theme.muted, marginTop: '4px' }}>
                            {profile.location}
                        </div>
                    </div>

                    <nav className="sidebar-nav" style={{ display: 'grid', gap: '6px' }}>
                        <a href="#inicio">
                            <Sparkles size={16} /> 01. Visão Geral
                        </a>
                        <a href="#experiencia">
                            <Briefcase size={16} /> 02. Experiências
                        </a>
                        <a href="#projetos">
                            <FolderKanban size={16} /> 03. Projetos
                        </a>
                        <a href="#contato">
                            <Mail size={16} /> 04. Contato
                        </a>
                    </nav>
                </div>

                <button
                    onClick={() => setDarkMode(!darkMode)}
                    style={{
                        background: theme.bg,
                        border: `1px solid ${theme.border}`,
                        color: theme.text,
                        borderRadius: '10px',
                        padding: '10px 14px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        fontWeight: 600,
                    }}
                >
                    {darkMode ? <Sun size={16} color={theme.gold} /> : <Moon size={16} />}
                    {darkMode ? 'Modo Claro' : 'Modo Escuro'}
                </button>
            </aside>

            {/* Conteúdo principal */}
            <main className="portfolio-main">
                <div id="inicio" style={{ display: 'grid', gap: '28px' }}>
                    <Hero theme={theme} />

                    {/* Cards de resumo estilo Fintech */}
                    <div className="kpi-grid">
                        <div className="fintech-card">
                            <div className="step-badge">Etapa 01</div>
                            <div className="kpi-value">{projects.length}+</div>
                            <div className="kpi-label">Projetos no GitHub</div>
                        </div>
                        <div className="fintech-card">
                            <div className="step-badge">Etapa 02</div>
                            <div className="kpi-value">{experiences.length}</div>
                            <div className="kpi-label">Experiências em Tech</div>
                        </div>
                        <div className="fintech-card">
                            <div className="step-badge">Foco Principal</div>
                            <div className="kpi-value" style={{ fontSize: '1.35rem', color: theme.accent }}>
                                Java & React
                            </div>
                            <div className="kpi-label">Spring Boot · TypeScript · IA</div>
                        </div>
                    </div>
                </div>

                <ExperienceSection theme={theme} />
                <ProjectsSection theme={theme} />
                <ContactFooter theme={theme} />
            </main>
        </div>
    );
}

export default App;