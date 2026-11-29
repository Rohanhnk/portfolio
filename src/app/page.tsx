import Image from "next/image";
import Link from "next/link";
import WorkingThemeToggle from "@/components/WorkingThemeToggle";
import PortfolioMotion from "@/components/PortfolioMotion";
import { getAllBlogPosts } from "@/lib/blogs";
import { getAllInterests, getInterestBySlug } from "@/lib/interests";
import "./portfolio.css";

const githubProfile = "https://github.com/Rohanhnk";

const technicalSkills = [
  { category: "Languages", items: ["TypeScript", "JavaScript", "Python", "C", "C++", "HTML", "CSS"] },
  { category: "Frameworks and Libraries", items: ["React", "Next.js", "FastAPI", "Tailwind CSS"] },
  { category: "Data and Platforms", items: ["SQLite", "MySQL", "Clerk", "GitHub API", "OpenAI API", "REST APIs"] },
  { category: "Developer Tools", items: ["Git", "GitHub Actions", "Vitest", "pytest", "Jupyter", "Vercel"] },
];

type Project = {
  title: string;
  description: string;
  repository: string;
  stack: string;
  demo?: string;
} & (
  | { art: "budget" }
  | {
      art: "nourish" | "passport" | "rag";
      preview: { label: string; title: string; steps: string[] };
    }
);

const projects: Project[] = [
  {
    title: "Nourish",
    description:
      "A personal food diary for logging weighed portions and homemade recipes. It calculates calories and macros, tracks daily totals, and exports meal history as CSV.",
    repository: "Food-analyzer",
    art: "nourish",
    stack: "TypeScript · Convex · Clerk",
    preview: { label: "Food diary", title: "Today’s meals", steps: ["Log a portion", "Review macros", "Save meal"] },
  },
  {
    title: "Skill Passport",
    description:
      "A team project that checks résumé claims against evidence in public GitHub repositories, using commit history and static code analysis to produce a signed report.",
    repository: "skill_passport",
    art: "passport",
    stack: "GitHub API · Static analysis",
    preview: { label: "Evidence report", title: "Skill Passport", steps: ["Read claims", "Check code", "Sign report"] },
  },
  {
    title: "QuickDP-RAG",
    description:
      "A course-based prototype that uses résumé data to draft answers for job application forms. A review step lets users correct the answers by text or voice.",
    repository: "QuickDP-RAG",
    art: "rag",
    stack: "RAG · Document automation",
    preview: { label: "Document workflow", title: "Draft a form", steps: ["Parse résumé", "Draft answers", "Review"] },
  },
  {
    title: "Budget App",
    description:
      "An interactive budgeting app for tracking income, expenses, and spending progress.",
    repository: "REACT-ROUTER-BUDGET",
    demo: "https://rohanbudgetapp.netlify.app",
    art: "budget",
    stack: "JavaScript · React Router",
  },
];

function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div className={`project-art project-art--${project.art}`} aria-hidden="true">
      <div className="project-window">
        <div className="window-bar"><i /><i /><i /></div>
        {project.art === "budget" ? (
          <div className="window-content">
            <small>Monthly budget</small>
            <strong>₹24,500</strong>
            <div className="budget-meter"><span /></div>
            <div className="budget-meta"><span>SPENT</span><span>AVAILABLE</span></div>
          </div>
        ) : (
          <div className="window-content">
            <small>{project.preview.label}</small>
            <strong>{project.preview.title}</strong>
            <div className="preview-steps">
              {project.preview.steps.map((step) => <span key={step}>{step}</span>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SectionArtwork({ src }: { src: string }) {
  return (
    <div className="ink-section-backdrop" aria-hidden="true">
      <div className="ink-section-frame">
        <div className="ink-section-picture">
          <Image src={src} alt="" fill sizes="100vw" />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const posts = getAllBlogPosts();
  const interests = getAllInterests();

  return (
    <div className="portfolio" id="top">
      <PortfolioMotion />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="portfolio-header">
        <div className="portfolio-shell header-inner">
          <a className="portfolio-mark" href="#top" aria-label="Rohan Khalate, home">rk<span>.</span></a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#profile">Profile</a>
            <a href="#journal">Journal</a>
            <a href="#contact">Contact</a>
          </nav>
          <WorkingThemeToggle className="portfolio-theme" />
        </div>
      </header>
      <main id="main">
        <section className="ink-hero" aria-labelledby="home-title">
          <div className="ink-stage">
            <div className="ink-landscape" aria-hidden="true">
              <Image src="/samurai-river.webp" alt="" fill sizes="100vw" priority />
            </div>
            <div className="ink-veil" aria-hidden="true" />
            <div className="ink-petals" aria-hidden="true">
              <i /><i /><i /><i /><i /><i />
            </div>
            <div className="portfolio-shell ink-hero-inner">
              <div className="hero-copy">
                <p className="portfolio-label">Full-stack developer & designer</p>
                <h1 id="home-title">Rohan<br /><em>Khalate.</em></h1>
                <p className="portfolio-intro">I’m a Computer Science and Engineering student at MIT World Peace University in Pune. I build full-stack apps with React and TypeScript. Recent projects include a nutrition tracker and a tool that checks résumé claims against GitHub evidence.</p>
                <div className="hero-actions">
                  <a className="portfolio-button" href="#projects">Explore my projects</a>
                  <a className="portfolio-button hero-resume" href="/Rohan_Khalate_Resume.pdf" target="_blank" rel="noopener">View résumé (PDF)</a>
                </div>
              </div>
              <a className="ink-scroll" href="#projects">Scroll to projects<span aria-hidden="true" /></a>
            </div>
          </div>
        </section>
        <section className="ink-section ink-section--work" id="projects" aria-labelledby="projects-title">
          <SectionArtwork src="/samurai-work.webp" />
          <div className="portfolio-shell portfolio-section ink-section-content">
            <div className="section-intro ink-reveal">
              <h2 id="projects-title">Featured Projects<span>.</span></h2>
              <p>Projects from my developer journey, from everyday tools to experiments with AI.</p>
            </div>
            <div className="work-grid">
              {projects.map((project) => (
                <article className="work-card ink-reveal" key={project.title}>
                  <ProjectArtwork project={project} />
                  <div className="work-copy">
                    <p className="portfolio-label">{project.stack}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="work-links">
                      <a href={`${githubProfile}/${project.repository}`}>Source code<span className="sr-only"> for {project.title}</span></a>
                      {project.demo && <a href={project.demo}>Live demo<span className="sr-only"> of {project.title}</span></a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="work-archive ink-reveal">
              <a className="portfolio-button" href={`${githubProfile}?tab=repositories`}>View all projects on GitHub</a>
            </div>
          </div>
        </section>
        <section className="profile-band" id="profile" aria-labelledby="profile-title">
          <div className="portfolio-shell portfolio-section profile-grid ink-reveal">
            <div>
              <p className="portfolio-label">Profile</p>
              <h2 id="profile-title">Curious by nature<span>.</span></h2>
              <div className="profile-bio">
                <Image src="/Rohan1.jpg" alt="Rohan Khalate" width={112} height={132} />
                <p>My work brings together code and design. Away from the screen, you’ll find me at the gym, dancing, or playing games with friends.</p>
              </div>
            </div>
            <div className="interest-list">
              <h3>Outside of code</h3>
              {interests.map((interest) => (
                <details key={interest.slug}>
                  <summary>{interest.title}</summary>
                  <p>{getInterestBySlug(interest.slug)?.content?.trim() || interest.description}</p>
                </details>
              ))}
            </div>
            <section className="skills-panel" id="skills" aria-labelledby="skills-title">
              <h3 id="skills-title">Technical Skills</h3>
              <div className="skills-grid">
                {technicalSkills.map(({ category, items }) => (
                  <div className="skills-group" key={category}>
                    <h4>{category}</h4>
                    <ul role="list">
                      {items.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>
        <section className="ink-section ink-section--journal" id="journal" aria-labelledby="journal-title">
          <SectionArtwork src="/samurai-journal.webp" />
          <div className="portfolio-shell portfolio-section ink-section-content">
            <div className="section-intro ink-reveal">
              <h2 id="journal-title">Journal<span>.</span></h2>
              <p>Notes on development, design, and the things I learn along the way.</p>
            </div>
            <div className="journal-list">
              {posts.map((post) => (
                <article className="ink-reveal" key={post.slug}>
                  <time dateTime={post.date}>{post.date}</time>
                  <div>
                    <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                    <p>{post.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="portfolio-footer ink-footer" id="contact">
        <div className="portfolio-shell portfolio-section ink-reveal">
          <h2>Let’s connect<span>.</span></h2>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/rohan-khalate-18176a343/">LinkedIn</a>
            <a href={githubProfile}>GitHub</a>
            <a href="https://x.com/rohankhalate119">X</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
