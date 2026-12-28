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

/* Le tecnologie, nell'ordine dei livelli raccontati in `layers` */
const TOOLS = [
  ['React', 'Flutter', 'Dart', 'JavaScript', 'Razor Pages', 'SignalR'],
  ['.NET', 'C#', 'Symfony', 'PHP', 'Java', 'Go', 'Python', 'Docker', 'Git'],
  ['Kafka', 'SQL', 'Pandas'],
  ['Modbus TCP', 'Snap7', 'NI-DAQmx (Python/C)', 'C', 'C++'],
  ['LLM Integration', 'Mistral (LLM)', 'AI Agents', 'Prompt Engineering', 'Chatbot Development'],
];

export const translations = {
  /* ============================================================ ITALIANO */
  it: {
    title: 'Matias Negro — Software Engineer & Full Stack Developer',
    skip: 'Vai al contenuto',
    navAria: 'Sezioni del sito',
    nav: [
      { id: 'esperienza', label: 'Esperienza' },
      { id: 'formazione', label: 'Formazione' },
      { id: 'progetti', label: 'Progetti' },
      { id: 'contatti', label: 'Contatti' },
    ],
    hero: {
      role: 'Software Engineer & Full Stack Developer',
      lead: 'Progetto e costruisco sistemi software: dalle interfacce ai servizi, dai dati fino alle macchine in produzione.',
      cv: 'Scarica il CV',
      traffic: 'Traffico',
      perSecond: 'richieste/s',
      instances: 'Istanze attive',
      queued: 'Richieste in attesa',
      broker: 'Messaggi in Kafka',
      kill: 'Spegni un’istanza',
      play: 'Riprendi',
      pause: 'Pausa',
      note: 'Architettura d’esempio, simulata nel browser. Alza il traffico o clicca un’istanza per spegnerla.',
      nodes: {
        web: 'Web',
        mobile: 'Mobile',
        gateway: 'Gateway',
        services: 'Istanze',
        llm: 'LLM',
        sql: 'SQL',
        kafka: 'Kafka',
        workers: 'Worker',
        plc: 'PLC e sensori',
      },
    },
    layers: [
      {
        title: 'Interfacce',
        text: 'Portali web e app mobile: quello che le persone usano ogni giorno, aggiornato in tempo reale.',
        tools: TOOLS[0],
      },
      {
        title: 'Servizi',
        text: 'La logica di business, in container. Se un’istanza cade, le altre reggono il traffico finché non torna su.',
        tools: TOOLS[1],
      },
      {
        title: 'Eventi e dati',
        text: 'Le code assorbono i picchi e disaccoppiano i sistemi. I database tengono le informazioni integre.',
        tools: TOOLS[2],
      },
      {
        title: 'Macchine',
        text: 'Dati letti da PLC e strumenti di misura, e portati fino ai sistemi aziendali.',
        tools: TOOLS[3],
      },
      {
        title: 'AI e automazione',
        text: 'Modelli linguistici collegati ai processi: agenti, chatbot, integrazioni.',
        tools: TOOLS[4],
      },
    ],
    experience: {
      title: 'Esperienza',
      items: [
        {
          period: 'Ago 2025 — oggi',
          title: 'Software Engineer',
          org: 'CSD Srl, Computer Service Due',
          text: 'Progettazione e sviluppo end-to-end di soluzioni software custom per l’ottimizzazione dei processi aziendali. Analisi dei requisiti, progettazione architetturale scalabile e implementazione Full-Stack (Web & Mobile). Gestione del ciclo di vita del software, dal database testing al deployment.',
        },
        {
          period: 'Feb 2025 — Lug 2025',
          title: 'Programmatore & Facilitatore Digitale',
          org: 'Fabbrica Innovazione',
          text: 'Sviluppo e manutenzione di applicazioni web interne basate su framework Symfony (PHP) e integrazione database. Supporto diretto a utenti nell’utilizzo quotidiano di strumenti digitali e tecnologici.',
        },
        {
          period: 'Ott 2018 — Apr 2019',
          title: 'Sales Assistant',
          org: 'MediaWorld',
          text: 'Gestione della clientela e consulenza tecnica su prodotti IT.',
        },
      ],
    },
    education: {
      title: 'Formazione',
      master: {
        title: 'Laurea magistrale in Computer Engineering',
        org: 'Università degli Studi di Bergamo',
        text: 'Curriculum SIR (Sistemi Informativi in Rete), 2024 — 2026.',
      },
      bio: 'Sono un ingegnere informatico focalizzato su architetture di sistema e tecnologie emergenti. Unisco la passione per la progettazione di soluzioni scalabili e l’open-source con un interesse verso le dinamiche economiche. Cittadinanza italiana e spagnola; parlo italiano, spagnolo e inglese.',
      items: [
        {
          period: 'Primavera 2025',
          title: 'CERN Spring School',
          org: 'CERN, Pori (Finlandia)',
          text: 'Computer Science and Modern Technology.',
        },
        {
          period: '2019 — 2024',
          title: 'B.Sc. Ingegneria Informatica',
          org: 'Università degli Studi di Bergamo',
          text: 'Voto: 94/110.',
        },
      ],
    },
    projects: {
      title: 'Progetti',
      nanos: {
        name: 'Nanos Unikernels',
        type: 'Tesi di laurea triennale',
        text: 'Un unikernel racchiude una sola applicazione e le parti di sistema operativo che le servono. Nanos esegue un unico processo, che però può avere molti thread: la tesi ne analizza prestazioni e comportamento.',
        tech: 'C/C++, Go',
        labels: { vm: 'Macchina virtuale', app: 'Applicazione', libs: 'Librerie', users: 'Utenti e servizi', kernel: 'Kernel generico' },
      },
      steam: {
        name: 'Steam Discount Adviser',
        type: 'App desktop, progetto universitario',
        text: 'App cross-platform che controlla i prezzi su Steam in background e invia una notifica quando un gioco scende sotto la soglia scelta. La wishlist resta in locale.',
        tech: 'Flutter, Dart, API',
        labels: { app: 'App desktop', monitor: 'Monitor', notify: 'Notifica' },
      },
      datacare: {
        name: 'DataCare',
        type: 'Web app, progetto universitario',
        text: 'Applicazione single-page per la gestione di uno studio medico: pazienti, appuntamenti e cartelle.',
        tech: 'PHP, JavaScript, Tomcat, SQL',
      },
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
      { id: 'esperienza', label: 'Experience' },
      { id: 'formazione', label: 'Education' },
      { id: 'progetti', label: 'Projects' },
      { id: 'contatti', label: 'Contact' },
    ],
    hero: {
      role: 'Software Engineer & Full Stack Developer',
      lead: 'I design and build software systems: from interfaces to services, from data down to the machines on the factory floor.',
      cv: 'Download CV',
      traffic: 'Traffic',
      perSecond: 'requests/s',
      instances: 'Running instances',
      queued: 'Requests waiting',
      broker: 'Messages in Kafka',
      kill: 'Shut down an instance',
      play: 'Resume',
      pause: 'Pause',
      note: 'Example architecture, simulated in your browser. Raise the traffic or click an instance to shut it down.',
      nodes: {
        web: 'Web',
        mobile: 'Mobile',
        gateway: 'Gateway',
        services: 'Instances',
        llm: 'LLM',
        sql: 'SQL',
        kafka: 'Kafka',
        workers: 'Workers',
        plc: 'PLC and sensors',
      },
    },
    layers: [
      {
        title: 'Interfaces',
        text: 'Web portals and mobile apps: what people use every day, updated in real time.',
        tools: TOOLS[0],
      },
      {
        title: 'Services',
        text: 'The business logic, in containers. If an instance goes down, the others carry the traffic until it is back.',
        tools: TOOLS[1],
      },
      {
        title: 'Events and data',
        text: 'Queues absorb the peaks and decouple the systems. Databases keep the information consistent.',
        tools: TOOLS[2],
      },
      {
        title: 'Machines',
        text: 'Data read from PLCs and measuring instruments, and carried through to business systems.',
        tools: TOOLS[3],
      },
      {
        title: 'AI and automation',
        text: 'Language models connected to real processes: agents, chatbots, integrations.',
        tools: TOOLS[4],
      },
    ],
    experience: {
      title: 'Experience',
      items: [
        {
          period: 'Aug 2025 — present',
          title: 'Software Engineer',
          org: 'CSD Srl, Computer Service Due',
          text: 'End-to-end design and development of custom software solutions for business process optimization. Requirements analysis, scalable architectural design and Full-Stack implementation (Web & Mobile). Management of the software lifecycle, from database testing to deployment.',
        },
        {
          period: 'Feb 2025 — Jul 2025',
          title: 'Programmer & Digital Facilitator',
          org: 'Fabbrica Innovazione',
          text: 'Development and maintenance of internal web applications based on the Symfony framework (PHP) and database integration. Direct support to users in the everyday use of digital and technological tools.',
        },
        {
          period: 'Oct 2018 — Apr 2019',
          title: 'Sales Assistant',
          org: 'MediaWorld',
          text: 'Customer management and technical consulting on IT products.',
        },
      ],
    },
    education: {
      title: 'Education',
      master: {
        title: 'Master’s degree in Computer Engineering',
        org: 'University of Bergamo',
        text: 'SIR curriculum (Networked Information Systems), 2024 — 2026.',
      },
      bio: 'I am a computer engineer focused on system architectures and emerging technologies. I combine a passion for designing scalable solutions and open-source with an interest in economic dynamics. Italian and Spanish citizen; I speak Italian, Spanish and English.',
      items: [
        {
          period: 'Spring 2025',
          title: 'CERN Spring School',
          org: 'CERN, Pori (Finland)',
          text: 'Computer Science and Modern Technology.',
        },
        {
          period: '2019 — 2024',
          title: 'B.Sc. Computer Engineering',
          org: 'University of Bergamo',
          text: 'Final grade: 94/110.',
        },
      ],
    },
    projects: {
      title: 'Projects',
      nanos: {
        name: 'Nanos Unikernels',
        type: 'Bachelor’s thesis',
        text: 'A unikernel packs a single application together with the operating system parts it needs. Nanos runs just one process, but that process can have many threads: the thesis analyses how it performs and behaves.',
        tech: 'C/C++, Go',
        labels: { vm: 'Virtual machine', app: 'Application', libs: 'Libraries', users: 'Users and services', kernel: 'Full kernel' },
      },
      steam: {
        name: 'Steam Discount Adviser',
        type: 'Desktop app, university project',
        text: 'Cross-platform app that watches Steam prices in the background and sends a notification when a game drops below the price you set. The wishlist stays on your machine.',
        tech: 'Flutter, Dart, API',
        labels: { app: 'Desktop app', monitor: 'Monitor', notify: 'Notification' },
      },
      datacare: {
        name: 'DataCare',
        type: 'Web app, university project',
        text: 'Single-page application for running a medical practice: patients, appointments and records.',
        tech: 'PHP, JavaScript, Tomcat, SQL',
      },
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
      { id: 'esperienza', label: 'Experiencia' },
      { id: 'formazione', label: 'Formación' },
      { id: 'progetti', label: 'Proyectos' },
      { id: 'contatti', label: 'Contacto' },
    ],
    hero: {
      role: 'Ingeniero de Software y Desarrollador Full Stack',
      lead: 'Diseño y construyo sistemas de software: de las interfaces a los servicios, de los datos a las máquinas en producción.',
      cv: 'Descargar CV',
      traffic: 'Tráfico',
      perSecond: 'peticiones/s',
      instances: 'Instancias activas',
      queued: 'Peticiones en espera',
      broker: 'Mensajes en Kafka',
      kill: 'Apagar una instancia',
      play: 'Reanudar',
      pause: 'Pausa',
      note: 'Arquitectura de ejemplo, simulada en el navegador. Sube el tráfico o haz clic en una instancia para apagarla.',
      nodes: {
        web: 'Web',
        mobile: 'Mobile',
        gateway: 'Gateway',
        services: 'Instancias',
        llm: 'LLM',
        sql: 'SQL',
        kafka: 'Kafka',
        workers: 'Workers',
        plc: 'PLC y sensores',
      },
    },
    layers: [
      {
        title: 'Interfaces',
        text: 'Portales web y apps móviles: lo que las personas usan cada día, actualizado en tiempo real.',
        tools: TOOLS[0],
      },
      {
        title: 'Servicios',
        text: 'La lógica de negocio, en contenedores. Si una instancia cae, las demás sostienen el tráfico hasta que vuelve.',
        tools: TOOLS[1],
      },
      {
        title: 'Eventos y datos',
        text: 'Las colas absorben los picos y desacoplan los sistemas. Las bases de datos mantienen la información íntegra.',
        tools: TOOLS[2],
      },
      {
        title: 'Máquinas',
        text: 'Datos leídos de PLC e instrumentos de medida, y llevados hasta los sistemas de la empresa.',
        tools: TOOLS[3],
      },
      {
        title: 'IA y automatización',
        text: 'Modelos de lenguaje conectados a los procesos: agentes, chatbots, integraciones.',
        tools: TOOLS[4],
      },
    ],
    experience: {
      title: 'Experiencia',
      items: [
        {
          period: 'Ago 2025 — presente',
          title: 'Software Engineer',
          org: 'CSD Srl, Computer Service Due',
          text: 'Diseño y desarrollo end-to-end de soluciones de software a medida para la optimización de los procesos empresariales. Análisis de requisitos, diseño de arquitecturas escalables e implementación Full-Stack (Web y Mobile). Gestión del ciclo de vida del software, desde las pruebas de base de datos hasta el despliegue.',
        },
        {
          period: 'Feb 2025 — Jul 2025',
          title: 'Programador y Facilitador Digital',
          org: 'Fabbrica Innovazione',
          text: 'Desarrollo y mantenimiento de aplicaciones web internas basadas en el framework Symfony (PHP) e integración de bases de datos. Apoyo directo a usuarios en el uso cotidiano de herramientas digitales y tecnológicas.',
        },
        {
          period: 'Oct 2018 — Abr 2019',
          title: 'Sales Assistant',
          org: 'MediaWorld',
          text: 'Gestión de clientes y asesoramiento técnico sobre productos de IT.',
        },
      ],
    },
    education: {
      title: 'Formación',
      master: {
        title: 'Máster en Computer Engineering',
        org: 'Università degli Studi di Bergamo',
        text: 'Curriculum SIR (Sistemas de Información en Red), 2024 — 2026.',
      },
      bio: 'Soy un ingeniero informático enfocado en arquitecturas de sistemas y tecnologías emergentes. Combino la pasión por el diseño de soluciones escalables y el open-source con un interés por las dinámicas económicas. Ciudadanía italiana y española; hablo italiano, español e inglés.',
      items: [
        {
          period: 'Primavera 2025',
          title: 'CERN Spring School',
          org: 'CERN, Pori (Finlandia)',
          text: 'Computer Science and Modern Technology.',
        },
        {
          period: '2019 — 2024',
          title: 'B.Sc. Ingeniería Informática',
          org: 'Università degli Studi di Bergamo',
          text: 'Nota final: 94/110.',
        },
      ],
    },
    projects: {
      title: 'Proyectos',
      nanos: {
        name: 'Nanos Unikernels',
        type: 'Tesis de grado',
        text: 'Un unikernel reúne una sola aplicación y las partes del sistema operativo que necesita. Nanos ejecuta un único proceso, que sin embargo puede tener muchos threads: la tesis analiza su rendimiento y su comportamiento.',
        tech: 'C/C++, Go',
        labels: { vm: 'Máquina virtual', app: 'Aplicación', libs: 'Bibliotecas', users: 'Usuarios y servicios', kernel: 'Kernel genérico' },
      },
      steam: {
        name: 'Steam Discount Adviser',
        type: 'App de escritorio, proyecto universitario',
        text: 'App multiplataforma que vigila los precios de Steam en segundo plano y envía una notificación cuando un juego baja del precio elegido. La wishlist se guarda en local.',
        tech: 'Flutter, Dart, API',
        labels: { app: 'App de escritorio', monitor: 'Monitor', notify: 'Notificación' },
      },
      datacare: {
        name: 'DataCare',
        type: 'Web app, proyecto universitario',
        text: 'Aplicación single-page para la gestión de un consultorio médico: pacientes, citas e historiales.',
        tech: 'PHP, JavaScript, Tomcat, SQL',
      },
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
