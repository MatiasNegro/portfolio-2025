export const LANGUAGES = [
  { code: 'it', label: 'IT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
];

/* ---------- Dati comuni a tutte le lingue ---------- */

export const EMAIL = 'matiasnegro@outlook.it';

export const LINKS = {
  github: { href: 'https://github.com/MatiasNegro', value: 'github.com/MatiasNegro' },
  linkedin: { href: 'https://linkedin.com/in/matias-negro', value: 'linkedin.com/in/matias-negro' },
  cv: '/CV_EN.pdf',
};

/**
 * Percorso, dal più recente. `from` e `to` sono [anno, trimestre] inclusi;
 * `to: null` significa "ancora in corso". I testi stanno in `path.items`.
 */
export const PATH = [
  { id: 'csd', kind: 'work', from: [2025, 3], to: null },
  { id: 'cern', kind: 'study', from: [2025, 2], to: [2025, 2] },
  { id: 'fabbrica', kind: 'work', from: [2025, 1], to: [2025, 3] },
  { id: 'msc', kind: 'study', from: [2024, 4], to: [2026, 4] },
  { id: 'bsc', kind: 'study', from: [2019, 4], to: [2024, 4] },
  { id: 'mediaworld', kind: 'work', from: [2018, 4], to: [2019, 2] },
];

const LANGS = ['Java', 'Python', 'C', 'C++', 'C#', 'PHP', 'SQL', 'Go', 'Dart', 'JavaScript'];
const TOOLS = ['Symfony', 'React', 'Flutter', '.NET', 'Razor Pages', 'SignalR', 'Docker', 'Kafka', 'Pandas', 'Git'];
const INDUSTRIAL = ['NI-DAQmx (Python/C)', 'Snap7', 'Modbus TCP'];
const AI = ['LLM Integration', 'Mistral (LLM)', 'Prompt Engineering', 'AI Agents', 'Chatbot Development'];

export const translations = {
  /* ============================================================ ITALIANO */
  it: {
    title: 'Matias Negro — Software Engineer & Full Stack Developer',
    skip: 'Vai al contenuto',
    navAria: 'Sezioni del sito',
    nav: [
      { id: 'percorso', label: 'Percorso' },
      { id: 'progetti', label: 'Progetti' },
      { id: 'competenze', label: 'Competenze' },
      { id: 'contatti', label: 'Contatti' },
    ],
    hero: {
      role: 'Software Engineer & Full Stack Developer',
      lead: 'Progetto e sviluppo software su misura per le aziende in CSD: web e mobile, dal database al deployment.',
      cv: 'Scarica il CV',
      beat: 'Ho suonato la batteria in una band e scritto una tesi sul multithreading. In entrambi i casi si tratta di tenere a tempo parti parallele. Clicca i quadrati e cambia il ritmo.',
      seqAria: 'Drum machine: usa le frecce per spostarti e Invio per accendere o spegnere un colpo',
      lanes: ['Hi-hat', 'Tom', 'Rullante', 'Cassa'],
      step: 'passo',
      play: 'Riprendi',
      pause: 'Pausa',
      soundOn: 'Attiva il suono',
      soundOff: 'Disattiva il suono',
    },
    degree: {
      title: 'Laurea magistrale con 109 su 110',
      gridAria: '110 quadrati, 109 accesi',
      course: 'Computer Engineering, curriculum Sistemi Informativi in Rete. Università degli Studi di Bergamo, 2026.',
      bio: 'Sono un ingegnere informatico focalizzato su architetture di sistema e tecnologie emergenti. Unisco la passione per la progettazione di soluzioni scalabili e l’open-source con un interesse verso le dinamiche economiche.',
      facts: [
        ['Base', 'Cesano Maderno (MB)'],
        ['Lingue', 'Italiano, spagnolo, inglese'],
        ['Cittadinanza', 'Italiana e spagnola'],
        ['Fuori dal lavoro', 'Batteria, calcio, teatro'],
      ],
    },
    path: {
      title: 'Studio e lavoro, spesso in parallelo',
      work: 'Lavoro',
      study: 'Studio',
      items: {
        csd: {
          period: 'Ago 2025 — oggi',
          title: 'Software Engineer',
          org: 'CSD Srl, Computer Service Due',
          text: 'Progettazione e sviluppo end-to-end di soluzioni software custom per l’ottimizzazione dei processi aziendali. Analisi dei requisiti, progettazione architetturale scalabile e implementazione Full-Stack (Web & Mobile). Gestione del ciclo di vita del software, dal database testing al deployment.',
        },
        cern: {
          period: 'Primavera 2025',
          title: 'CERN Spring School',
          org: 'CERN, Pori (Finlandia)',
          text: 'Computer Science and Modern Technology.',
        },
        fabbrica: {
          period: 'Feb 2025 — Lug 2025',
          title: 'Programmatore & Facilitatore Digitale',
          org: 'Fabbrica Innovazione',
          text: 'Sviluppo e manutenzione di applicazioni web interne basate su framework Symfony (PHP) e integrazione database. Supporto diretto a utenti nell’utilizzo quotidiano di strumenti digitali e tecnologici.',
        },
        msc: {
          period: '2024 — 2026',
          title: 'M.Sc. Computer Engineering',
          org: 'Università degli Studi di Bergamo',
          text: 'Curriculum SIR (Sistemi Informativi in Rete). Voto: 109/110.',
        },
        bsc: {
          period: '2019 — 2024',
          title: 'B.Sc. Ingegneria Informatica',
          org: 'Università degli Studi di Bergamo',
          text: 'Voto: 94/110.',
        },
        mediaworld: {
          period: 'Ott 2018 — Apr 2019',
          title: 'Sales Assistant',
          org: 'MediaWorld',
          text: 'Gestione della clientela e consulenza tecnica su prodotti IT.',
        },
      },
    },
    projects: {
      title: 'Progetti',
      nanos: {
        name: 'Nanos Unikernels',
        type: 'Tesi di laurea triennale',
        text: 'Un unikernel racchiude una sola applicazione e le parti di sistema operativo che le servono. Nanos esegue un unico processo, che però può avere molti thread: la tesi ne analizza prestazioni e comportamento.',
        tech: 'C/C++, Go',
        control: 'Thread',
        result: (n, s) => `24 blocchi di lavoro in ${s} passi`,
        note: 'Caso ideale. Nella realtà entra in gioco lo scheduler.',
      },
      steam: {
        name: 'Steam Discount Adviser',
        type: 'App desktop, progetto universitario',
        text: 'App cross-platform che controlla i prezzi su Steam in background e invia una notifica quando un gioco scende sotto la soglia scelta. La wishlist resta in locale.',
        tech: 'Flutter, Dart, API',
        control: 'Avvisami sotto',
        none: 'Nessuna notifica con questa soglia',
        result: (n) => `${n === 1 ? '1 notifica' : `${n} notifiche`} in 24 settimane`,
        note: 'Prezzi di esempio.',
      },
      datacare: {
        name: 'DataCare',
        type: 'Web app, progetto universitario',
        text: 'Applicazione single-page per la gestione di uno studio medico: pazienti, appuntamenti e cartelle.',
        tech: 'PHP, JavaScript, Tomcat, SQL',
        days: ['Lun', 'Mar', 'Mer', 'Gio', 'Ven'],
        gridAria: 'Agenda della settimana',
        result: (n) => (n === 1 ? '1 appuntamento questa settimana' : `${n} appuntamenti questa settimana`),
        note: 'Clicca un orario per prenotarlo o liberarlo.',
      },
    },
    skills: {
      title: 'Competenze tecniche',
      groups: [
        { label: 'Linguaggi', items: LANGS },
        { label: 'Framework e tool', items: TOOLS },
        { label: 'Acquisizione dati e protocolli industriali', items: INDUSTRIAL },
        { label: 'AI e automazione', items: AI },
      ],
    },
    contact: {
      title: 'Contatti',
      tag: 'Rispondo entro pochi giorni.',
      cv: 'Scarica il PDF',
      form: {
        name: 'Nome e cognome',
        email: 'Indirizzo email',
        message: 'Messaggio',
        submit: 'Invia messaggio',
        sending: 'Invio in corso…',
        success: 'Messaggio inviato. Grazie, ti risponderò al più presto.',
        error: 'Qualcosa è andato storto. Riprova, oppure scrivimi direttamente via email.',
      },
    },
    toTop: 'Torna all’inizio',
  },

  /* ============================================================ ENGLISH */
  en: {
    title: 'Matias Negro — Software Engineer & Full Stack Developer',
    skip: 'Skip to content',
    navAria: 'Site sections',
    nav: [
      { id: 'percorso', label: 'Path' },
      { id: 'progetti', label: 'Projects' },
      { id: 'competenze', label: 'Skills' },
      { id: 'contatti', label: 'Contact' },
    ],
    hero: {
      role: 'Software Engineer & Full Stack Developer',
      lead: 'I design and build custom business software at CSD: web and mobile, from the database to deployment.',
      cv: 'Download CV',
      beat: 'I played drums in a band and wrote a thesis on multithreading. Both come down to keeping parallel parts in time. Click the squares to change the beat.',
      seqAria: 'Drum machine: use the arrow keys to move and Enter to switch a hit on or off',
      lanes: ['Hi-hat', 'Tom', 'Snare', 'Kick'],
      step: 'step',
      play: 'Resume',
      pause: 'Pause',
      soundOn: 'Turn sound on',
      soundOff: 'Turn sound off',
    },
    degree: {
      title: 'Master’s degree, 109 out of 110',
      gridAria: '110 squares, 109 of them lit',
      course: 'Computer Engineering, Networked Information Systems curriculum. University of Bergamo, 2026.',
      bio: 'I am a computer engineer focused on system architectures and emerging technologies. I combine a passion for designing scalable solutions and open-source with an interest in economic dynamics.',
      facts: [
        ['Based in', 'Cesano Maderno, near Milan'],
        ['Languages', 'Italian, Spanish, English'],
        ['Citizenship', 'Italian and Spanish'],
        ['Outside work', 'Drums, football, theatre'],
      ],
    },
    path: {
      title: 'Study and work, often in parallel',
      work: 'Work',
      study: 'Study',
      items: {
        csd: {
          period: 'Aug 2025 — present',
          title: 'Software Engineer',
          org: 'CSD Srl, Computer Service Due',
          text: 'End-to-end design and development of custom software solutions for business process optimization. Requirements analysis, scalable architectural design and Full-Stack implementation (Web & Mobile). Management of the software lifecycle, from database testing to deployment.',
        },
        cern: {
          period: 'Spring 2025',
          title: 'CERN Spring School',
          org: 'CERN, Pori (Finland)',
          text: 'Computer Science and Modern Technology.',
        },
        fabbrica: {
          period: 'Feb 2025 — Jul 2025',
          title: 'Programmer & Digital Facilitator',
          org: 'Fabbrica Innovazione',
          text: 'Development and maintenance of internal web applications based on the Symfony framework (PHP) and database integration. Direct support to users in the everyday use of digital and technological tools.',
        },
        msc: {
          period: '2024 — 2026',
          title: 'M.Sc. Computer Engineering',
          org: 'University of Bergamo',
          text: 'SIR curriculum (Networked Information Systems). Final grade: 109/110.',
        },
        bsc: {
          period: '2019 — 2024',
          title: 'B.Sc. Computer Engineering',
          org: 'University of Bergamo',
          text: 'Final grade: 94/110.',
        },
        mediaworld: {
          period: 'Oct 2018 — Apr 2019',
          title: 'Sales Assistant',
          org: 'MediaWorld',
          text: 'Customer management and technical consulting on IT products.',
        },
      },
    },
    projects: {
      title: 'Projects',
      nanos: {
        name: 'Nanos Unikernels',
        type: 'Bachelor’s thesis',
        text: 'A unikernel packs a single application together with the operating system parts it needs. Nanos runs just one process, but that process can have many threads: the thesis analyses how it performs and behaves.',
        tech: 'C/C++, Go',
        control: 'Threads',
        result: (n, s) => `24 blocks of work in ${s} steps`,
        note: 'Ideal case. In practice the scheduler has its say.',
      },
      steam: {
        name: 'Steam Discount Adviser',
        type: 'Desktop app, university project',
        text: 'Cross-platform app that watches Steam prices in the background and sends a notification when a game drops below the price you set. The wishlist stays on your machine.',
        tech: 'Flutter, Dart, API',
        control: 'Notify me below',
        none: 'No notifications at this price',
        result: (n) => `${n === 1 ? '1 notification' : `${n} notifications`} in 24 weeks`,
        note: 'Sample prices.',
      },
      datacare: {
        name: 'DataCare',
        type: 'Web app, university project',
        text: 'Single-page application for running a medical practice: patients, appointments and records.',
        tech: 'PHP, JavaScript, Tomcat, SQL',
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        gridAria: 'This week’s schedule',
        result: (n) => (n === 1 ? '1 appointment this week' : `${n} appointments this week`),
        note: 'Click a time to book it or free it.',
      },
    },
    skills: {
      title: 'Technical skills',
      groups: [
        { label: 'Languages', items: LANGS },
        { label: 'Frameworks and tools', items: TOOLS },
        { label: 'Data acquisition and industrial protocols', items: INDUSTRIAL },
        { label: 'AI and automation', items: AI },
      ],
    },
    contact: {
      title: 'Contact',
      tag: 'I reply within a few days.',
      cv: 'Download the PDF',
      form: {
        name: 'Full name',
        email: 'Email address',
        message: 'Message',
        submit: 'Send message',
        sending: 'Sending…',
        success: 'Message sent. Thank you, I’ll get back to you soon.',
        error: 'Something went wrong. Please try again, or email me directly.',
      },
    },
    toTop: 'Back to top',
  },

  /* ============================================================ ESPAÑOL */
  es: {
    title: 'Matias Negro — Ingeniero de Software y Desarrollador Full Stack',
    skip: 'Ir al contenido',
    navAria: 'Secciones del sitio',
    nav: [
      { id: 'percorso', label: 'Trayectoria' },
      { id: 'progetti', label: 'Proyectos' },
      { id: 'competenze', label: 'Competencias' },
      { id: 'contatti', label: 'Contacto' },
    ],
    hero: {
      role: 'Ingeniero de Software y Desarrollador Full Stack',
      lead: 'Diseño y desarrollo software a medida para empresas en CSD: web y mobile, de la base de datos al despliegue.',
      cv: 'Descargar CV',
      beat: 'Toqué la batería en una banda y escribí una tesis sobre multithreading. En ambos casos se trata de mantener a tempo partes paralelas. Haz clic en los cuadrados y cambia el ritmo.',
      seqAria: 'Caja de ritmos: usa las flechas para moverte y Enter para activar o desactivar un golpe',
      lanes: ['Hi-hat', 'Tom', 'Caja', 'Bombo'],
      step: 'paso',
      play: 'Reanudar',
      pause: 'Pausa',
      soundOn: 'Activar el sonido',
      soundOff: 'Desactivar el sonido',
    },
    degree: {
      title: 'Máster con 109 sobre 110',
      gridAria: '110 cuadrados, 109 encendidos',
      course: 'Computer Engineering, currículum Sistemas de Información en Red. Università degli Studi di Bergamo, 2026.',
      bio: 'Soy un ingeniero informático enfocado en arquitecturas de sistemas y tecnologías emergentes. Combino la pasión por el diseño de soluciones escalables y el open-source con un interés por las dinámicas económicas.',
      facts: [
        ['Vivo en', 'Cesano Maderno, cerca de Milán'],
        ['Idiomas', 'Italiano, español, inglés'],
        ['Ciudadanía', 'Italiana y española'],
        ['Fuera del trabajo', 'Batería, fútbol, teatro'],
      ],
    },
    path: {
      title: 'Estudio y trabajo, a menudo en paralelo',
      work: 'Trabajo',
      study: 'Estudio',
      items: {
        csd: {
          period: 'Ago 2025 — presente',
          title: 'Software Engineer',
          org: 'CSD Srl, Computer Service Due',
          text: 'Diseño y desarrollo end-to-end de soluciones de software a medida para la optimización de los procesos empresariales. Análisis de requisitos, diseño de arquitecturas escalables e implementación Full-Stack (Web y Mobile). Gestión del ciclo de vida del software, desde las pruebas de base de datos hasta el despliegue.',
        },
        cern: {
          period: 'Primavera 2025',
          title: 'CERN Spring School',
          org: 'CERN, Pori (Finlandia)',
          text: 'Computer Science and Modern Technology.',
        },
        fabbrica: {
          period: 'Feb 2025 — Jul 2025',
          title: 'Programador y Facilitador Digital',
          org: 'Fabbrica Innovazione',
          text: 'Desarrollo y mantenimiento de aplicaciones web internas basadas en el framework Symfony (PHP) e integración de bases de datos. Apoyo directo a usuarios en el uso cotidiano de herramientas digitales y tecnológicas.',
        },
        msc: {
          period: '2024 — 2026',
          title: 'M.Sc. Computer Engineering',
          org: 'Università degli Studi di Bergamo',
          text: 'Curriculum SIR (Sistemas de Información en Red). Nota final: 109/110.',
        },
        bsc: {
          period: '2019 — 2024',
          title: 'B.Sc. Ingeniería Informática',
          org: 'Università degli Studi di Bergamo',
          text: 'Nota final: 94/110.',
        },
        mediaworld: {
          period: 'Oct 2018 — Abr 2019',
          title: 'Sales Assistant',
          org: 'MediaWorld',
          text: 'Gestión de clientes y asesoramiento técnico sobre productos de IT.',
        },
      },
    },
    projects: {
      title: 'Proyectos',
      nanos: {
        name: 'Nanos Unikernels',
        type: 'Tesis de grado',
        text: 'Un unikernel reúne una sola aplicación y las partes del sistema operativo que necesita. Nanos ejecuta un único proceso, que sin embargo puede tener muchos threads: la tesis analiza su rendimiento y su comportamiento.',
        tech: 'C/C++, Go',
        control: 'Threads',
        result: (n, s) => `24 bloques de trabajo en ${s} pasos`,
        note: 'Caso ideal. En la práctica interviene el scheduler.',
      },
      steam: {
        name: 'Steam Discount Adviser',
        type: 'App de escritorio, proyecto universitario',
        text: 'App multiplataforma que vigila los precios de Steam en segundo plano y envía una notificación cuando un juego baja del precio elegido. La wishlist se guarda en local.',
        tech: 'Flutter, Dart, API',
        control: 'Avísame por debajo de',
        none: 'Ninguna notificación con este precio',
        result: (n) => `${n === 1 ? '1 notificación' : `${n} notificaciones`} en 24 semanas`,
        note: 'Precios de ejemplo.',
      },
      datacare: {
        name: 'DataCare',
        type: 'Web app, proyecto universitario',
        text: 'Aplicación single-page para la gestión de un consultorio médico: pacientes, citas e historiales.',
        tech: 'PHP, JavaScript, Tomcat, SQL',
        days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'],
        gridAria: 'Agenda de la semana',
        result: (n) => (n === 1 ? '1 cita esta semana' : `${n} citas esta semana`),
        note: 'Haz clic en una hora para reservarla o liberarla.',
      },
    },
    skills: {
      title: 'Competencias técnicas',
      groups: [
        { label: 'Lenguajes', items: LANGS },
        { label: 'Frameworks y herramientas', items: TOOLS },
        { label: 'Adquisición de datos y protocolos industriales', items: INDUSTRIAL },
        { label: 'IA y automatización', items: AI },
      ],
    },
    contact: {
      title: 'Contacto',
      tag: 'Respondo en pocos días.',
      cv: 'Descargar el PDF',
      form: {
        name: 'Nombre y apellido',
        email: 'Dirección de email',
        message: 'Mensaje',
        submit: 'Enviar mensaje',
        sending: 'Enviando…',
        success: 'Mensaje enviado. Gracias, te responderé lo antes posible.',
        error: 'Algo salió mal. Inténtalo de nuevo o escríbeme directamente por email.',
      },
    },
    toTop: 'Volver arriba',
  },
};
