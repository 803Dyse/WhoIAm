import type { Language } from './i18n'

// Additional copy for the 2026 redesign. The original translations in i18n.ts are kept intact.
export interface Extra {
  hero: {
    available: string
    scroll: string
    localTime: string
    based: string
    roles: string[]
  }
  sections: {
    about: string
    stats: string
    journey: string
    skills: string
    services: string
    projects: string
    terminal: string
    education: string
    contact: string
  }
  stats: {
    languages: string
    technologies: string
    repos: string
    graduated: string
    curiosity: string
  }
  journey: {
    title: string
    intro: string
    steps: { tag: string; title: string; desc: string }[]
  }
  skills: {
    intro: string
    drag: string
    count: string
  }
  services: {
    title: string
    intro: string
    items: { title: string; desc: string; tags: string[] }[]
  }
  projects: {
    intro: string
    viewCode: string
    finalProject: string
    moreTitle: string
    moreDesc: string
    allRepos: string
    scrollHint: string
  }
  terminal: {
    title: string
    intro: string
    hint: string
    help: Record<string, string>
    notFound: string
    hire: string
    sudo: string
  }
  contact: {
    copy: string
    copied: string
    localTime: string
    or: string
  }
  footer: {
    backToTop: string
    rights: string
    sitemap: string
    social: string
  }
  preloader: string
}

export const extras: Record<Language, Extra> = {
  en: {
    hero: {
      available: 'Available for remote work',
      scroll: 'Scroll to explore',
      localTime: 'Local time',
      based: 'Based in',
      roles: ['Full Stack Developer', 'Frontend Engineer', 'Backend Builder', 'AI & LLM Explorer', 'Problem Solver'],
    },
    sections: {
      about: 'About',
      stats: 'In numbers',
      journey: 'Journey',
      skills: 'Stack',
      services: 'What I do',
      projects: 'Selected work',
      terminal: 'Terminal',
      education: 'Education',
      contact: 'Contact',
    },
    stats: {
      languages: 'Languages spoken',
      technologies: 'Technologies in my stack',
      repos: 'Public repositories',
      graduated: 'Year I graduated',
      curiosity: 'Curiosity',
    },
    journey: {
      title: 'From networks to the web',
      intro: 'Every developer has an origin story. Mine began with cables, routers and servers.',
      steps: [
        { tag: 'Origin', title: 'Network administration', desc: 'My journey started in network administration: infrastructure, systems and understanding how everything connects.' },
        { tag: 'The spark', title: 'Discovering web development', desc: 'It was love at first sight. Since then, building for the web is what I enjoy most.' },
        { tag: '2024', title: 'Degree in Web Application Development', desc: 'Graduated with O Braseiro as my final project: a complete back-end and front-end for real orders and users.' },
        { tag: 'Now', title: 'Generative AI & LLMs', desc: 'Studying Generative AI and Large Language Models and how they can power the next generation of web experiences.' },
      ],
    },
    skills: {
      intro: 'A toolbox built project after project. Grab the sphere and spin it.',
      drag: 'Drag to rotate',
      count: 'technologies',
    },
    services: {
      title: 'How I can help',
      intro: 'From the first pixel to the last query, end to end.',
      items: [
        { title: 'Frontend experiences', desc: 'Fast, responsive and animated interfaces with React, Next.js, TypeScript and Tailwind CSS.', tags: ['React', 'Next.js', 'UI/UX'] },
        { title: 'Backend & APIs', desc: 'Solid server logic, REST APIs and authentication with PHP, Java, Python, Symfony and CodeIgniter.', tags: ['PHP', 'Java', 'REST'] },
        { title: 'Databases', desc: 'Data modelling and management with MySQL, MariaDB and SQLite, designed to scale with your project.', tags: ['MySQL', 'MariaDB', 'SQLite'] },
        { title: 'WordPress & AI', desc: 'Websites with WordPress and Elementor Pro, and exploring how LLMs can make the web smarter.', tags: ['WordPress', 'LLMs', 'Docker'] },
      ],
    },
    projects: {
      intro: 'Things I have built: from social networks and games to a full ordering platform.',
      viewCode: 'View code',
      finalProject: 'Final project',
      moreTitle: 'More on GitHub',
      moreDesc: 'Experiments, exercises and side projects from my repositories.',
      allRepos: 'See all repositories',
      scrollHint: 'Keep scrolling',
    },
    terminal: {
      title: 'Talk to my terminal',
      intro: 'Prefer the command line? Type a command or tap one below.',
      hint: "Type 'help' to see the available commands",
      help: {
        help: 'Show this list',
        about: 'Who I am',
        skills: 'My stack',
        projects: 'My projects',
        education: 'My education',
        languages: 'Languages I speak',
        contact: 'How to reach me',
        social: 'My social links',
        hire: 'Start a project with me',
        date: 'Current date and time',
        clear: 'Clear the screen',
      },
      notFound: 'command not found. Try',
      hire: 'Great choice! Opening your email client...',
      sudo: 'Nice try. Permission granted only after a coffee ☕',
    },
    contact: {
      copy: 'Copy email',
      copied: 'Copied!',
      localTime: 'My local time',
      or: 'or',
    },
    footer: {
      backToTop: 'Back to top',
      rights: 'All rights reserved',
      sitemap: 'Sitemap',
      social: 'Social',
    },
    preloader: 'Loading experience',
  },
  pt: {
    hero: {
      available: 'Disponível para trabalho remoto',
      scroll: 'Role para explorar',
      localTime: 'Hora local',
      based: 'Baseado em',
      roles: ['Desenvolvedor Full Stack', 'Engenheiro Frontend', 'Construtor Backend', 'Explorador de IA & LLMs', 'Resolvedor de Problemas'],
    },
    sections: {
      about: 'Sobre',
      stats: 'Em números',
      journey: 'Trajetória',
      skills: 'Stack',
      services: 'O que faço',
      projects: 'Trabalhos',
      terminal: 'Terminal',
      education: 'Formação',
      contact: 'Contato',
    },
    stats: {
      languages: 'Idiomas que falo',
      technologies: 'Tecnologias no meu stack',
      repos: 'Repositórios públicos',
      graduated: 'Ano de formatura',
      curiosity: 'Curiosidade',
    },
    journey: {
      title: 'Das redes para a web',
      intro: 'Todo desenvolvedor tem uma história de origem. A minha começou com cabos, roteadores e servidores.',
      steps: [
        { tag: 'Origem', title: 'Administração de redes', desc: 'Minha jornada começou na administração de redes: infraestrutura, sistemas e entender como tudo se conecta.' },
        { tag: 'A faísca', title: 'Descobrindo o desenvolvimento web', desc: 'Foi paixão à primeira vista. Desde então, criar para a web é o que mais gosto de fazer.' },
        { tag: '2024', title: 'Graduação em Desenvolvimento de Aplicações Web', desc: 'Formado com O Braseiro como projeto final: um back-end e front-end completos para pedidos e usuários reais.' },
        { tag: 'Agora', title: 'IA Generativa & LLMs', desc: 'Estudando IA Generativa e Large Language Models e como podem impulsionar a próxima geração de experiências web.' },
      ],
    },
    skills: {
      intro: 'Uma caixa de ferramentas construída projeto após projeto. Agarre a esfera e gire.',
      drag: 'Arraste para girar',
      count: 'tecnologias',
    },
    services: {
      title: 'Como posso ajudar',
      intro: 'Do primeiro pixel à última query, de ponta a ponta.',
      items: [
        { title: 'Experiências frontend', desc: 'Interfaces rápidas, responsivas e animadas com React, Next.js, TypeScript e Tailwind CSS.', tags: ['React', 'Next.js', 'UI/UX'] },
        { title: 'Backend & APIs', desc: 'Lógica de servidor sólida, APIs REST e autenticação com PHP, Java, Python, Symfony e CodeIgniter.', tags: ['PHP', 'Java', 'REST'] },
        { title: 'Bancos de dados', desc: 'Modelagem e gestão de dados com MySQL, MariaDB e SQLite, pensados para crescer com o seu projeto.', tags: ['MySQL', 'MariaDB', 'SQLite'] },
        { title: 'WordPress & IA', desc: 'Sites com WordPress e Elementor Pro, e explorando como os LLMs podem tornar a web mais inteligente.', tags: ['WordPress', 'LLMs', 'Docker'] },
      ],
    },
    projects: {
      intro: 'Coisas que construí: de redes sociais e jogos a uma plataforma completa de pedidos.',
      viewCode: 'Ver código',
      finalProject: 'Projeto final',
      moreTitle: 'Mais no GitHub',
      moreDesc: 'Experimentos, exercícios e projetos paralelos dos meus repositórios.',
      allRepos: 'Ver todos os repositórios',
      scrollHint: 'Continue rolando',
    },
    terminal: {
      title: 'Fale com o meu terminal',
      intro: 'Prefere a linha de comando? Digite um comando ou toque em um abaixo.',
      hint: "Digite 'help' para ver os comandos disponíveis",
      help: {
        help: 'Mostrar esta lista',
        about: 'Quem eu sou',
        skills: 'Meu stack',
        projects: 'Meus projetos',
        education: 'Minha formação',
        languages: 'Idiomas que falo',
        contact: 'Como falar comigo',
        social: 'Minhas redes',
        hire: 'Começar um projeto comigo',
        date: 'Data e hora atuais',
        clear: 'Limpar a tela',
      },
      notFound: 'comando não encontrado. Tente',
      hire: 'Ótima escolha! Abrindo seu cliente de email...',
      sudo: 'Boa tentativa. Permissão concedida só depois de um café ☕',
    },
    contact: {
      copy: 'Copiar email',
      copied: 'Copiado!',
      localTime: 'Minha hora local',
      or: 'ou',
    },
    footer: {
      backToTop: 'Voltar ao topo',
      rights: 'Todos os direitos reservados',
      sitemap: 'Mapa do site',
      social: 'Redes',
    },
    preloader: 'Carregando experiência',
  },
  es: {
    hero: {
      available: 'Disponible para trabajo remoto',
      scroll: 'Desliza para explorar',
      localTime: 'Hora local',
      based: 'Desde',
      roles: ['Desarrollador Full Stack', 'Ingeniero Frontend', 'Constructor Backend', 'Explorador de IA y LLMs', 'Solucionador de Problemas'],
    },
    sections: {
      about: 'Sobre mí',
      stats: 'En cifras',
      journey: 'Trayectoria',
      skills: 'Stack',
      services: 'Qué hago',
      projects: 'Trabajos',
      terminal: 'Terminal',
      education: 'Formación',
      contact: 'Contacto',
    },
    stats: {
      languages: 'Idiomas que hablo',
      technologies: 'Tecnologías en mi stack',
      repos: 'Repositorios públicos',
      graduated: 'Año de graduación',
      curiosity: 'Curiosidad',
    },
    journey: {
      title: 'De las redes a la web',
      intro: 'Todo desarrollador tiene una historia de origen. La mía empezó con cables, routers y servidores.',
      steps: [
        { tag: 'Origen', title: 'Administración de redes', desc: 'Mi viaje comenzó en la administración de redes: infraestructura, sistemas y entender cómo se conecta todo.' },
        { tag: 'La chispa', title: 'Descubriendo el desarrollo web', desc: 'Fue amor a primera vista. Desde entonces, crear para la web es lo que más me gusta hacer.' },
        { tag: '2024', title: 'Grado en Desarrollo de Aplicaciones Web', desc: 'Graduado con O Braseiro como proyecto final: un back-end y front-end completos para pedidos y usuarios reales.' },
        { tag: 'Ahora', title: 'IA Generativa y LLMs', desc: 'Estudiando IA Generativa y Large Language Models y cómo pueden impulsar la próxima generación de experiencias web.' },
      ],
    },
    skills: {
      intro: 'Una caja de herramientas construida proyecto tras proyecto. Agarra la esfera y hazla girar.',
      drag: 'Arrastra para girar',
      count: 'tecnologías',
    },
    services: {
      title: 'Cómo puedo ayudarte',
      intro: 'Del primer píxel a la última query, de principio a fin.',
      items: [
        { title: 'Experiencias frontend', desc: 'Interfaces rápidas, responsive y animadas con React, Next.js, TypeScript y Tailwind CSS.', tags: ['React', 'Next.js', 'UI/UX'] },
        { title: 'Backend y APIs', desc: 'Lógica de servidor sólida, APIs REST y autenticación con PHP, Java, Python, Symfony y CodeIgniter.', tags: ['PHP', 'Java', 'REST'] },
        { title: 'Bases de datos', desc: 'Modelado y gestión de datos con MySQL, MariaDB y SQLite, pensados para crecer con tu proyecto.', tags: ['MySQL', 'MariaDB', 'SQLite'] },
        { title: 'WordPress e IA', desc: 'Webs con WordPress y Elementor Pro, y explorando cómo los LLMs pueden hacer la web más inteligente.', tags: ['WordPress', 'LLMs', 'Docker'] },
      ],
    },
    projects: {
      intro: 'Cosas que he construido: desde redes sociales y juegos hasta una plataforma completa de pedidos.',
      viewCode: 'Ver código',
      finalProject: 'Proyecto final',
      moreTitle: 'Más en GitHub',
      moreDesc: 'Experimentos, ejercicios y proyectos paralelos de mis repositorios.',
      allRepos: 'Ver todos los repositorios',
      scrollHint: 'Sigue deslizando',
    },
    terminal: {
      title: 'Habla con mi terminal',
      intro: '¿Prefieres la línea de comandos? Escribe un comando o toca uno de abajo.',
      hint: "Escribe 'help' para ver los comandos disponibles",
      help: {
        help: 'Mostrar esta lista',
        about: 'Quién soy',
        skills: 'Mi stack',
        projects: 'Mis proyectos',
        education: 'Mi formación',
        languages: 'Idiomas que hablo',
        contact: 'Cómo contactarme',
        social: 'Mis redes',
        hire: 'Empezar un proyecto conmigo',
        date: 'Fecha y hora actuales',
        clear: 'Limpiar la pantalla',
      },
      notFound: 'comando no encontrado. Prueba',
      hire: '¡Gran elección! Abriendo tu cliente de email...',
      sudo: 'Buen intento. Permiso concedido solo después de un café ☕',
    },
    contact: {
      copy: 'Copiar email',
      copied: '¡Copiado!',
      localTime: 'Mi hora local',
      or: 'o',
    },
    footer: {
      backToTop: 'Volver arriba',
      rights: 'Todos los derechos reservados',
      sitemap: 'Mapa del sitio',
      social: 'Redes',
    },
    preloader: 'Cargando experiencia',
  },
}
