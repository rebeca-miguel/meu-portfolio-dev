export interface Project {
    title: string;
    category: 'Full-Stack' | 'Back-end' | 'Cloud';
    description: string;
    techs: string[];
    repo: string;
}

export interface Experience {
    role: string;
    company: string;
    period: string;
    description: string;
    tags: string[];
}

export const profile = {
    name: 'Rebeca Miguel',
    role: 'Desenvolvedora Full-Stack Java & React',
    location: 'São Paulo, SP',
    github: 'https://github.com/rebeca-miguel',
    linkedin: 'https://www.linkedin.com/in/rebeca-gaspar-miguel-476519196',
    email: 'rebecagaspar19@gmail.com',
    phone: '(11) 95209-8379',
    whatsapp: 'https://wa.me/5511952098379',
};

export const experiences: Experience[] = [
    {
        role: 'Desenvolvedora Back-end Java Júnior',
        company: 'GFT Brasil · Projeto Santander',
        period: 'Atualize o período',
        description:
            'Contribuição em documentação de Open Finance apresentada à equipe de vulnerabilidades e atuação em fluxos de mensagens nos projetos ScorBlend, ScorMaterialidade e Conta Kids.',
        tags: ['Java', 'Open Finance', 'Mensageria', 'Setor Bancário'],
    },
    {
        role: 'Estagiária em Desenvolvimento Back-end',
        company: 'Núclea',
        period: 'Atualize o período',
        description:
            'Desenvolvimento de APIs e funcionalidades CRUD em Java aplicando POO, princípios SOLID e arquitetura limpa. Elaboração e execução de testes unitários, refatoração de código, apoio a deploy, análise de incidentes e troubleshooting em produção, além de contato com nuvem e API Gateway.',
        tags: ['Java', 'APIs REST', 'SOLID', 'Testes Unitários', 'API Gateway'],
    },
    {
        role: 'Trainee de Desenvolvimento',
        company: 'OLAB Aprofunda',
        period: 'Atualize o período',
        description:
            'Participação em projetos de tecnologia acompanhando o desenvolvimento e a implementação de soluções. Aplicação de conhecimentos de programação, organização de demandas em equipe e utilização de práticas e metodologias ágeis.',
        tags: ['Desenvolvimento', 'Metodologias Ágeis', 'Colaboração'],
    },
];

export const projects: Project[] = [
    {
        title: 'Elas4Bank — Projeto Final ElasTech',
        category: 'Full-Stack',
        description:
            'Aplicação bancária full-stack desenvolvida no programa intensivo ElasTech (SoulCode Academy & PagBank). Possui módulo antifraude, validações de negócio, arquitetura baseada em SOLID, MVC, Facade e Decorator, e integração com Spring AI.',
        techs: ['Java', 'Spring Boot', 'Spring AI', 'React', 'TypeScript', 'Docker', 'Render'],
        repo: 'https://github.com/rebeca-miguel/projeto-final-elas4bank',
    },
    {
        title: 'Sistema de Empréstimo de Equipamentos',
        category: 'Full-Stack',
        description:
            'Plataforma full-stack para gestão e controle de empréstimo de equipamentos, com API REST em Java/Spring Boot e interface responsiva em React + TypeScript + CSS, publicada em produção no Render.',
        techs: ['Java', 'Spring Boot', 'RESTful API', 'React', 'TypeScript', 'CSS', 'Render'],
        repo: 'https://github.com/rebeca-miguel/sistema-emprestimo-java',
    },
    {
        title: 'Sistema de Restaurante (Java)',
        category: 'Back-end',
        description:
            'Aplicação back-end em Java voltada ao gerenciamento de pedidos e fluxo de um restaurante, aplicando Programação Orientada a Objetos, regras de negócio e organização modular de código.',
        techs: ['Java', 'OOP', 'Regras de Negócio'],
        repo: 'https://github.com/rebeca-miguel/sistema-restaurante-java',
    },
    {
        title: 'Projeto de Pagamento Online',
        category: 'Back-end',
        description:
            'Solução para simulação e processamento de pagamentos online, explorando fluxos de transação, validações e estruturação de serviços.',
        techs: ['Java', 'Pagamentos', 'Back-end'],
        repo: 'https://github.com/rebeca-miguel/projeto-pagamento-online',
    },
    {
        title: 'Cloud Project',
        category: 'Cloud',
        description:
            'Projeto prático focado em arquitetura e implantação de aplicações em nuvem, boas práticas de configuração e disponibilização de serviços.',
        techs: ['Cloud', 'Infraestrutura', 'Deploy'],
        repo: 'https://github.com/rebeca-miguel/cloudProject-on',
    },
    {
        title: 'Cloud Function & VM',
        category: 'Cloud',
        description:
            'Implementação envolvendo funções em nuvem (serverless) integradas a máquinas virtuais (VMs), demonstrando automação e comunicação entre recursos cloud.',
        techs: ['Cloud Functions', 'VM', 'Serverless'],
        repo: 'https://github.com/rebeca-miguel/cloud-function-vm',
    },
    {
        title: 'Pet Shop — ElasTech',
        category: 'Back-end',
        description:
            'Projeto desenvolvido durante o bootcamp ElasTech com foco na aplicação prática de Programação Orientada a Objetos, modelagem de domínio, regras de negócio e organização de código em Java.',
        techs: ['Java', 'OOP', 'Spring Boot'],
        repo: 'https://github.com/rebeca-miguel/pet-shop-elas-tech',
    },
];