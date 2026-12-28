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
  ['Modbus TCP', 'Snap7', 'NI-DAQmx (Python/C)', 'C', 'C++'],
  ['Python', 'Pandas', 'MATLAB', 'Kafka', 'SQL'],
  ['ERP', 'CRM', '.NET', 'C#', 'Razor Pages', 'SQL'],
  ['Symfony', 'PHP', 'Java', 'Go', 'Docker', 'Git'],
  ['React', 'Flutter', 'Dart', 'JavaScript', 'SignalR'],
  ['LLM Integration', 'Mistral (LLM)', 'AI Agents', 'Prompt Engineering', 'Chatbot Development'],
];

/** Un decimale, con il separatore della lingua. */
const one = (locale) => (n) => n.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const it = one('it');
const en = one('en');
const es = one('es');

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
      lead: 'Costruisco i sistemi che collegano la produzione all’azienda: acquisizione e analisi dei dati, gestionali ed ERP, servizi e interfacce.',
      cv: 'Scarica il CV',
      traffic: 'Traffico',
      perSecond: 'richieste/s',
      instances: 'Istanze attive',
      pieces: 'Pezzi buoni',
      broker: 'Messaggi in Kafka',
      kill: 'Spegni un’istanza',
      play: 'Riprendi',
      pause: 'Pausa',
      note: 'Architettura d’esempio, simulata nel browser. Provoca un’anomalia sulla macchina e seguila fino all’ERP.',
      // nome del nodo e testo del suo indicatore
      nodes: {
        web: ['Web', (s) => `${it(s.value)} richieste/s`],
        mobile: ['Mobile', (s) => (s.status === 'alert' ? 'Tecnico avvisato' : `${it(s.value)} richieste/s`)],
        gateway: ['Gateway', (s) => `${s.value} in attesa`],
        services: ['Istanze', (s) => `${s.value} su ${s.of} attive`],
        llm: ['LLM', (s) => `${s.value} risposte`],
        sql: ['SQL', (s) => `${it(s.value)} scritture/s`],
        kafka: ['Kafka', (s) => `${s.value} in coda`],
        workers: ['Worker', (s) => `${s.value} su ${s.of} attivi`],
        plc: ['Linea e PLC', (s) => (s.stopped ? `Ferma da ${Math.round(s.down)} s` : s.status === 'alert' ? 'Pressa troppo calda' : `${s.value} buoni, ${s.scrap} ${s.scrap === 1 ? 'scarto' : 'scarti'}`)],
        analytics: ['Analisi', (s) => (s.status === 'alert' ? 'Anomalia rilevata' : `${it(s.value)} °C`)],
        warehouse: ['Magazzino', (s) => `${s.value} pallet`],
        erp: ['ERP', (s) => (s.status === 'alert' ? 'Intervento aperto' : s.closed ? `Intervento chiuso, ${Math.round(s.down)} s` : `${s.value} pezzi in giacenza`)],
      },
    },
    incident: {
      trigger: 'Simula un’anomalia',
      running: 'Anomalia in corso',
      steps: {
        stop: 'Pezzo difettoso, linea ferma',
        detected: 'L’analisi rileva l’anomalia',
        job: 'L’ERP apre l’intervento',
        notified: 'Il tecnico riceve l’avviso',
        repaired: 'Il tecnico ripara la pressa',
      },
      done: (s) => `Linea ripartita dopo ${s} s di fermo`,
    },
    layers: [
      {
        title: 'Acquisizione dati',
        text: 'Segnali letti da PLC e strumenti di misura, direttamente dalle macchine, e messi in coda senza perdere letture.',
        tools: TOOLS[0],
      },
      {
        title: 'Analisi dei dati',
        text: 'Le letture diventano andamenti, medie e anomalie: quello che serve per capire cosa succede in reparto.',
        tools: TOOLS[1],
      },
      {
        title: 'ERP e sistemi informativi',
        text: 'Ordini, produzione e magazzino nello stesso flusso, con dati coerenti tra il gestionale e il reparto.',
        tools: TOOLS[2],
      },
      {
        title: 'Servizi',
        text: 'La logica di business, in container. Se un’istanza cade, le altre reggono il traffico finché non torna su.',
        tools: TOOLS[3],
      },
      {
        title: 'Interfacce',
        text: 'Portali web e app mobile: quello che le persone usano ogni giorno, aggiornato in tempo reale.',
        tools: TOOLS[4],
      },
      {
        title: 'AI e automazione',
        text: 'Modelli linguistici collegati ai processi: agenti, chatbot, integrazioni.',
        tools: TOOLS[5],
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
      lead: 'I build the systems that connect the factory floor to the business: data acquisition and analysis, management software and ERP, services and interfaces.',
      cv: 'Download CV',
      traffic: 'Traffic',
      perSecond: 'requests/s',
      instances: 'Running instances',
      pieces: 'Good parts',
      broker: 'Messages in Kafka',
      kill: 'Shut down an instance',
      play: 'Resume',
      pause: 'Pause',
      note: 'Example architecture, simulated in your browser. Trigger an anomaly on the machine and follow it to the ERP.',
      // nome del nodo e testo del suo indicatore
      nodes: {
        web: ['Web', (s) => `${en(s.value)} requests/s`],
        mobile: ['Mobile', (s) => (s.status === 'alert' ? 'Technician notified' : `${en(s.value)} requests/s`)],
        gateway: ['Gateway', (s) => `${s.value} waiting`],
        services: ['Instances', (s) => `${s.value} of ${s.of} running`],
        llm: ['LLM', (s) => `${s.value} answers`],
        sql: ['SQL', (s) => `${en(s.value)} writes/s`],
        kafka: ['Kafka', (s) => `${s.value} queued`],
        workers: ['Workers', (s) => `${s.value} of ${s.of} running`],
        plc: ['Line and PLC', (s) => (s.stopped ? `Stopped for ${Math.round(s.down)} s` : s.status === 'alert' ? 'Press too hot' : `${s.value} good, ${s.scrap} scrapped`)],
        analytics: ['Analysis', (s) => (s.status === 'alert' ? 'Anomaly detected' : `${en(s.value)} °C`)],
        warehouse: ['Warehouse', (s) => `${s.value} pallets`],
        erp: ['ERP', (s) => (s.status === 'alert' ? 'Work order opened' : s.closed ? `Work order closed, ${Math.round(s.down)} s` : `${s.value} parts in stock`)],
      },
    },
    incident: {
      trigger: 'Simulate an anomaly',
      running: 'Anomaly in progress',
      steps: {
        stop: 'Faulty part, line stopped',
        detected: 'Analysis detects the anomaly',
        job: 'The ERP opens a work order',
        notified: 'The technician is notified',
        repaired: 'The technician repairs the press',
      },
      done: (s) => `Line running again after ${s} s of downtime`,
    },
    layers: [
      {
        title: 'Data acquisition',
        text: 'Signals read from PLCs and measuring instruments, straight from the machines, and queued without losing a reading.',
        tools: TOOLS[0],
      },
      {
        title: 'Data analysis',
        text: 'Readings become trends, averages and anomalies: what you need to understand what is happening on the floor.',
        tools: TOOLS[1],
      },
      {
        title: 'ERP and information systems',
        text: 'Orders, production and warehouse in a single flow, with data that agrees between the office and the floor.',
        tools: TOOLS[2],
      },
      {
        title: 'Services',
        text: 'The business logic, in containers. If an instance goes down, the others carry the traffic until it is back.',
        tools: TOOLS[3],
      },
      {
        title: 'Interfaces',
        text: 'Web portals and mobile apps: what people use every day, updated in real time.',
        tools: TOOLS[4],
      },
      {
        title: 'AI and automation',
        text: 'Language models connected to real processes: agents, chatbots, integrations.',
        tools: TOOLS[5],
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
      lead: 'Construyo los sistemas que conectan la producción con la empresa: adquisición y análisis de datos, software de gestión y ERP, servicios e interfaces.',
      cv: 'Descargar CV',
      traffic: 'Tráfico',
      perSecond: 'peticiones/s',
      instances: 'Instancias activas',
      pieces: 'Piezas buenas',
      broker: 'Mensajes en Kafka',
      kill: 'Apagar una instancia',
      play: 'Reanudar',
      pause: 'Pausa',
      note: 'Arquitectura de ejemplo, simulada en el navegador. Provoca una anomalía en la máquina y síguela hasta el ERP.',
      // nome del nodo e testo del suo indicatore
      nodes: {
        web: ['Web', (s) => `${es(s.value)} peticiones/s`],
        mobile: ['Mobile', (s) => (s.status === 'alert' ? 'Técnico avisado' : `${es(s.value)} peticiones/s`)],
        gateway: ['Gateway', (s) => `${s.value} en espera`],
        services: ['Instancias', (s) => `${s.value} de ${s.of} activas`],
        llm: ['LLM', (s) => `${s.value} respuestas`],
        sql: ['SQL', (s) => `${es(s.value)} escrituras/s`],
        kafka: ['Kafka', (s) => `${s.value} en cola`],
        workers: ['Workers', (s) => `${s.value} de ${s.of} activos`],
        plc: ['Línea y PLC', (s) => (s.stopped ? `Parada desde hace ${Math.round(s.down)} s` : s.status === 'alert' ? 'Prensa demasiado caliente' : `${s.value} buenas, ${s.scrap} ${s.scrap === 1 ? 'descarte' : 'descartes'}`)],
        analytics: ['Análisis', (s) => (s.status === 'alert' ? 'Anomalía detectada' : `${es(s.value)} °C`)],
        warehouse: ['Almacén', (s) => `${s.value} palés`],
        erp: ['ERP', (s) => (s.status === 'alert' ? 'Intervención abierta' : s.closed ? `Intervención cerrada, ${Math.round(s.down)} s` : `${s.value} piezas en stock`)],
      },
    },
    incident: {
      trigger: 'Simular una anomalía',
      running: 'Anomalía en curso',
      steps: {
        stop: 'Pieza defectuosa, línea parada',
        detected: 'El análisis detecta la anomalía',
        job: 'El ERP abre la intervención',
        notified: 'El técnico recibe el aviso',
        repaired: 'El técnico repara la prensa',
      },
      done: (s) => `Línea en marcha tras ${s} s de parada`,
    },
    layers: [
      {
        title: 'Adquisición de datos',
        text: 'Señales leídas de PLC e instrumentos de medida, directamente de las máquinas, y puestas en cola sin perder lecturas.',
        tools: TOOLS[0],
      },
      {
        title: 'Análisis de datos',
        text: 'Las lecturas se convierten en tendencias, medias y anomalías: lo necesario para entender qué ocurre en planta.',
        tools: TOOLS[1],
      },
      {
        title: 'ERP y sistemas de información',
        text: 'Pedidos, producción y almacén en un mismo flujo, con datos coherentes entre la gestión y la planta.',
        tools: TOOLS[2],
      },
      {
        title: 'Servicios',
        text: 'La lógica de negocio, en contenedores. Si una instancia cae, las demás sostienen el tráfico hasta que vuelve.',
        tools: TOOLS[3],
      },
      {
        title: 'Interfaces',
        text: 'Portales web y apps móviles: lo que las personas usan cada día, actualizado en tiempo real.',
        tools: TOOLS[4],
      },
      {
        title: 'IA y automatización',
        text: 'Modelos de lenguaje conectados a los procesos: agentes, chatbots, integraciones.',
        tools: TOOLS[5],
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
