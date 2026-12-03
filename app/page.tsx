import AboutSection from "./AboutSection";
import ContactForm from "./ContactForm";
import ProjectsSection from "./ProjectsSection";

export default function Home() {
  const skills = [
    ["Generative AI", "LLMs", "RAG", "Multimodal RAG", "Prompt Engineering", "Tool Calling"],
    ["AI Agents", "LangChain", "LangGraph", "Semantic Kernel", "AI Workflows", "Text-to-SQL"],
    ["Voice AI", "LiveKit", "Twilio", "Deepgram", "ElevenLabs", "Real-Time Translation"],
    ["Backend", "Python", "FastAPI", "Flask", "REST APIs", "Pydantic", "SQLAlchemy"],
    ["Frontend", "React", "Next.js", "JavaScript", "HTML & CSS"],
    ["Data & MLOps", "PostgreSQL", "FAISS", "Qdrant", "Chroma", "Docker", "Git"],
  ];

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home" aria-label="Muhammad Asghar home">
          MA<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </div>
        <a className="nav-contact" href="#contact">Let&apos;s talk</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span /> AI Engineer · Generative AI & Voice AI</div>
          <h1>Building AI systems that <em>work</em> in the real world.</h1>
          <p>
            I build production-oriented Generative AI systems, real-time voice
            agents, LLM automation, RAG applications, and multi-agent workflows.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore projects <b>↗</b></a>
            <a className="button button-secondary" href="#contact">Contact me</a>
          </div>
          <div className="availability"><span /> Open to AI engineering opportunities</div>
        </div>

        <div className="hero-art" aria-label="Abstract AI profile illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="portrait">
            <div className="portrait-glow" />
            <div className="monogram">MA</div>
          </div>
          <div className="floating-card card-agent">
            <span className="status-dot" />
            <div><small>VOICE AI</small><strong>Real-time</strong></div>
          </div>
          <div className="floating-card card-stack">
            <small>CORE STACK</small>
            <strong>AI + PYTHON</strong>
          </div>
          <div className="floating-card card-rag">
            <span className="status-dot" />
            <div><small>KNOWLEDGE</small><strong>RAG Systems</strong></div>
          </div>
          <div className="floating-card card-agents">
            <small>MULTI-AGENT</small>
            <strong>LangGraph</strong>
          </div>
          <span className="spark spark-one">+</span>
          <span className="spark spark-two">+</span>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>VOICE AI <span>✦</span> LANGCHAIN <span>✦</span> LANGGRAPH <span>✦</span> GENERATIVE AI <span>✦</span> RAG <span>✦</span> FASTAPI <span>✦</span> PYTHON <span>✦</span> AI AGENTS</div>
      </div>

      <AboutSection />

      <section className="section experience" id="experience">
        <div className="section-label">02 / EXPERIENCE</div>
        <div className="experience-card">
          <div className="experience-date">SEP 2026 — PRESENT</div>
          <div>
            <p className="company">Zulnova</p>
            <h2>AI Engineer</h2>
            <p>
              Building production Voice AI and automation systems, including an
              inbound 24/7 call agent, live Spanish–English call translation,
              and AI-powered lead generation and outreach campaigns.
            </p>
            <div className="tags">
              <span>LiveKit</span><span>Twilio</span><span>OpenAI</span>
              <span>Deepgram</span><span>ElevenLabs</span><span>React</span><span>Next.js</span>
            </div>
          </div>
        </div>
        <div className="experience-card">
          <div className="experience-date">JUL 2026 — SEP 2026</div>
          <div>
            <p className="company">Universalogix</p>
            <h2>AI Engineering Intern</h2>
            <p>
              Developed multi-agent workflows for task assignment, deadlines,
              status tracking, and team management, with FastAPI services,
              PostgreSQL persistence, SQLAlchemy, and agent memory.
            </p>
            <div className="tags">
              <span>LangGraph</span><span>LangChain</span><span>FastAPI</span>
              <span>PostgreSQL</span><span>SQLAlchemy</span>
            </div>
          </div>
        </div>
        <div className="experience-card">
          <div className="experience-date">OCT 2025 — JUL 2026</div>
          <div>
            <p className="company">Wise Teck</p>
            <h2>Generative AI Engineer</h2>
            <p>
              Built customer follow-up and recommendation systems, a live
              Text-to-SQL support chatbot, an AI interviewer, and web applications
              for attendance and leave management.
            </p>
            <div className="tags">
              <span>LangChain</span><span>OpenAI</span><span>Gemini</span>
              <span>Hugging Face</span><span>FastAPI</span><span>SQL</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills" id="skills">
        <div className="skills-heading">
          <div>
            <div className="section-label">03 / CAPABILITIES</div>
            <h2>Tools behind the <em>work.</em></h2>
          </div>
          <p>From language models and data pipelines to APIs, containers, and cloud deployment.</p>
        </div>
        <div className="skill-grid">
          {skills.map(([title, ...items]) => (
            <article className="skill-card" key={title}>
              <div className="skill-icon">↗</div>
              <h3>{title}</h3>
              <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <ProjectsSection />

      <section className="contact" id="contact">
        <div className="section-label">05 / CONTACT</div>
        <h2>Let&apos;s build something <em>intelligent.</em></h2>
        <p>Have an AI product idea, automation challenge, or opportunity to collaborate?</p>
        <div className="contact-links" aria-label="Contact information">
          <a href="mailto:official.masghar@outlook.com">
            <small>EMAIL</small>
            <strong>official.masghar@outlook.com</strong>
          </a>
          <a href="tel:+923264963700">
            <small>PHONE</small>
            <strong>03264963700</strong>
          </a>
          <a href="https://github.com/officialasghar" target="_blank" rel="noreferrer">
            <small>GITHUB</small>
            <strong>officialasghar</strong>
          </a>
          <a href="https://www.linkedin.com/in/asghar-asad-37ba5b252/" target="_blank" rel="noreferrer">
            <small>LINKEDIN</small>
            <strong>Asghar Asad</strong>
          </a>
        </div>
        <ContactForm />
      </section>

      <footer>
        <a className="brand" href="#home">MA<span>.</span></a>
        <p>© 2026 Muhammad Asghar. Built with passion for AI and intelligent systems.</p>
        <div>
          <a href="mailto:official.masghar@outlook.com">Email</a>
          <a href="tel:+923264963700">Phone</a>
          <a href="https://github.com/officialasghar" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/asghar-asad-37ba5b252/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </main>
  );
}
