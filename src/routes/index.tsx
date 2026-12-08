import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Play,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ChangeEvent } from "react";

import architectureImage from "../assets/developer-architecture.jpg";
import { CursorTrail } from "../components/CursorTrail";
import { portfolio, portfolioEn, projectExtras, type ProjectMedia } from "../data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vinícius Rockenbach — Programador" },
      {
        name: "description",
        content:
          "Portfólio de Vinícius Rockenbach dos Santos, programador e estudante de Engenharia de Software em Campo Alegre, SC.",
      },
      { property: "og:title", content: "Vinícius Rockenbach — Programador" },
      {
        property: "og:description",
        content: "Projetos, experiência, formação e habilidades em desenvolvimento de software.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

const copy = {
  pt: {
    nav: [["Início", "inicio"], ["Sobre", "sobre"], ["Habilidades", "habilidades"], ["Experiência", "experiencia"], ["Projetos", "projetos"], ["Contato", "contato"]] as const,
    talk: "Vamos conversar",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    availability: "Estou sempre em busca de conhecimento e oportunidades na área de desenvolvimento/TI!",
    sideLabel: "PROGRAMADOR · SC, BRASIL",
    projectsLink: "Ver projetos",
    sections: {
      about: ["Sobre mim", "Tecnologia com propósito e visão prática."],
      skills: ["Habilidades", "Ferramentas que tenho experiência para transformar ideias em soluções."],
      journey: ["Trajetória", "Minhas experiências."],
      projects: ["Projetos", "Soluções/Projetos que ja criei."],
    },
    quote: "“Aprender, construir e evoluir — um projeto de cada vez.”",
    languages: "Idiomas",
    experience: "Experiência",
    education: "Formação",
    certificates: "Certificados & reconhecimento",
    contact: "Contato",
    contactTitle: ["Vamos trabalhar ", "juntos?"],
    contactText: "Estou aberto a oportunidades, atualizações e boas conversas sobre tecnologia.",
    email: "E-mail",
    whatsapp: "WhatsApp",
    fields: { name: "Seu nome", namePlaceholder: "Como posso te chamar?", email: "Seu e-mail", message: "Sua mensagem", messagePlaceholder: "Conte um pouco sobre sua ideia ou oportunidade...", send: "Enviar mensagem" },
    top: "Voltar ao topo",
    photoAlt: "foto de Vinícius Rockenbach",
    theme: "Alternar tema claro ou escuro",
    language: "Switch website language to English",
    projectLinks: { demo: "Testar projeto", github: "Código", linkedin: "Post no LinkedIn", preview: "Ampliar prévia de", noPreview: "Prévia em breve", close: "Fechar prévia" },
  },
  en: {
    nav: [["Home", "inicio"], ["About", "sobre"], ["Skills", "habilidades"], ["Experience", "experiencia"], ["Projects", "projetos"], ["Contact", "contato"]] as const,
    talk: "Let's talk",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    availability: "I am always seeking knowledge and opportunities in development and IT!",
    sideLabel: "DEVELOPER · SC, BRAZIL",
    projectsLink: "View projects",
    sections: {
      about: ["About me", "Technology with purpose and practical insight."],
      skills: ["Skills", "Tools I have experience to transform ideas into solutions."],
      journey: ["Journey", "My experience ."],
      projects: ["Projects", "Solutions/projects I have created."],
    },
    quote: "“Learn, build, and evolve — one project at a time.”",
    languages: "Languages",
    experience: "Experience",
    education: "Education",
    certificates: "Certificates & recognition",
    contact: "Contact",
    contactTitle: ["Let's work ", "together?"],
    contactText: "I am open to opportunities, collaborations, and great conversations about technology.",
    email: "Email",
    whatsapp: "WhatsApp",
    fields: { name: "Your name", namePlaceholder: "What should I call you?", email: "Your email", message: "Your message", messagePlaceholder: "Tell me about your idea or opportunity...", send: "Send message" },
    top: "Back to top",
    photoAlt: "Vinícius Rockenbach on a trail overlooking the mountains",
    theme: "Switch light or dark theme",
    language: "Mudar o idioma do site para português",
    projectLinks: { demo: "Try it live", github: "Code", linkedin: "LinkedIn post", preview: "Enlarge preview of", noPreview: "Preview coming soon", close: "Close preview" },
  },
} as const;

function SectionHeading({ number, eyebrow, title }: { number: string; eyebrow: string; title: string }) {
  return (
    <div className="section-heading reveal">
      <div className="section-kicker"><span>{number}</span>{eyebrow}</div>
      <h2>{title}</h2>
    </div>
  );
}

function PortfolioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [locale, setLocale] = useState<"pt" | "en">("pt");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [openMedia, setOpenMedia] = useState<(ProjectMedia & { title: string }) | null>(null);
  
  // Estado para os dados digitados no formulário
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const text = copy[locale];
  const content = locale === "pt" ? portfolio : portfolioEn;

  useEffect(() => {
    const savedLocale = window.localStorage.getItem("portfolio-locale");
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedLocale === "pt" || savedLocale === "en") setLocale(savedLocale);
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
    setPreferencesLoaded(true);
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
    document.documentElement.dataset["theme"] = theme;
    window.localStorage.setItem("portfolio-locale", locale);
    window.localStorage.setItem("portfolio-theme", theme);
  }, [locale, preferencesLoaded, theme]);

  // Fecha a prévia ampliada com a tecla Esc
  useEffect(() => {
    if (!openMedia) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenMedia(null); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openMedia]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const sendEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { name, email, message } = formData;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Contato pelo portfólio — ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`,
    );
    
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      <div className="star-field" aria-hidden="true" />
      <CursorTrail />
      <header className="site-header">
        <a href="#inicio" className="brand" aria-label="Ir ao início">
          <span>VR</span><strong>Vinícius<br />Rockenbach</strong>
        </a>
        <div className="header-preferences">
          <button className="language-toggle" type="button" onClick={() => setLocale(locale === "pt" ? "en" : "pt")} aria-label={text.language} title={text.language}>
            <span className={locale === "pt" ? "active" : ""}>PT</span><i>/</i><span className={locale === "en" ? "active" : ""}>ENG</span>
          </button>
          <button className="theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={text.theme} title={text.theme} aria-pressed={theme === "light"}>
            <Moon size={17} />
          </button>
        </div>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {text.nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="header-contact" href={`mailto:${portfolio.email}`}>{text.talk} <ArrowUpRight size={16} /></a>
        <button className="menu-button" aria-label={menuOpen ? text.menuClose : text.menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navegação móvel">
            {text.nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
        )}
      </header>

      <section id="inicio" className="hero">
        <img className="hero-image" src={architectureImage} alt="Arquitetura abstrata de sistemas conectados" width={1400} height={1000} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="availability"><span /> {text.availability}</p>
          <h1>Vinícius<br /><em>Rockenbach.</em></h1>
          <div className="hero-bottom">
            <p>{content.intro}</p>
            <a className="circle-link" href="#projetos" aria-label={text.projectsLink}><ArrowDownRight /></a>
          </div>
        </div>
        <div className="hero-side-label">{text.sideLabel}</div>
      </section>

      <section id="sobre" className="section about-section">
        <SectionHeading number="01" eyebrow={text.sections.about[0]} title={text.sections.about[1]} />
        <div className="about-grid">
          <div className="portrait-card reveal">
            <img 
              className="portrait-image" 
              src={`${import.meta.env.BASE_URL}foto-minha.jpg`} 
              alt="foto de Vinícius Rockenbach" 
              width={360} 
              height={360} 
            />
            <div className="portrait-shade" />
          </div>
          <div className="about-copy reveal">
            <p>{content.about}</p>
            <blockquote>{text.quote}</blockquote>
          </div>
        </div>
      </section>

      <section id="habilidades" className="section skills-section">
        <SectionHeading number="02" eyebrow={text.sections.skills[0]} title={text.sections.skills[1]} />
        <div className="skills-grid">
          {content.skillGroups.map((group, index) => (
            <article className="skill-group reveal" key={group.title}>
              <div className="skill-icon">{index === 0 ? <Code2 /> : index === 1 ? <Sparkles /> : <BriefcaseBusiness />}</div>
              <h3>{group.title}</h3>
              <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
        <div className="languages reveal">
          <h3>{text.languages}</h3>
          {content.languages.map((language) => (
            <div className="language" key={language.name}>
              <div><strong>{language.name}</strong><span>{language.level}</span></div>
              <div className="progress"><i style={{ width: `${language.value}%` }} /></div>
            </div>
          ))}
        </div>
      </section>

      <section id="experiencia" className="section experience-section">
        <SectionHeading number="03" eyebrow={text.sections.journey[0]} title={text.sections.journey[1]} />
        <div className="timeline">
          <div className="timeline-column reveal">
            <h3><BriefcaseBusiness /> {text.experience}</h3>
            {content.experience.map((item) => <TimelineItem key={item.company} {...item} title={item.company} subtitle={item.role} />)}
          </div>
          <div className="timeline-column reveal">
            <h3><GraduationCap /> {text.education}</h3>
            {content.education.map((item) => <TimelineItem key={item.institution + item.course} {...item} title={item.institution} subtitle={item.course} />)}
          </div>
        </div>
        <div className="certificates reveal">
          <Award size={24} aria-hidden="true" />
          <div>
            <span>{(text as any).language === "Switch website language to English" ? "Certificados & reconhecimento" : "Certificates & Recognition"}</span>
            
            {/* Bloco 1 */}
            <div style={{ marginTop: '12px' }}>
              <strong>
                {(text as any).language === "Switch website language to English"
                  ? "ACIJ — Associação Empresarial de Joinville"
                  : "ACIJ — Joinville Business Association"}
              </strong>
              <p style={{ margin: '4px 0 0 0', opacity: 0.8, fontSize: '0.95rem' }}>
                {(text as any).language === "Switch website language to English"
                  ? "Participei de um programa de geração empreendedora em 2023 que promoveu minha educação e qualidade no empreendedorismo."
                  : "I participated in an entrepreneurial development program in 2023 that enhanced my education and the quality of my entrepreneurship."}
              </p>
            </div>

            {/* Bloco 2 */}
            <div style={{ marginTop: '16px' }}>
              <strong>
                {(text as any).language === "Switch website language to English"
                  ? "SESI SENAI — Programador de Sistemas da Informação"
                  : "SESI SENAI — Information Systems Programmer"}
              </strong>
              <p style={{ margin: '4px 0 0 0', opacity: 0.8, fontSize: '0.95rem' }}>
                {(text as any).language === "Switch website language to English"
                  ? "Junto ao período que trabalhei na whirlpool tive a oportunidade de realizar uma aprendizagem no curso de programador de sistemas da informação. Dentro dessa aprendizagem aumentei meu desempenho em diversas etapas, vivências em uma empresa, qualidade e produtividade e diversas linguagens de programação como; Java Script, C, Python, Front end e Banco de dados sendo eles PHPMyAdmin e Mysql."
                  : "During my time at Whirlpool, I had the opportunity to complete an apprenticeship program as an Information Systems Programmer. Through this experience, I improved my performance across various areas—including corporate operations, quality, and productivity—and gained proficiency in several programming languages and technologies, such as JavaScript, C, Python, front-end development, and databases (specifically phpMyAdmin and MySQL)."}
              </p>
            </div>

            {/* Bloco 3 */}
            <div style={{ marginTop: '16px' }}>
              <strong>
                {(text as any).language === "Switch website language to English"
                  ? "Udemy — Java Completo"
                  : "Udemy — Complete Java Course"}
              </strong>
              <p style={{ margin: '4px 0 0 0', opacity: 0.8, fontSize: '0.95rem' }}>
                {(text as any).language === "Switch website language to English"
                  ? "Neste curso completo de Java avançado, dominei a lógica de programação, sintaxe da linguagem e os pilares da Programação Orientada a Objetos, como herança e polimorfismo. Aprendi a manipular estruturas de dados, arquivos, exceções e programação funcional com a Stream API. Também adquiri experiência prática com bancos de dados relacionais e NoSQL usando JDBC, JPA/Hibernate, Spring Boot e MongoDB."
                  : "In this comprehensive advanced Java course, I mastered programming logic, language syntax, and the pillars of Object-Oriented Programming, such as inheritance and polymorphism. I learned to handle data structures, files, exceptions, and functional programming using the Stream API. I also gained practical experience with relational and NoSQL databases using JDBC, JPA/Hibernate, Spring Boot, and MongoDB."}
              </p>
            </div>

            {/* Bloco 4 */}
            <div style={{ marginTop: '16px' }}>
              <strong>
                {(text as any).language === "Switch website language to English"
                  ? "Udemy — SQL Completo Do Básico ao Avançado"
                  : "Udemy — Complete SQL Course"}
              </strong>
              <p style={{ margin: '4px 0 0 0', opacity: 0.8, fontSize: '0.95rem' }}>
                {(text as any).language === "Switch website language to English"
                  ? "Neste curso prático de MySQL do básico ao avançado, dominei a sintaxe SQL e a estruturação de bancos de dados relacionais com foco em regras e restrições de integridade. Aprendi a construir consultas complexas utilizando múltiplos JOINs, operadores lógicos, manipulação de strings e funções agregadas com GROUP BY para análise de dados e relatórios de desempenho. Além disso, adquiri experiência na integração do MySQL com Python para automação de fluxos e na aplicação de banco de dados em sistemas completos."
                  : "In this practical MySQL course—covering everything from the basics to advanced topics—I mastered SQL syntax and the structuring of relational databases, with a focus on integrity rules and constraints. I learned to build complex queries using multiple JOINs, logical operators, string manipulation, and aggregate functions combined with GROUP BY for data analysis and performance reporting. Furthermore, I gained experience in integrating MySQL with Python for workflow automation and in implementing databases within full-scale systems."}
              </p>
            </div>
            {/* Bloco 5 */}
            <div style={{ marginTop: '16px' }}>
              <strong>
                {(text as any).language === "Switch website language to English"
                  ? "Udemy — Python Do zero a inteligência artificialdo"
                  : "Udemy — Python: From Zero to Artificial Intelligence"}
              </strong>
              <p style={{ margin: '4px 0 0 0', opacity: 0.8, fontSize: '0.95rem' }}>
                {(text as any).language === "Switch website language to English"
                  ? "Neste bootcamp prático de Python do básico ao avançado, dominei os fundamentos da linguagem e a programação orientada a objetos, avançando para manipulação, análise e visualização de dados com NumPy, Pandas e Matplotlib. Aprofundei-me em aplicações práticas de Inteligência Artificial — incluindo Machine Learning com Scikit-learn, redes neurais com TensorFlow e Keras, Processamento de Linguagem Natural (NLP), Visão Computacional com OpenCV e CNNs, além de IA Generativa com Transformers. Além disso, desenvolvi projetos aplicados — como chatbots, assistentes virtuais, sistemas preditivos e automações inteligentes — com foco em modularização de código e publicação de aplicações com Streamlit.."
                  : "In this hands-on Python bootcamp—covering everything from the basics to advanced topics—I mastered the fundamentals of the language and object-oriented programming, progressing to data manipulation, analysis, and visualization using NumPy, Pandas, and Matplotlib. I delved into practical applications of Artificial Intelligence, including Machine Learning with Scikit-learn, neural networks with TensorFlow and Keras, Natural Language Processing (NLP), Computer Vision with OpenCV and CNNs, and Generative AI using Transformers. Furthermore, I developed applied projects—such as chatbots, virtual assistants, predictive systems, and intelligent automations—with a focus on code modularization and the deployment of applications using Streamlit."}
              </p>
            </div>
          </div>
        </div>

        
      </section>

      <section id="projetos" className="section projects-section">
        <SectionHeading number="04" eyebrow={text.sections.projects[0]} title={text.sections.projects[1]} />
        <div className="projects-list">
          {content.projects.map((project) => {
            const extra = projectExtras[project.number] ?? {};
            const links = extra.links ?? {};
            const mainLink = links.demo ?? links.linkedin ?? links.github;
            return (
                <article className={`project-row reveal${extra.media ? "" : " project-row--no-media"}`} key={project.number}>
                <span className="project-number">{project.number}</span>
                <ProjectPreview
                  media={extra.media}
                  title={project.title}
                  emptyLabel={text.projectLinks.noPreview}
                  openLabel={`${text.projectLinks.preview} ${project.title}`}
                  onOpen={(media) => setOpenMedia({ ...media, title: project.title })}
                />
                <div className="project-title"><span>{project.context}</span><h3>{project.title}</h3></div>
                <p>{project.description}</p>
                <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                {(links.demo || links.github || links.linkedin) && (
                  <div className="project-links">
                    {links.demo && (
                      <a className="project-link project-link--main" href={links.demo} target="_blank" rel="noreferrer">
                        <ExternalLink size={16} /> {text.projectLinks.demo}
                      </a>
                    )}
                    {links.github && (
                      <a className="project-link" href={links.github} target="_blank" rel="noreferrer">
                        <Github size={16} /> {text.projectLinks.github}
                      </a>
                    )}
                    {links.linkedin && (
                      <a className="project-link" href={links.linkedin} target="_blank" rel="noreferrer">
                        <Linkedin size={16} /> {text.projectLinks.linkedin}
                      </a>
                    )}
                  </div>
                )}
                {mainLink ? (
                  <a className="project-arrow" href={mainLink} target="_blank" rel="noreferrer" aria-label={project.title}>
                    <ArrowUpRight />
                  </a>
                ) : (
                  <ArrowUpRight className="project-arrow project-arrow--idle" aria-hidden="true" />
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section id="contato" className="section contact-section">
        <div className="contact-intro reveal">
          <div className="section-kicker"><span>05</span>{text.contact}</div>
          <h2>{text.contactTitle[0]}<em>{text.contactTitle[1]}</em></h2>
          <p>{text.contactText}</p>
          <div className="contact-links">
            <a href={`mailto:${portfolio.email}`}><Mail /> <span><small>{text.email}</small>{portfolio.email}</span></a>
            <a href={portfolio.whatsapp} target="_blank" rel="noreferrer"><Phone /> <span><small>{text.whatsapp}</small>{portfolio.phone}</span></a>
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer"><Linkedin /> <span><small>LinkedIn</small>Vinícius Rockenbach</span></a>
            <a href={portfolio.github} target="_blank" rel="noreferrer"><Github /> <span><small>GitHub</small>ViniciusRockenbachDS</span></a>
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={sendEmail}>
          <label>
            {text.fields.name}
            <input 
              required 
              maxLength={100} 
              name="name" 
              value={formData.name}
              onChange={handleInputChange}
              autoComplete="name" 
              placeholder={text.fields.namePlaceholder} 
            />
          </label>
          <label>
            {text.fields.email}
            <input 
              required 
              maxLength={255} 
              type="email" 
              name="email" 
              value={formData.email}
              onChange={handleInputChange}
              autoComplete="email" 
              placeholder="voce@email.com" 
            />
          </label>
          <label>
            {text.fields.message}
            <textarea 
              required 
              maxLength={2000} 
              name="message" 
              value={formData.message}
              onChange={handleInputChange}
              rows={5} 
              placeholder={text.fields.messagePlaceholder} 
            />
          </label>
          <button type="submit">{text.fields.send} <Send size={18} /></button>
        </form>
      </section>

      {openMedia && (
        <div className="media-lightbox" role="dialog" aria-modal="true" aria-label={openMedia.title} onClick={() => setOpenMedia(null)}>
          <button className="media-lightbox__close" type="button" onClick={() => setOpenMedia(null)} aria-label={text.projectLinks.close}>
            <X />
          </button>
          <div className="media-lightbox__frame" onClick={(e) => e.stopPropagation()}>
            {openMedia.type === "video" ? (
              <video src={mediaUrl(openMedia.src)} poster={openMedia.poster ? mediaUrl(openMedia.poster) : undefined} controls autoPlay playsInline />
            ) : (
              <img src={mediaUrl(openMedia.src)} alt={openMedia.title} />
            )}
            <p>{openMedia.title}</p>
          </div>
        </div>
      )}

      <footer>
        <span>© 2026 Vinícius Rockenbach</span>
        <a href="#inicio">{text.top} <ArrowUpRight size={15} /></a>
      </footer>
    </main>
  );
}

function TimelineItem({ period, title, subtitle, description }: { period: string; title: string; subtitle: string; description: string }) {
  return <article className="timeline-item"><span>{period}</span><div><h4>{title}</h4><strong>{subtitle}</strong><p>{description}</p></div></article>;
}

// Arquivos de /public precisam do BASE_URL (/Portfolio-Rockenbach/) no GitHub Pages.
// URLs completas (https://...) são usadas como estão.
function mediaUrl(src: string) {
  if (/^https?:\/\//.test(src)) return src;
  return `${import.meta.env.BASE_URL}${src.replace(/^\//, "")}`;
}

function ProjectPreview({
  media,
  title,
  emptyLabel,
  openLabel,
  onOpen,
}: {
    media?: ProjectMedia | undefined;
  title: string;
  emptyLabel: string;
  openLabel: string;
  onOpen: (media: ProjectMedia) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

    // Sem mídia (ou arquivo não encontrado): não mostra nada
  if (!media || failed) return null;

  const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const play = () => { if (!reduceMotion) videoRef.current?.play().catch(() => {}); };
  const stop = () => {
    const v = videoRef.current;
    if (v) { v.pause(); v.currentTime = 0; }
  };

  return (
    <button
      type="button"
      className="project-preview"
      onClick={() => onOpen(media)}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      aria-label={openLabel}
    >
      {media.type === "video" ? (
        <>
          <video
            ref={videoRef}
            src={mediaUrl(media.src)}
            poster={media.poster ? mediaUrl(media.poster) : undefined}
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setFailed(true)}
          />
          <span className="project-preview__play"><Play size={16} fill="currentColor" /></span>
        </>
      ) : (
        <img src={mediaUrl(media.src)} alt="" loading="lazy" onError={() => setFailed(true)} />
      )}
    </button>
  );
}