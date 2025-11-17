export const CurriculumData = {
  profile: {
    name: 'Jose Luan Diniz',
    title: 'Desenvolvedor de Sistemas',
    photo: 'https://via.placeholder.com/140x140?text=Jose+Luan',
  },
  about: {
    summary:
      'Estudante de Sistemas de Informação pela UNINASSAU Juazeiro do Norte, apaixonado por desenvolvimento de software e novas tecnologias. Buscando oportunidades para aplicar conhecimentos em projetos reais e continuar evoluindo como profissional.',
  },
  experience: [
    {
      id: '1',
      company: 'Projetos Acadêmicos',
      position: 'Desenvolvedor',
      period: '2024 - Presente',
      description:
        'Desenvolvimento de aplicações web e mobile em projetos escolares. Experiência com React, React Native, HTML5, CSS3 e JavaScript. Trabalho em equipe seguindo metodologias ágeis.',
    },
  ],
  education: [
    {
      id: '1',
      institution: 'UNINASSAU - Juazeiro do Norte',
      course: 'Bacharelado em Sistemas de Informação',
      year: 'Em andamento',
    },
  ],
  skills: [
    // Hard Skills
    {
      id: '1',
      name: 'React',
      level: 5,
      type: 'hard' as const,
    },
    {
      id: '2',
      name: 'React Native',
      level: 5,
      type: 'hard' as const,
    },
    {
      id: '3',
      name: 'Node.js',
      level: 4,
      type: 'hard' as const,
    },
    {
      id: '4',
      name: 'TypeScript',
      level: 4,
      type: 'hard' as const,
    },
    {
      id: '5',
      name: 'PostgreSQL',
      level: 4,
      type: 'hard' as const,
    },
    {
      id: '6',
      name: 'MongoDB',
      level: 3,
      type: 'hard' as const,
    },
    {
      id: '7',
      name: 'Docker',
      level: 4,
      type: 'hard' as const,
    },
    {
      id: '8',
      name: 'AWS',
      level: 3,
      type: 'hard' as const,
    },
    // Soft Skills
    {
      id: '9',
      name: 'Liderança',
      level: 4,
      type: 'soft' as const,
    },
    {
      id: '10',
      name: 'Comunicação',
      level: 5,
      type: 'soft' as const,
    },
    {
      id: '11',
      name: 'Resolução de Problemas',
      level: 5,
      type: 'soft' as const,
    },
    {
      id: '12',
      name: 'Trabalho em Equipe',
      level: 5,
      type: 'soft' as const,
    },
    {
      id: '13',
      name: 'Criatividade',
      level: 4,
      type: 'soft' as const,
    },
  ],
  contact: [
    {
      id: '1',
      type: 'email' as const,
      label: 'Email',
      value: 'jose.luan@example.com',
      icon: '✉️',
    },
    {
      id: '2',
      type: 'phone' as const,
      label: 'Telefone',
      value: '+55 (88) 9999-9999',
      icon: '📱',
    },
    {
      id: '3',
      type: 'whatsapp' as const,
      label: 'WhatsApp',
      value: '+5588999999999',
      icon: '💬',
    },
    {
      id: '4',
      type: 'linkedin' as const,
      label: 'LinkedIn',
      value: 'joseluan-dev',
      icon: '🔗',
    },
    {
      id: '5',
      type: 'github' as const,
      label: 'GitHub',
      value: 'joseluan-diniz',
      icon: '💻',
    },
  ],
};
