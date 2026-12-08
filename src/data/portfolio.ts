export const portfolio = {
  name: "Vinicius Rockenbach dos Santos",
  initials: "VR",
  role: "Programador",
  email: "vinirockenbachs@gmail.com",
  phone: "+55 47 98858-1614",
  phoneHref: "tel:+5547988581614",
  whatsapp: "https://wa.me/5547988581614",
  linkedin: "https://www.linkedin.com/in/vinicius-rockenbach-dos-santos-953baa354/",
  github: "https://github.com/ViniciusRockenbachDS",
  intro:
    "Desenvolvedor em formação, motivado a ser um futuro engenheiro de dados",
  about:
    "Estudante de Engenharia de Software (UNIVILLE, 4º semestre) e técnico em Programador de Sistemas de Informação pelo SENAI. Um ano como jovem aprendiz na Whirlpool, com evolução da área de manutenção para o desenvolvimento de sistemas internos. Projetos publicados em React, Python, Java, SQL e Power BI. Busco oportunidades de desenvolvedor de software ou dados, em Joinville ou remoto, com disponibilidade diversa.",
  
  skillGroups: [
    {
      title: "Desenvolvimento",
      items: ["JavaScript", "TypeScript", "React", "Python", "Java", "Desenvolvimento Web"],
    },
    {
      title: "Dados & Cloud",
      items: ["SQL", "PostgreSQL", "MySQL", "PySpark", "Power BI", "Databricks", "AWS", "AirFlow"],
    },
    {
      title: "Ferramentas & Suporte",
      items: ["Git", "Docker", "Pacote Office", "Suporte técnico", "Aprendizado contínuo", "Figma","N8N" ],
    },
  ],
  languages: [
    { name: "Inglês", level: "Avançado", value: 70 },
    { name: "Espanhol", level: "Básico", value: 20 },
  ],
  experience: [
    {
      period: "JAN — DEZ 2025",
      company: "Whirlpool Corporation",
      role: "Desenvolvedor / Manutenção",
      description:
        "Atuação como jovem aprendiz em parceria com o SESI SENAI. Início no apoio a ferramenteiros e mecânicos na manutenção, seguido pela transição para desenvolvimento de sites, funções e softwares.",
    },
  ],
  education: [
    {
      period: "FEV 2025 — ATUAL",
      institution: "UNIASSELVI",
      course: "Bacharelado em Engenharia de Software",
      description: "Formação em andamento, ampliando competências técnicas e profissionais em desenvolvimento de software.",
    },
    {
      period: "JAN — DEZ 2025",
      institution: "SESI SENAI",
      course: "Programador de Sistemas da Informação",
      description: "Aprendizagem industrial com práticas em JavaScript, C, Python, front-end e bancos de dados.",
    },
    {
      period: "2022 — 2024",
      institution: "Escola Católica Machado de Assis",
      course: "Ensino médio completo",
      description: "Formação com itinerário extracurricular semanal no contraturno.",
    },
  ],
   projects: [
    {
      number: "01",
      title: "Gestão de peças",
      context: "Máquinas Whirlpool",
      description:
        "Projeto voltado à organização, ao acompanhamento e armazenamento de peças/itens utilizadas em máquinas, criando um estoque digital de peças a uma soluções mais rapidas.",
      tags: ["Python", "HTML", "CSS","React", "SupaBase"],
    },
    {
      number: "02",
      title: "Automação de planilhas",
      context: "Whirlpool Corporation",
      description:
        "Automação aplicada a planilhas do ambiente industrial, reduzindo tarefas repetitivas e apoiando um fluxo de informação mais consistente, diminuindo o tempo de tarefas.",
      tags: ["Python", "Pandas", "Excel", "PowerQuery"],
    },
    {
      number: "03",
      title: "Analizador de HTML",
      context: "Teste para a empresa de CyberSegurança Axur",
      description:
        "Desenvoli um pequeno compilador em Java que analiza o HTML da página selecionada e fala a profundidade e carecterização dos textos.",
      tags: ["Java"],
    },
    {
      number: "04",
      title: "MyMetas",
      context: "Sistema de organização de metas pessoais",
      description:
        "O sistema ajuda o usuário a registrar metas com prazo, visualizar o progresso e manter a motivação com um sistema de recompensas inspirado em jogos.",
      tags: ["Java", "PostgreSQL", "HTML", "CSS", "Docker","SpringBoot","React","Vite"],
    },
    {
      number: "05",
      title: "MyHair",
      context: "Sistema de criação de sites e paineis de gerenciamento para salões de beleza e barbearias",
      description:
        "Projeto para criação de sites e paineis administrativos para salões de beleza e barbearias, focado para administrar o estabelecimento e em agendamento rápido com automatização.",
      tags: ["Java", "JavaScript", "HTML", "CSS", "Docker","PLpgSQL","Spring Boot","Maven","React","Vite"],
    },
    {
      number: "06",
      title: "MySaS",
      context: "ERP Empresarial",
      description:
        "sistema com base no CIGAM, um sistema de gestão financeira para pequenas empresas, um ERP. No My SaS, a pessoa arrasta os arquivos para a tela, e o sistema reconhece as colunas, categoriza cada lançamento e aprende com as correções. No fim, aparecem a DRE do mês, o fluxo de caixa dos próximos 90 dias, as contas a vencer e a conferência dos repasses do cartão..",
      tags: ["Tauri", "Rust", "React", "TypeScript", "Docker","Python","DuckDB","PostgreSQL","Vite"],
    },
    {
      number: "07",
      title: "Docas",
      context: "Rede de galpões logísticos",
      description:
        "Aplicação web que centraliza os indicadores de uma rede de galpões logísticos em um painel com controle de acesso por papel (RBAC) e um relatório do Power BI embutido. Gestores de operação veem o painel completo; operadores veem só as rotinas do turno. A regra vale no front e, principalmente, na API: o embed token do Power BI só é gerado depois de o backend validar o JWT e o papel do usuário.",
      tags: ["PowerBi", "Node.js", "React", "Supabase", "Render","Python","PostgreSQL", "TypeScript", "JavaScript"],
    },
    {
      number: "08",
      title: "CRM-Rockenbach",
      context: "CRM preparado com Inteligência Artificial",
      description:
        "Sistema completo de gestão comercial: clientes, funil de vendas e controle de recebimentos, com um dashboard que mostra em tempo real receita, ticket médio, taxa de conversão e inadimplência.",
      tags: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "React","TypeScript","PostgreSQL", "TypeScript", "Docker"],
    }
  ],  
   certificatesDetailed: [
    {
      title: "ACIJ — Associação Empresarial de Joinville",
      description: "Participei de um programa de geração empreendedora em 2023 que promoveu minha educação e qualidade no empreendedorismo"
    },
    {
      title: "SESI SENAI — Programador de Sistemas da Informação",
      description: "Junto ao período que trabalhei na whirlpool tive a oportunidade de realizar uma aprendizagem no curso de programador de sistemas da informação. Dentro dessa aprendizagem aumentei meu desempenho em diversas etapas, vivências em uma empresa, qualidade e produtividade e diversas linguagens de programação como; Java Script, C, Python,  Front end e Banco de dados sendo eles PHPMyAdmin e Mysql."
    },
    {
      title: "Udemy — Java Completo",
      description: "Neste curso completo de Java avançado, dominei a lógica de programação, sintaxe da linguagem e os pilares da Programação Orientada a Objetos, como herança e polimorfismo. Aprendi a manipular estruturas de dados, arquivos, exceções e programação funcional com a Stream API. Também adquiri experiência prática com bancos de dados relacionais e NoSQL usando JDBC, JPA/Hibernate, Spring Boot e MongoDB."
    },
    {
      title: "Udemy — MySQL Do Básico ao Avançado",
      description: "Neste curso prático de MySQL do básico ao avançado, dominei a sintaxe SQL e a estruturação de bancos de dados relacionais com foco em regras e restrições de integridade. Aprendi a construir consultas complexas utilizando múltiplos JOINs, operadores lógicos, manipulação de strings e funções agregadas com GROUP BY para análise de dados e relatórios de desempenho. Além disso, adquiri experiência na integração do MySQL com Python para automação de fluxos e na aplicação de banco de dados em sistemas completos."
    },
    {
      title: "Udemy — Python Do zero a inteligência artificial",
      description: "Neste bootcamp prático de Python do básico ao avançado, dominei os fundamentos da linguagem e a programação orientada a objetos, avançando para manipulação, análise e visualização de dados com NumPy, Pandas e Matplotlib. Aprofundei-me em aplicações práticas de Inteligência Artificial — incluindo Machine Learning com Scikit-learn, redes neurais com TensorFlow e Keras, Processamento de Linguagem Natural (NLP), Visão Computacional com OpenCV e CNNs, além de IA Generativa com Transformers. Além disso, desenvolvi projetos aplicados — como chatbots, assistentes virtuais, sistemas preditivos e automações inteligentes — com foco em modularização de código e publicação de aplicações com Streamlit."
    }
  ]
};

export const portfolioEn = {
  ...portfolio,
  role: "Developer",
  intro: "Developer in training, motivated to become a data engineer",
  about:
    "Software Engineering student (UNIVILLE, 4th semester) and certified Information Systems Programmer (SENAI). Completed a one-year apprenticeship at Whirlpool, transitioning from the maintenance department to internal systems development. Projects completed using React, Python, Java, SQL, and Power BI. Seeking opportunities as a software or data developer—based in Joinville or remote—with flexible availability.",

  skillGroups: [
    {
      title: "Development",
      items: ["JavaScript", "TypeScript", "React", "Python", "Java", "Web Development"],
    },
    {
      title: "Data & Cloud",
      items: ["SQL", "PostgreSQL", "MySQL", "PySpark", "Power BI", "Databricks", "AWS", "AirFlow"],
    },
    {
      title: "Tools & Support",
      items: ["Git", "Docker", "Microsoft Office", "Technical Support", "continuous learning", "Figma", "N8N", "Render", "Supabase"],
    },
  ],
  languages: [
    { name: "English", level: "Advanced", value: 70 },
    { name: "Spanish", level: "Basic", value: 20 },
  ],
  experience: [
    {
      period: "JAN — DEC 2025",
      company: "Whirlpool Corporation",
      role: "Developer / Maintenance",
      description:
        "Worked as a young apprentice in partnership with SESI SENAI. Started by supporting toolmakers and mechanics in maintenance, then transitioned into developing websites, functions, and software.",
    },
  ],
  education: [
    {
      period: "FEB 2025 — PRESENT",
      institution: "UNIASSELVI",
      course: "Bachelor’s Degree in Software Engineering",
      description: "Ongoing degree focused on expanding technical and professional software development skills.",
    },
    {
      period: "JAN — DEC 2025",
      institution: "SESI SENAI",
      course: "Information Systems Programmer",
      description: "Industrial apprenticeship with practical work in JavaScript, C, Python, front-end, and databases.",
    },
    {
      period: "2022 — 2024",
      institution: "Escola Católica Machado de Assis",
      course: "High School Diploma",
      description: "High school education with weekly extracurricular studies.",
    },
  ],
  projects: [
    {
      number: "01",
      title: "Parts management",
      context: "Whirlpool machinery",
      description:
        "A project focused on the organization, tracking, and storage of machine parts and components, creating a digital inventory to enable faster solutions.",
      tags: ["Python", "HTML", "CSS", "React", "Supabase"],
    },
    {
      number: "02",
      title: "Spreadsheet automation",
      context: "Whirlpool Corporation",
      description:
        "Automation applied to spreadsheets in an industrial environment, reducing repetitive tasks and supporting a more consistent information flow, reducing task time.",
      tags: ["Python", "Pandas", "Excel", "PowerQuery"],
    },
    {
      number: "03",
      title: "HTML Analyzer",
      context: "Test for the cybersecurity company Axur",
      description:
        "I developed a small Java compiler that analyzes the HTML of a selected page and reports on text depth and quality.",
      tags: ["Java"],
    },
    {
      number: "04",
      title: "MyMetas",
      context: "Personal goal organization system",
      description:
        "The system helps the user register goals with deadlines, view progress, and maintain motivation with a reward system inspired by games.",
      tags: ["Java", "PostgreSQL", "HTML", "CSS", "Docker","SpringBoot","React","Vite"],
    },
    {
      number: "05",
      title: "MyHair",
      context: "Website creation and management dashboard system for beauty salons and barbershops",
      description:
        "Project for creating websites and administrative dashboards for beauty salons and barbershops, focused on establishment management and fast, automated appointment scheduling.",
      tags: ["Java", "JavaScript", "HTML", "CSS", "Docker","PLpgSQL","Spring Boot","Maven","React","Vite"],
    },
    {
      number: "06",
      title: "MySaS",
      context: "Enterprise ERP",
      description:
        "A system based on CIGAM,an ERP and financial management solution for small businesses, is used here. In My SaS, the user simply drags and drops files onto the screen; the system then identifies the columns, categorizes each entry, and learns from any corrections made. The final output includes the monthly income statement (DRE), a 90-day cash flow forecast, a list of upcoming accounts payable, and a reconciliation of credit card payouts.",
      tags: ["Tauri", "Rust", "React", "TypeScript", "Docker","Python","DuckDB","PostgreSQL","Vite"],
    },
    {
      number: "07",
      title: "Docks",
      context: "Network of logistics warehouses",
      description:
        "A web application that centralizes performance indicators for a network of logistics warehouses into a dashboard featuring Role-Based Access Control (RBAC) and an embedded Power BI report. Operations managers have access to the full dashboard, while operators see only their specific shift routines. This logic is enforced on the front end and, most importantly, within the API: the Power BI embedded token is generated only after the backend has validated the JWT and the user's assigned role.",
      tags: ["PowerBi", "Node.js", "React", "Supabase", "Render","Python","PostgreSQL", "TypeScript", "JavaScript"],
    },
    {
      number: "08",
      title: "CRM-Rockenbach",
      context: "CRM equipped with Artificial Intelligence.",
      description:
        "Complete commercial management system: clients, sales funnel, and collection tracking, featuring a dashboard that displays real-time revenue, average ticket size, conversion rates, and delinquency rates.",
      tags: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "React","TypeScript","PostgreSQL", "TypeScript", "Docker"],
    }
  ],
  certificatesDetailed: [
    {
      title: "ACIJ — Joinville Business Association",
      description: "I participated in an entrepreneurial development program in 2023 that enhanced my education and the quality of my entrepreneurship."
    },
    {
      title: "SESI SENAI — Information Systems Programmer",
      description: "During my time at Whirlpool, I had the opportunity to complete an apprenticeship program focused on information systems programming. Through this experience, I improved my performance across various areas—including corporate operations, quality, and productivity—and gained proficiency in several programming languages ​​and technologies, such as JavaScript, C, Python, front-end development, and databases (specifically phpMyAdmin and MySQL)."
    },
    {
      title: "Udemy — Complete Java Course",
      description: "Your description about the Udemy course in English here..."
    },
    {
      title: "Udemy — MySQL: From Basic to Advanced",
      description: "In this practical MySQL course—covering everything from the basics to advanced topics—I mastered SQL syntax and the structuring of relational databases, with a focus on integrity rules and constraints. I learned to build complex queries using multiple JOINs, logical operators, string manipulation, and aggregate functions combined with GROUP BY for data analysis and performance reporting. Furthermore, I gained experience in integrating MySQL with Python for workflow automation and in implementing databases within full-scale systems."
    },
    {
      title: "Udemy — Python: From Zero to Artificial Intelligence",
      description: "In this hands-on Python bootcamp—covering everything from the basics to advanced topics—I mastered the fundamentals of the language and object-oriented programming, progressing to data manipulation, analysis, and visualization using NumPy, Pandas, and Matplotlib. I delved into practical applications of Artificial Intelligence, including Machine Learning with Scikit-learn, neural networks with TensorFlow and Keras, Natural Language Processing (NLP), Computer Vision with OpenCV and CNNs, and Generative AI using Transformers. Furthermore, I developed applied projects—such as chatbots, virtual assistants, predictive systems, and intelligent automations—with a focus on code modularization and the deployment of applications using Streamlit."
    }
  ]
} as const;


/* ------------------------------------------------------------------
   PRÉVIAS E LINKS DOS PROJETOS
   Vale para PT e EN ao mesmo tempo. A chave é o "number" do projeto.

   media:
     type: "image" ou "video"
     src:  arquivo dentro de /public (ex.: "projetos/mymetas.mp4")
           ou uma URL completa (https://...)
     poster (opcional, só vídeo): imagem mostrada antes do vídeo tocar

   links (todos opcionais, só aparece o botão que você preencher):
     demo:     link para o usuário testar o projeto
     github:   repositório
     linkedin: post do LinkedIn sobre o projeto
------------------------------------------------------------------- */
export type ProjectMedia = {
  type: "image" | "video";
  src: string;
  poster?: string;
};

export type ProjectLinks = {
  demo?: string;
  github?: string;
  linkedin?: string;
};

export type ProjectExtra = {
  media?: ProjectMedia;
  links?: ProjectLinks;
};

export const projectExtras: Record<string, ProjectExtra> = {
    "01": {},
  "02": {},
  "03": {
    links: { github: "https://github.com/ViniciusRockenbachDS/HTML-Analyzer" },
  },
  "04": {
    media: { type: "image", src: "projetos/MyMetasPortfolio.jpeg" },
    links: {
      demo: "https://mymetas.onrender.com",
      linkedin: "https://lnkd.in/p/dX_QYces",
    },
  },
  "05": {
    media: { type: "video", src: "projetos/MyHair.mp4" },
    links: {
      demo: "https://myhair-demo.onrender.com",
    },
  },
  "06": {media: { type: "image", src: "projetos/FTMySaS.jpg" },
    links: {
      linkedin: "https://lnkd.in/p/dbGWadB4",
    },
  },
  "07": {media: { type: "image", src: "projetos/DocasPort.jpg" },
    links: {
      demo: "https://doca-web-pfgv.onrender.com",
    },
  },
  "08": {media: { type: "image", src: "projetos/CRM-projeto.png" },
    links: {
      github: "https://github.com/ViniciusRockenbachDS/CRMrockenebach",
      linkedin: "https://lnkd.in/p/dhxqnGaM",
    },
  },
};