# Portfólio — Rebeca Miguel

Portfólio profissional desenvolvido em **React + TypeScript + Vite**, com layout moderno em estilo *dashboard* (inspirado em interfaces de fintech), alternância entre modo claro/escuro e arquitetura organizada em camadas.

## ✨ Funcionalidades

- **Navegação em etapas:** barra lateral fixa com acesso rápido à Visão Geral, Experiências, Projetos e Contato.
- **Filtro interativo de projetos:** visualização por categoria (`Todos`, `Full-Stack`, `Back-end` e `Cloud`).
- **Cards de resumo (KPIs):** visão rápida das entregas, experiências e foco técnico com efeitos suaves de *hover*.
- **Tema claro e escuro:** alternância dinâmica com variáveis CSS e alto contraste.
- **Arquitetura em camadas:** separação entre dados (`src/data`) e componentes (`src/components`) para facilitar a manutenção e escalabilidade.
- **Design responsivo:** adaptação automática para desktop, tablet e celular.

## 🛠️ Tecnologias utilizadas

- **Front-end:** React, TypeScript, CSS3
- **Build & Tooling:** Vite, npm
- **Ícones:** Lucide React + SVGs customizados
- **Deploy:** Render (Static Site)

## 📂 Estrutura do projeto

```text
src/
├── data/
│   └── portfolioData.ts        # Perfil, experiências e projetos
├── components/
│   ├── Header.tsx              # Navegação superior
│   ├── Hero.tsx                # Apresentação e links sociais
│   ├── ExperienceSection.tsx   # Trajetória profissional
│   ├── ProjectsSection.tsx     # Grid de projetos com filtro
│   └── ContactFooter.tsx       # Seção de contato e rodapé
├── portfolio.css               # Estilos, tema e animações
└── App.tsx                     # Layout principal em camadas
