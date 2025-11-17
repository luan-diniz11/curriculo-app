// Exemplo de dados customizados para um desenvolvedora brasileira
// Copie este arquivo para curriculumData.ts e edite com seus dados

export const CurriculumDataExample = {
  profile: {
    name: 'Maria Silva Santos',
    title: 'Desenvolvedora Full Stack & Especialista em UX',
    photo: 'https://via.placeholder.com/140x140?text=Maria+Silva',
  },
  about: {
    summary:
      'Desenvolvedora Full Stack apaixonada por tecnologia e design de interfaces intuitivas. Com 7+ anos de experiência, especializada em criar aplicações escaláveis com foco em experiência do usuário. Certificada em UX/UI Design e entusiasta de metodologias ágeis.',
  },
  experience: [
    {
      id: '1',
      company: 'TechStart Brasil',
      position: 'Senior Developer & Tech Lead',
      period: 'Jan 2022 - Presente',
      description:
        'Liderança técnica de um time de 8 desenvolvedores. Arquitetura de aplicações em React e Node.js. Implementação de CI/CD com GitHub Actions e AWS. Mentoria de desenvolvedores juniores.',
    },
    {
      id: '2',
      company: 'Startup Digital Inovação',
      position: 'Full Stack Developer',
      period: 'Mar 2019 - Dez 2021',
      description:
        'Desenvolvimento de plataforma SaaS com React, Node.js e PostgreSQL. Integração com APIs externas (Stripe, Twilio). Implementação de testes automatizados com Jest e Cypress.',
    },
    {
      id: '3',
      company: 'Agência Web XYZ',
      position: 'Junior Developer',
      period: 'Jun 2018 - Fev 2019',
      description:
        'Desenvolvimento de sites responsivos com HTML5, CSS3 e JavaScript. Trabalho com WordPress e PHP. Suporte técnico e manutenção de clientes.',
    },
  ],
  education: [
    {
      id: '1',
      institution: 'Universidade de São Paulo (USP)',
      course: 'Bacharelado em Engenharia de Computação',
      year: '2018',
    },
    {
      id: '2',
      institution: 'Google Career Certificates',
      course: 'Advanced React Developer',
      year: '2023',
    },
    {
      id: '3',
      institution: 'Interaction Design Foundation',
      course: 'UX Design Certification',
      year: '2022',
    },
  ],
  skills: [
    // Hard Skills - Frontend
    {
      id: '1',
      name: 'React / React Native',
      level: 5,
      type: 'hard',
    },
    {
      id: '2',
      name: 'TypeScript',
      level: 4,
      type: 'hard',
    },
    {
      id: '3',
      name: 'JavaScript ES6+',
      level: 5,
      type: 'hard',
    },
    {
      id: '4',
      name: 'HTML5 & CSS3',
      level: 5,
      type: 'hard',
    },
    // Hard Skills - Backend
    {
      id: '5',
      name: 'Node.js / Express',
      level: 4,
      type: 'hard',
    },
    {
      id: '6',
      name: 'PostgreSQL',
      level: 4,
      type: 'hard',
    },
    {
      id: '7',
      name: 'MongoDB',
      level: 3,
      type: 'hard',
    },
    // Hard Skills - DevOps
    {
      id: '8',
      name: 'Docker & Kubernetes',
      level: 3,
      type: 'hard',
    },
    {
      id: '9',
      name: 'AWS',
      level: 3,
      type: 'hard',
    },
    {
      id: '10',
      name: 'Git / GitHub',
      level: 5,
      type: 'hard',
    },
    // Soft Skills
    {
      id: '11',
      name: 'Liderança',
      level: 4,
      type: 'soft',
    },
    {
      id: '12',
      name: 'Comunicação',
      level: 5,
      type: 'soft',
    },
    {
      id: '13',
      name: 'Resolução de Problemas',
      level: 5,
      type: 'soft',
    },
    {
      id: '14',
      name: 'Trabalho em Equipe',
      level: 5,
      type: 'soft',
    },
    {
      id: '15',
      name: 'Criatividade & Inovação',
      level: 4,
      type: 'soft',
    },
  ],
  contact: [
    {
      id: '1',
      type: 'email',
      label: 'Email',
      value: 'maria.silva@example.com',
      icon: '✉️',
    },
    {
      id: '2',
      type: 'phone',
      label: 'Telefone',
      value: '+55 (11) 9999-8888',
      icon: '📱',
    },
    {
      id: '3',
      type: 'whatsapp',
      label: 'WhatsApp',
      value: '+5511999998888',
      icon: '💬',
    },
    {
      id: '4',
      type: 'linkedin',
      label: 'LinkedIn',
      value: 'maria-silva-123',
      icon: '🔗',
    },
    {
      id: '5',
      type: 'github',
      label: 'GitHub',
      value: 'mariasilva-dev',
      icon: '💻',
    },
    {
      id: '6',
      type: 'website',
      label: 'Portfólio',
      value: 'mariasilva.dev',
      icon: '🌐',
    },
  ],
};
