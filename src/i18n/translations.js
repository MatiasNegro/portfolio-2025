export const LANGUAGES = [
  { code: 'it', label: 'IT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
];

export const translations = {
  /* ============================================================ ITALIANO */
  it: {
    title: 'Matias Negro — Software Engineer & Full Stack Developer',
    topbar: {
      navAria: 'Sezioni del sito',
      nav: [
        { id: 'indice', label: 'Indice' },
        { id: 'esperienza', label: 'Esperienza' },
        { id: 'formazione', label: 'Formazione' },
        { id: 'competenze', label: 'Competenze' },
        { id: 'progetti', label: 'Progetti' },
        { id: 'contatti', label: 'Contatti' },
      ],
    },
    masthead: {
      overlineLeft: 'Portfolio — 2025',
      overlineRight: 'Cesano Maderno (MB) / Dalmine (BG), Italia',
      firstName: 'Matias',
      lastName: 'Negro',
      role: 'Software Engineer & Full Stack Developer',
      meta: [
        'Cesano Maderno (MB) / Dalmine (BG), Italia',
        '45.63°N, 9.15°E',
        'Laureando Magistrale — M.Sc. Computer Engineering',
        'Cittadinanza: Italiana, Spagnola',
        'Parla: Italiano, Spagnolo, Inglese',
      ],
      bio: 'Ingegnere Informatico focalizzato su architetture di sistema e tecnologie emergenti. Unisco la passione per la progettazione di soluzioni scalabili e l’open-source con un interesse verso le dinamiche economiche.',
      cvLabel: 'Scarica CV',
    },
    marquee: [
      'Software Engineer',
      'Full Stack Developer',
      'System Architecture',
      'Open Source',
      'Emerging Technologies',
      'Scalable Solutions',
    ],
    index: {
      title: 'Indice',
      caption: 'Cinque sezioni',
      items: [
        { id: 'esperienza', num: '01', label: 'Esperienza Professionale' },
        { id: 'formazione', num: '02', label: 'Formazione Accademica' },
        { id: 'competenze', num: '03', label: 'Competenze Tecniche' },
        { id: 'progetti', num: '04', label: 'Progetti' },
        { id: 'contatti', num: '05', label: 'Contatti' },
      ],
    },
    experience: {
      num: '01',
      title: 'Esperienza Professionale',
      tag: '2018 — Oggi',
      items: [
        {
          id: 'csd',
          period: 'Ago 2025 — Oggi',
          role: 'Software Engineer',
          company: 'CSD Srl — Computer Service Due',
          description:
            'Progettazione e sviluppo end-to-end di soluzioni software custom per l’ottimizzazione dei processi aziendali. Analisi dei requisiti, progettazione architetturale scalabile e implementazione Full-Stack (Web & Mobile). Gestione del ciclo di vita del software, dal database testing al deployment.',
        },
        {
          id: 'fabbrica',
          period: 'Feb 2025 — Lug 2025',
          role: 'Programmatore & Facilitatore Digitale',
          company: 'Fabbrica Innovazione',
          description:
            'Sviluppo e manutenzione di applicazioni web interne basate su framework Symfony (PHP) e integrazione database. Supporto diretto a utenti nell\u2019utilizzo quotidiano di strumenti digitali e tecnologici.',
        },
        {
          id: 'mediaworld',
          period: 'Ott 2018 — Apr 2019',
          role: 'Sales Assistant',
          company: 'MediaWorld',
          description:
            'Gestione della clientela e consulenza tecnica su prodotti IT. Sviluppo di soft skills in comunicazione efficace, teamwork e gestione dello stress in ambienti dinamici.',
        },
      ],
    },
    education: {
      num: '02',
      title: 'Formazione Accademica',
      tag: '2019 — Oggi',
      items: [
        {
          id: 'msc',
          period: '2024 — Oggi',
          title: 'M.Sc. Computer Engineering',
          school: 'Università degli Studi di Bergamo',
          note: 'Curriculum SIR (Sistemi Informativi in Rete)',
        },
        {
          id: 'cern',
          period: 'Primavera 2025',
          title: 'CERN Spring School',
          school: 'CERN — Pori, Finlandia',
          note: 'Computer Science and Modern Technology',
        },
        {
          id: 'bsc',
          period: '2019 — 2024',
          title: 'B.Sc. Ingegneria Informatica',
          school: 'Università degli Studi di Bergamo',
          note: 'Voto: 94/110',
        },
      ],
    },
    skills: {
      num: '03',
      title: 'Competenze Tecniche',
      tag: 'Scheda tecnica',
      groups: [
        {
          id: 'languages',
          label: 'Linguaggi',
          items: ['Java', 'Python', 'C', 'C++', 'C#', 'PHP', 'SQL', 'Go', 'Dart', 'JavaScript'],
        },
        {
          id: 'frameworks',
          label: 'Framework & Tool',
          items: ['Symfony', 'React', 'Flutter', '.NET', 'Razor Pages', 'SignalR', 'Docker', 'Kafka', 'Pandas', 'Git'],
        },
        {
          id: 'industrial',
          label: 'Data Acquisition & Protocolli Industriali',
          items: ['NI-DAQmx (Python/C)', 'Snap7', 'Modbus TCP'],
        },
        {
          id: 'ai',
          label: 'AI & Automation',
          items: ['LLM Integration', 'Mistral (LLM)', 'Prompt Engineering', 'AI Agents', 'Chatbot Development'],
        },
      ],
    },
    projects: {
      num: '04',
      title: 'Progetti',
      tag: 'Ricerca & Sviluppo',
      items: [
        {
          id: 'nanos',
          code: 'P.01',
          name: 'Nanos Unikernels',
          type: 'Research Thesis',
          description:
            'Analisi delle performance e comportamento dei Nanos Unikernels in ambienti multithreaded.',
          tech: 'C/C++ · Golang',
        },
        {
          id: 'steam',
          code: 'P.02',
          name: 'Steam Discount Adviser',
          type: 'Desktop App',
          description:
            'App cross-platform per monitoraggio prezzi Steam con notifiche background e wishlist locale.',
          tech: 'Flutter · Dart · API',
        },
        {
          id: 'datacare',
          code: 'P.03',
          name: 'DataCare',
          type: 'SaaS Web App',
          description:
            'Applicazione SPA per la gestione completa di studi medici: pazienti, appuntamenti e cartelle.',
          tech: 'PHP · JS · Tomcat · SQL',
        },
      ],
    },
    contact: {
      num: '05',
      title: 'Contatti',
      tag: 'Rispondo entro pochi giorni',
      directTitle: 'Contatti diretti',
      formTitle: 'Scrivimi un messaggio',
      direct: [
        { id: 'email', label: 'Email', value: 'matiasnegro@outlook.it', href: 'mailto:matiasnegro@outlook.it' },
        { id: 'github', label: 'GitHub', value: 'github.com/MatiasNegro', href: 'https://github.com/MatiasNegro' },
        { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/matias-negro', href: 'https://linkedin.com/in/matias-negro' },
        { id: 'cv', label: 'CV', value: 'Scarica il PDF', href: '/CV_EN.pdf' },
      ],
      form: {
        name: 'Nome e cognome',
        email: 'Indirizzo email',
        message: 'Messaggio',
        submit: 'Invia messaggio',
        sending: 'Invio in corso…',
        success: 'Messaggio inviato. Grazie — ti risponderò al più presto.',
        error: 'Qualcosa è andato storto. Riprova, oppure scrivimi direttamente via email.',
      },
    },
    colophon: {
      type: 'Composto in Fraunces, Archivo & IBM Plex Mono',
      stack: 'React + Vite — Cloudflare Pages',
      rights: '© 2025 Matias Negro',
      backToTop: 'Torna all’inizio',
    },
  },

  /* ============================================================ ENGLISH */
  en: {
    title: 'Matias Negro — Software Engineer & Full Stack Developer',
    topbar: {
      navAria: 'Site sections',
      nav: [
        { id: 'indice', label: 'Index' },
        { id: 'esperienza', label: 'Experience' },
        { id: 'formazione', label: 'Education' },
        { id: 'competenze', label: 'Skills' },
        { id: 'progetti', label: 'Projects' },
        { id: 'contatti', label: 'Contact' },
      ],
    },
    masthead: {
      overlineLeft: 'Portfolio — 2025',
      overlineRight: 'Cesano Maderno (MB) / Dalmine (BG), Italy',
      firstName: 'Matias',
      lastName: 'Negro',
      role: 'Software Engineer & Full Stack Developer',
      meta: [
        'Cesano Maderno (MB) / Dalmine (BG), Italy',
        '45.63°N, 9.15°E',
        'M.Sc. Student — Computer Engineering',
        'Citizenship: Italian, Spanish',
        'Speaks: Italian, Spanish, English',
      ],
      bio: 'Computer Engineer focused on system architectures and emerging technologies. I combine a passion for designing scalable solutions and open-source with an interest in economic dynamics.',
      cvLabel: 'Download CV',
    },
    marquee: [
      'Software Engineer',
      'Full Stack Developer',
      'System Architecture',
      'Open Source',
      'Emerging Technologies',
      'Scalable Solutions',
    ],
    index: {
      title: 'Index',
      caption: 'Five sections',
      items: [
        { id: 'esperienza', num: '01', label: 'Professional Experience' },
        { id: 'formazione', num: '02', label: 'Education' },
        { id: 'competenze', num: '03', label: 'Technical Skills' },
        { id: 'progetti', num: '04', label: 'Projects' },
        { id: 'contatti', num: '05', label: 'Contact' },
      ],
    },
    experience: {
      num: '01',
      title: 'Professional Experience',
      tag: '2018 — Present',
      items: [
        {
          id: 'csd',
          period: 'Aug 2025 — Present',
          role: 'Software Engineer',
          company: 'CSD Srl — Computer Service Due',
          description:
            'End-to-end design and development of custom software solutions for business process optimization. Requirements analysis, scalable architectural design and Full-Stack implementation (Web & Mobile). Management of the software lifecycle, from database testing to deployment.',
        },
        {
          id: 'fabbrica',
          period: 'Feb 2025 — Jul 2025',
          role: 'Programmer & Digital Facilitator',
          company: 'Fabbrica Innovazione',
          description:
            'Development and maintenance of internal web applications based on the Symfony framework (PHP) and database integration. Direct support to users in the everyday use of digital and technological tools.',
        },
        {
          id: 'mediaworld',
          period: 'Oct 2018 — Apr 2019',
          role: 'Sales Assistant',
          company: 'MediaWorld',
          description:
            'Customer management and technical consulting on IT products. Developed soft skills in effective communication, teamwork and stress management in dynamic environments.',
        },
      ],
    },
    education: {
      num: '02',
      title: 'Education',
      tag: '2019 — Present',
      items: [
        {
          id: 'msc',
          period: '2024 — Present',
          title: 'M.Sc. Computer Engineering',
          school: 'University of Bergamo',
          note: 'SIR Curriculum (Networked Information Systems)',
        },
        {
          id: 'cern',
          period: 'Spring 2025',
          title: 'CERN Spring School',
          school: 'CERN — Pori, Finland',
          note: 'Computer Science and Modern Technology',
        },
        {
          id: 'bsc',
          period: '2019 — 2024',
          title: 'B.Sc. Computer Engineering',
          school: 'University of Bergamo',
          note: 'Final grade: 94/110',
        },
      ],
    },
    skills: {
      num: '03',
      title: 'Technical Skills',
      tag: 'Specification sheet',
      groups: [
        {
          id: 'languages',
          label: 'Languages',
          items: ['Java', 'Python', 'C', 'C++', 'C#', 'PHP', 'SQL', 'Go', 'Dart', 'JavaScript'],
        },
        {
          id: 'frameworks',
          label: 'Frameworks & Tools',
          items: ['Symfony', 'React', 'Flutter', '.NET', 'Razor Pages', 'SignalR', 'Docker', 'Kafka', 'Pandas', 'Git'],
        },
        {
          id: 'industrial',
          label: 'Data Acquisition & Industrial Protocols',
          items: ['NI-DAQmx (Python/C)', 'Snap7', 'Modbus TCP'],
        },
        {
          id: 'ai',
          label: 'AI & Automation',
          items: ['LLM Integration', 'Mistral (LLM)', 'Prompt Engineering', 'AI Agents', 'Chatbot Development'],
        },
      ],
    },
    projects: {
      num: '04',
      title: 'Projects',
      tag: 'Research & Development',
      items: [
        {
          id: 'nanos',
          code: 'P.01',
          name: 'Nanos Unikernels',
          type: 'Research Thesis',
          description:
            'Performance and behavior analysis of Nanos Unikernels in multithreaded environments.',
          tech: 'C/C++ · Golang',
        },
        {
          id: 'steam',
          code: 'P.02',
          name: 'Steam Discount Adviser',
          type: 'Desktop App',
          description:
            'Cross-platform app for monitoring Steam prices with background notifications and a local wishlist.',
          tech: 'Flutter · Dart · API',
        },
        {
          id: 'datacare',
          code: 'P.03',
          name: 'DataCare',
          type: 'SaaS Web App',
          description:
            'SPA application for the complete management of medical practices: patients, appointments and records.',
          tech: 'PHP · JS · Tomcat · SQL',
        },
      ],
    },
    contact: {
      num: '05',
      title: 'Contact',
      tag: 'I reply within a few days',
      directTitle: 'Direct contacts',
      formTitle: 'Send me a message',
      direct: [
        { id: 'email', label: 'Email', value: 'matiasnegro@outlook.it', href: 'mailto:matiasnegro@outlook.it' },
        { id: 'github', label: 'GitHub', value: 'github.com/MatiasNegro', href: 'https://github.com/MatiasNegro' },
        { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/matias-negro', href: 'https://linkedin.com/in/matias-negro' },
        { id: 'cv', label: 'CV', value: 'Download the PDF', href: '/CV_EN.pdf' },
      ],
      form: {
        name: 'Full name',
        email: 'Email address',
        message: 'Message',
        submit: 'Send message',
        sending: 'Sending…',
        success: 'Message sent. Thank you — I’ll get back to you soon.',
        error: 'Something went wrong. Please try again, or email me directly.',
      },
    },
    colophon: {
      type: 'Set in Fraunces, Archivo & IBM Plex Mono',
      stack: 'React + Vite — Cloudflare Pages',
      rights: '© 2025 Matias Negro',
      backToTop: 'Back to top',
    },
  },

  /* ============================================================ ESPAÑOL */
  es: {
    title: 'Matias Negro — Ingeniero de Software y Desarrollador Full Stack',
    topbar: {
      navAria: 'Secciones del sitio',
      nav: [
        { id: 'indice', label: 'Índice' },
        { id: 'esperienza', label: 'Experiencia' },
        { id: 'formazione', label: 'Formación' },
        { id: 'competenze', label: 'Competencias' },
        { id: 'progetti', label: 'Proyectos' },
        { id: 'contatti', label: 'Contacto' },
      ],
    },
    masthead: {
      overlineLeft: 'Portfolio — 2025',
      overlineRight: 'Cesano Maderno (MB) / Dalmine (BG), Italia',
      firstName: 'Matias',
      lastName: 'Negro',
      role: 'Ingeniero de Software y Desarrollador Full Stack',
      meta: [
        'Cesano Maderno (MB) / Dalmine (BG), Italia',
        '45.63°N, 9.15°E',
        'Estudiante de Máster — M.Sc. Computer Engineering',
        'Ciudadanía: Italiana, Española',
        'Habla: Italiano, Español, Inglés',
      ],
      bio: 'Ingeniero Informático enfocado en arquitecturas de sistemas y tecnologías emergentes. Combino la pasión por el diseño de soluciones escalables y el open-source con un interés por las dinámicas económicas.',
      cvLabel: 'Descargar CV',
    },
    marquee: [
      'Software Engineer',
      'Full Stack Developer',
      'System Architecture',
      'Open Source',
      'Emerging Technologies',
      'Scalable Solutions',
    ],
    index: {
      title: 'Índice',
      caption: 'Cinco secciones',
      items: [
        { id: 'esperienza', num: '01', label: 'Experiencia Profesional' },
        { id: 'formazione', num: '02', label: 'Formación Académica' },
        { id: 'competenze', num: '03', label: 'Competencias Técnicas' },
        { id: 'progetti', num: '04', label: 'Proyectos' },
        { id: 'contatti', num: '05', label: 'Contacto' },
      ],
    },
    experience: {
      num: '01',
      title: 'Experiencia Profesional',
      tag: '2018 — Presente',
      items: [
        {
          id: 'csd',
          period: 'Ago 2025 — Presente',
          role: 'Software Engineer',
          company: 'CSD Srl — Computer Service Due',
          description:
            'Diseño y desarrollo end-to-end de soluciones de software a medida para la optimización de los procesos empresariales. Análisis de requisitos, diseño de arquitecturas escalables e implementación Full-Stack (Web y Mobile). Gestión del ciclo de vida del software, desde las pruebas de base de datos hasta el despliegue.',
        },
        {
          id: 'fabbrica',
          period: 'Feb 2025 — Jul 2025',
          role: 'Programador y Facilitador Digital',
          company: 'Fabbrica Innovazione',
          description:
            'Desarrollo y mantenimiento de aplicaciones web internas basadas en el framework Symfony (PHP) e integración de bases de datos. Apoyo directo a usuarios en el uso cotidiano de herramientas digitales y tecnológicas.',
        },
        {
          id: 'mediaworld',
          period: 'Oct 2018 — Abr 2019',
          role: 'Sales Assistant',
          company: 'MediaWorld',
          description:
            'Gestión de clientes y asesoramiento técnico sobre productos de IT. Desarrollo de soft skills en comunicación efectiva, trabajo en equipo y gestión del estrés en entornos dinámicos.',
        },
      ],
    },
    education: {
      num: '02',
      title: 'Formación Académica',
      tag: '2019 — Presente',
      items: [
        {
          id: 'msc',
          period: '2024 — Presente',
          title: 'M.Sc. Computer Engineering',
          school: 'Università degli Studi di Bergamo',
          note: 'Curriculum SIR (Sistemas de Información en Red)',
        },
        {
          id: 'cern',
          period: 'Primavera 2025',
          title: 'CERN Spring School',
          school: 'CERN — Pori, Finlandia',
          note: 'Computer Science and Modern Technology',
        },
        {
          id: 'bsc',
          period: '2019 — 2024',
          title: 'B.Sc. Ingeniería Informática',
          school: 'Università degli Studi di Bergamo',
          note: 'Nota final: 94/110',
        },
      ],
    },
    skills: {
      num: '03',
      title: 'Competencias Técnicas',
      tag: 'Ficha técnica',
      groups: [
        {
          id: 'languages',
          label: 'Lenguajes',
          items: ['Java', 'Python', 'C', 'C++', 'C#', 'PHP', 'SQL', 'Go', 'Dart', 'JavaScript'],
        },
        {
          id: 'frameworks',
          label: 'Frameworks y Herramientas',
          items: ['Symfony', 'React', 'Flutter', '.NET', 'Razor Pages', 'SignalR', 'Docker', 'Kafka', 'Pandas', 'Git'],
        },
        {
          id: 'industrial',
          label: 'Adquisición de Datos y Protocolos Industriales',
          items: ['NI-DAQmx (Python/C)', 'Snap7', 'Modbus TCP'],
        },
        {
          id: 'ai',
          label: 'IA y Automatización',
          items: ['LLM Integration', 'Mistral (LLM)', 'Prompt Engineering', 'AI Agents', 'Chatbot Development'],
        },
      ],
    },
    projects: {
      num: '04',
      title: 'Proyectos',
      tag: 'Investigación y Desarrollo',
      items: [
        {
          id: 'nanos',
          code: 'P.01',
          name: 'Nanos Unikernels',
          type: 'Research Thesis',
          description:
            'Análisis del rendimiento y del comportamiento de los Nanos Unikernels en entornos multithread.',
          tech: 'C/C++ · Golang',
        },
        {
          id: 'steam',
          code: 'P.02',
          name: 'Steam Discount Adviser',
          type: 'Desktop App',
          description:
            'App multiplataforma para monitorizar los precios de Steam con notificaciones en segundo plano y wishlist local.',
          tech: 'Flutter · Dart · API',
        },
        {
          id: 'datacare',
          code: 'P.03',
          name: 'DataCare',
          type: 'SaaS Web App',
          description:
            'Aplicación SPA para la gestión completa de consultorios médicos: pacientes, citas e historiales.',
          tech: 'PHP · JS · Tomcat · SQL',
        },
      ],
    },
    contact: {
      num: '05',
      title: 'Contacto',
      tag: 'Respondo en pocos días',
      directTitle: 'Contactos directos',
      formTitle: 'Envíame un mensaje',
      direct: [
        { id: 'email', label: 'Email', value: 'matiasnegro@outlook.it', href: 'mailto:matiasnegro@outlook.it' },
        { id: 'github', label: 'GitHub', value: 'github.com/MatiasNegro', href: 'https://github.com/MatiasNegro' },
        { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/matias-negro', href: 'https://linkedin.com/in/matias-negro' },
        { id: 'cv', label: 'CV', value: 'Descargar el PDF', href: '/CV_EN.pdf' },
      ],
      form: {
        name: 'Nombre y apellido',
        email: 'Dirección de email',
        message: 'Mensaje',
        submit: 'Enviar mensaje',
        sending: 'Enviando…',
        success: 'Mensaje enviado. Gracias — te responderé lo antes posible.',
        error: 'Algo salió mal. Inténtalo de nuevo o escríbeme directamente por email.',
      },
    },
    colophon: {
      type: 'Compuesto en Fraunces, Archivo & IBM Plex Mono',
      stack: 'React + Vite — Cloudflare Pages',
      rights: '© 2025 Matias Negro',
      backToTop: 'Volver arriba',
    },
  },
};
