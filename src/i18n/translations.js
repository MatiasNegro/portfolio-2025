/* Ogni lingua ha il suo indirizzo: così Google le trova tutte e tre.
   `invite` compare a chi ha il browser in quella lingua ma è su un'altra. */
export const LANGUAGES = [
  { code: 'it', label: 'IT', path: '/', invite: 'Leggi in italiano' },
  { code: 'en', label: 'EN', path: '/en/', invite: 'Read in English' },
  { code: 'es', label: 'ES', path: '/es/', invite: 'Leer en español' },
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
  ['eSolver', 'Odoo', 'CRM', 'MES', 'SQL Server', 'C#', '.NET', 'Razor Pages'],
  ['Symfony', 'PHP', 'Python', 'Java', 'Rust', 'Go', 'PostgreSQL', 'MySQL / MariaDB'],
  ['Linux', 'Bash', 'Zsh', 'PowerShell', 'Docker Compose', 'CI/CD', 'Azure', 'Azure DevOps', 'Cloudflare', 'Git'],
  ['React', 'Flutter', 'Dart', 'JavaScript', 'SignalR'],
  ['AI Agents', 'RAG', 'Chatbot', 'LLM Integration', 'Local LLMs', 'Mistral', 'Prompt Engineering'],
];

/** Un decimale, con il separatore della lingua. */
const one = (locale) => (n) => n.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const it = one('it');
const en = one('en');
const es = one('es');

export const translations = {
  /* ============================================================ ITALIANO */
  it: {
    title: 'Matias Negro, Software Engineer: ERP, dati industriali e web',
    description:
      'Software engineer tra Monza, Milano, Como e Bergamo. Integrazioni con eSolver e Odoo, acquisizione dati da PLC, applicazioni web e mobile, AI.',
    skip: 'Vai al contenuto',
    settings: 'Lingua e tema',
    theme: { light: 'Passa al tema scuro', dark: 'Passa al tema chiaro' },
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
        text: 'Le letture diventano dashboard, andamenti e anomalie: quello che serve per capire cosa succede in reparto.',
        tools: TOOLS[1],
      },
      {
        title: 'ERP e sistemi informativi',
        text: 'Integrazioni, moduli e query su ERP come eSolver e Odoo, e gestionali su misura: ordini, produzione e magazzino con gli stessi dati in ufficio e in reparto.',
        tools: TOOLS[2],
      },
      {
        title: 'Servizi',
        text: 'La logica di business, in container. Se un’istanza cade, le altre reggono il traffico finché non torna su.',
        tools: TOOLS[3],
      },
      {
        title: 'Infrastruttura',
        text: 'Server Linux e Windows, reti, container e cloud, con rilasci automatici e script per le operazioni ripetitive.',
        tools: TOOLS[4],
      },
      {
        title: 'Interfacce',
        text: 'Portali web e app mobile: quello che le persone usano ogni giorno, aggiornato in tempo reale.',
        tools: TOOLS[5],
      },
      {
        title: 'AI e automazione',
        text: 'Chatbot aziendali, ricerca sui documenti e agenti collegati ai processi, anche con modelli in locale.',
        tools: TOOLS[6],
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
      items: [
        {
          name: 'Exploring Nanos Unikernel Behaviour with Multithreading',
          type: 'Tesi di laurea triennale',
          tech: 'C/C++, Go',
          text: 'Un unikernel racchiude una sola applicazione e le parti di sistema operativo che le servono. Nanos esegue un unico processo, che però può avere molti thread: la tesi ne analizza prestazioni e comportamento.',
        },
        {
          name: 'Steam Discount Adviser',
          type: 'App desktop, progetto universitario in coppia',
          tech: 'Flutter, Dart, SQLite, API di Steam',
          text: 'App per Windows, macOS e Linux che resta in background. Ogni giorno alle 19, quando Steam aggiorna gli sconti, controlla i giochi scelti e avvisa se il prezzo è sceso alla soglia impostata.',
        },
      ],
    },
    contact: {
      title: 'Contatti',
      tag: 'Rispondo entro pochi giorni.',
      area: ['Zona', 'Monza e Brianza, Milano, Como, Bergamo e da remoto'],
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
    title: 'Matias Negro, Software Engineer: ERP, industrial data and web',
    description:
      'Software engineer near Milan, Italy, and remote. eSolver and Odoo ERP integrations, PLC data acquisition, web and mobile applications, AI.',
    skip: 'Skip to content',
    settings: 'Language and theme',
    theme: { light: 'Switch to dark theme', dark: 'Switch to light theme' },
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
        text: 'Readings become dashboards, trends and anomalies: what you need to understand what is happening on the floor.',
        tools: TOOLS[1],
      },
      {
        title: 'ERP and information systems',
        text: 'Integrations, modules and queries on ERPs such as eSolver and Odoo, plus custom management software: orders, production and warehouse with the same data in the office and on the floor.',
        tools: TOOLS[2],
      },
      {
        title: 'Services',
        text: 'The business logic, in containers. If an instance goes down, the others carry the traffic until it is back.',
        tools: TOOLS[3],
      },
      {
        title: 'Infrastructure',
        text: 'Linux and Windows servers, networks, containers and cloud, with automated releases and scripts for repetitive work.',
        tools: TOOLS[4],
      },
      {
        title: 'Interfaces',
        text: 'Web portals and mobile apps: what people use every day, updated in real time.',
        tools: TOOLS[5],
      },
      {
        title: 'AI and automation',
        text: 'Business chatbots, document search and agents connected to real processes, also with models running locally.',
        tools: TOOLS[6],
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
      items: [
        {
          name: 'Exploring Nanos Unikernel Behaviour with Multithreading',
          type: 'Bachelor’s thesis',
          tech: 'C/C++, Go',
          text: 'A unikernel packs a single application together with the operating system parts it needs. Nanos runs just one process, but that process can have many threads: the thesis analyses how it performs and behaves.',
        },
        {
          name: 'Steam Discount Adviser',
          type: 'Desktop app, university project in a team of two',
          tech: 'Flutter, Dart, SQLite, Steam API',
          text: 'App for Windows, macOS and Linux that stays in the background. Every day at 7 pm, when Steam updates its sales, it checks the games you picked and tells you if the price has dropped to the limit you set.',
        },
      ],
    },
    contact: {
      title: 'Contact',
      tag: 'I reply within a few days.',
      area: ['Area', 'Monza, Milan, Como, Bergamo (Italy) and remote'],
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
    title: 'Matias Negro, ingeniero de software: ERP, datos industriales y web',
    description:
      'Ingeniero de software cerca de Milán y en remoto. Integraciones con eSolver y Odoo, adquisición de datos desde PLC, aplicaciones web y móviles, IA.',
    skip: 'Ir al contenido',
    settings: 'Idioma y tema',
    theme: { light: 'Cambiar al tema oscuro', dark: 'Cambiar al tema claro' },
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
        text: 'Las lecturas se convierten en dashboards, tendencias y anomalías: lo necesario para entender qué ocurre en planta.',
        tools: TOOLS[1],
      },
      {
        title: 'ERP y sistemas de información',
        text: 'Integraciones, módulos y consultas en ERP como eSolver y Odoo, y software de gestión a medida: pedidos, producción y almacén con los mismos datos en la oficina y en la planta.',
        tools: TOOLS[2],
      },
      {
        title: 'Servicios',
        text: 'La lógica de negocio, en contenedores. Si una instancia cae, las demás sostienen el tráfico hasta que vuelve.',
        tools: TOOLS[3],
      },
      {
        title: 'Infraestructura',
        text: 'Servidores Linux y Windows, redes, contenedores y cloud, con despliegues automáticos y scripts para las tareas repetitivas.',
        tools: TOOLS[4],
      },
      {
        title: 'Interfaces',
        text: 'Portales web y apps móviles: lo que las personas usan cada día, actualizado en tiempo real.',
        tools: TOOLS[5],
      },
      {
        title: 'IA y automatización',
        text: 'Chatbots de empresa, búsqueda en documentos y agentes conectados a los procesos, también con modelos en local.',
        tools: TOOLS[6],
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
      items: [
        {
          name: 'Exploring Nanos Unikernel Behaviour with Multithreading',
          type: 'Tesis de grado',
          tech: 'C/C++, Go',
          text: 'Un unikernel reúne una sola aplicación y las partes del sistema operativo que necesita. Nanos ejecuta un único proceso, que sin embargo puede tener muchos threads: la tesis analiza su rendimiento y su comportamiento.',
        },
        {
          name: 'Steam Discount Adviser',
          type: 'App de escritorio, proyecto universitario en pareja',
          tech: 'Flutter, Dart, SQLite, API de Steam',
          text: 'App para Windows, macOS y Linux que permanece en segundo plano. Cada día a las 19, cuando Steam actualiza las ofertas, revisa los juegos elegidos y avisa si el precio ha bajado al límite fijado.',
        },
      ],
    },
    contact: {
      title: 'Contacto',
      tag: 'Respondo en pocos días.',
      area: ['Zona', 'Monza, Milán, Como, Bérgamo (Italia) y en remoto'],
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
