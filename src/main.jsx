
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Sparkles,
  Code2,
  Layers3,
  Cpu,
  Globe2
} from 'lucide-react';

import './styles.css';

const projects = [
  {
    n: '01',
    title: 'AI Resume Analyzer',
    type: 'AI · Career Tools',
    desc: 'An AI-powered resume tool that helps people understand how their experience matches a role, spot skill gaps and find ways to improve.',
    stack: ['React', 'FastAPI', 'Python', 'Gemini'],
    live: 'https://ai-resume-analyzer-poju.onrender.com',
    repo: 'https://github.com/prajwalbg05/AI-Resume-Analyzer',
    visual: 'resume'
  },
  {
    n: '02',
    title: 'Fraud Detection System',
    type: 'Machine Learning · Dashboard',
    desc: 'A machine-learning project focused on identifying potentially fraudulent transactions through a web dashboard.',
    stack: ['React', 'Flask', 'Python', 'MongoDB'],
    live: 'https://fraud-dashboard-xwoz.onrender.com',
    repo: 'https://github.com/prajwalbg05/Fraud-Detection-System',
    visual: 'fraud'
  },
  {
    n: '03',
    title: 'AgroAI',
    type: 'AI · Agriculture',
    desc: 'An agricultural platform concept that brings together mandi price prediction, crop advisory and useful information for farmers.',
    stack: ['React', 'Node.js', 'Python', 'LSTM'],
    repo: 'https://github.com/prajwalbg05/AgroAI',
    visual: 'agro'
  },
  {
    n: '04',
    title: 'Code Studio',
    type: 'Collaboration · Developer Tools',
    desc: 'A platform concept for remote development teams to stay connected, understand project progress and build together from different locations.',
    stack: ['Collaborative development', 'Real-time workflow'],
    repo: 'https://github.com/prajwalbg05/CODE_STUDIO',
    visual: 'studio'
  }
];

const skills = [
  {
    icon: Code2,
    title: 'Development',
    items: ['Python', 'JavaScript', 'React', 'Node.js', 'Flask', 'FastAPI', 'SQL']
  },
  {
    icon: Cpu,
    title: 'AI & Data',
    items: ['Generative AI', 'Machine Learning', 'LLMs', 'TensorFlow', 'scikit-learn', 'Pandas']
  },
  {
    icon: Layers3,
    title: 'Tools',
    items: ['Git & GitHub', 'Docker', 'MongoDB', 'Figma', 'Google Cloud']
  },
  {
    icon: Globe2,
    title: 'How I work',
    items: ['Leadership', 'Communication', 'Team coordination', 'Problem solving', 'Creative thinking']
  }
];

const photos = [
  { src: '/images/portrait-greenery.webp', label: 'A little time outside the screen', cls: 'photo-tall' },
  { src: '/images/college-outdoor.webp', label: 'People, ideas and building together', cls: 'photo-wide' },
  { src: '/images/hackathon-team.webp', label: 'A moment of recognition', cls: 'photo-wide' },
  { src: '/images/campus-walk.webp', label: 'Somewhere along the journey', cls: 'photo-tall' },
  { src: '/images/campus-event.webp', label: 'Campus life beyond the classroom', cls: 'photo-wide' }
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');

    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );

    els.forEach(el => io.observe(el));

    return () => io.disconnect();
  }, []);
}

function Starfield() {
  useEffect(() => {
    const canvas = document.querySelector('#stars');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let w, h, points = [], raf;

    const resize = () => {
      w = canvas.width = innerWidth * devicePixelRatio;
      h = canvas.height = innerHeight * devicePixelRatio;

      canvas.style.width = innerWidth + 'px';
      canvas.style.height = innerHeight + 'px';

      points = Array.from({ length: 110 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        v: Math.random() * 0.18 + 0.04,
        a: Math.random() * 0.55 + 0.12
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      points.forEach(p => {
        p.y += p.v * devicePixelRatio;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(161,190,255,${p.a})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();

    addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
    };
  }, []);

  return <canvas id="stars" aria-hidden="true" />;
}

function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    ['Story', '#story'],
    ['Journey', '#journey'],
    ['Work', '#work'],
    ['About', '#about']
  ];

  return (
    <header className="topbar">
      <a className="brand" href="#top">P<span>.</span>BG</a>

      <nav className={open ? 'nav open' : 'nav'}>
        {links.map(([l, h]) => (
          <a key={l} href={h} onClick={() => setOpen(false)}>{l}</a>
        ))}

        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>
          Let's talk <ArrowUpRight size={14} />
        </a>
      </nav>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function SectionLabel({ num, children }) {
  return (
    <div className="section-label">
      <span>{num}</span><i />{children}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />

      <div className="hero-core">
        <div className="core-ring ring-a" />
        <div className="core-ring ring-b" />
        <div className="core-glow" />
        <div className="core-cube">
          <span>BUILD</span>
          <small>IDEAS → REALITY</small>
        </div>
      </div>

      <div className="hero-content">
        <div className="eyebrow">
          <span className="status-dot" /> A PERSONAL JOURNEY IN PROGRESS
        </div>

        <p className="hero-kicker">THE MAKING OF A BUILDER</p>

        <h1>Curiosity started it.<br /><em>Creation drives it.</em></h1>

        <p className="hero-sub">
          I'm Prajwal B G — a software engineer exploring AI, building useful
          products and learning something new with every idea.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#story">
            Explore my journey <ArrowDown size={16} />
          </a>
          <a className="text-link" href="#work">
            View selected work <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="hero-meta">
        <span>BASED IN INDIA</span>
        <span>SOFTWARE · AI · PRODUCT</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

      <div className="hero-side-note">01 / A JOURNEY THROUGH IDEAS</div>
    </section>
  );
}

function Story() {
  return (
    <section className="section story-section" id="story">
      <div className="section-inner">
        <SectionLabel num="01">THE BEGINNING</SectionLabel>

        <div className="story-layout">
          <div className="story-heading reveal">
            <p className="overline">IT STARTED WITH A QUESTION</p>

            <h2>
              What if the things<br />
              we imagine could<br />
              <span>actually be built?</span>
            </h2>

            <div className="story-image">
              <img src="/images/campus-event.webp" alt="CMRIT campus building" loading="lazy" />
              <span>THE PLACE WHERE THE JOURNEY CONTINUED</span>
            </div>
          </div>

          <div className="story-copy reveal">
            <p className="dropcap">
              My interest in technology began with science-fiction movies.
              I was fascinated by the possibilities they showed — and by the
              thought that technology was something I could create with my own ideas.
            </p>

            <p>
              My father worked in the technical networking field, and that
              gave me another window into the world of technology. I chose
              Computer Science because I wanted to understand how things work
              and learn how to build them myself.
            </p>

            <div className="quote-line">
              <span>“</span>
              <p>
                Technology became more interesting when I realised I could
                create with it, not just watch it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Discovery() {
  return (
    <section className="discovery section" id="journey">
      <div className="section-inner">
        <SectionLabel num="02">THE DISCOVERY</SectionLabel>

        <div className="discovery-head reveal">
          <div>
            <p className="overline">FROM USING TO BUILDING</p>
            <h2>AI changed the<br /><em>way I looked at software.</em></h2>
          </div>

          <p>
            I started exploring what AI could do and building useful things
            I needed while studying. That shift made technology feel less like
            a subject and more like a space to experiment, solve problems and
            bring ideas to life.
          </p>
        </div>

        <div className="discovery-visual reveal">
          <div className="visual-grid" />
          <div className="data-orbit orbit-1" />
          <div className="data-orbit orbit-2" />
          <div className="data-orbit orbit-3" />

          <div className="visual-chip chip-a">
            <Sparkles size={15} /> GENERATIVE AI
          </div>

          <div className="visual-chip chip-b">
            <Code2 size={15} /> BUILD · TEST · LEARN
          </div>

          <div className="visual-center">
            <div className="center-symbol">✳</div>
            <span>IDEAS IN MOTION</span>
          </div>

          <div className="visual-caption">A CURIOSITY THAT TURNED INTO A PRACTICE</div>
        </div>
      </div>
    </section>
  );
}

function Growth() {
  return (
    <section className="section growth-section">
      <div className="section-inner">
        <SectionLabel num="03">FINDING MY STRENGTH</SectionLabel>

        <div className="growth-grid">
          <div className="growth-title reveal">
            <p className="overline">MORE THAN TECHNICAL SKILLS</p>
            <h2>Building taught me<br /><em>about myself.</em></h2>
            <p className="muted">
              Some of my biggest lessons came from working with people,
              taking responsibility and learning to trust my own ideas.
            </p>
          </div>

          <div className="strength-list reveal">
            <div>
              <span>01</span>
              <h3>Leadership</h3>
              <p>Taking ownership, guiding a team and helping people move towards a shared goal.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Communication</h3>
              <p>Making ideas easier to understand and keeping people aligned.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Creative thinking</h3>
              <p>Looking at everyday problems and asking how a useful solution could be built.</p>
            </div>
          </div>
        </div>

        <div className="milestone-band reveal">
          <div className="milestone-photo">
            <img src="/images/college-outdoor.webp" alt="Students and teammates at a college event" loading="lazy" />
          </div>

          <div className="milestone-copy">
            <p className="overline">A MOMENT THAT STRETCHED ME</p>
            <h3>36 hours. 350+ participants.<br />One team working behind the scenes.</h3>
            <p>
              I helped organise a 36-hour hackathon in collaboration with
              HappyFox, supporting logistics and sponsor coordination. It
              gave me a real lesson in teamwork, communication and handling responsibility.
            </p>
          </div>

          <div className="milestone-number">
            350<span>+</span>
            <small>PARTICIPANTS</small>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section work-section" id="work">
      <div className="section-inner">
        <SectionLabel num="04">THE WORKSHOP</SectionLabel>

        <div className="work-heading reveal">
          <div>
            <p className="overline">IDEAS MADE TANGIBLE</p>
            <h2>Things I've <em>built.</em></h2>
          </div>

          <p>
            Each project started with a question, a problem or simply the urge
            to explore what I could make. Here's a selection of that work.
          </p>
        </div>

        <div className="project-list">
          {projects.map(p => (
            <article className="project-card reveal" key={p.n}>
              <div className={`project-art art-${p.visual}`}>
                <div className="art-window">
                  <div className="window-top">
                    <i /><i /><i />
                    <span>{p.title}</span>
                  </div>

                  <div className="window-body">
                    <div className="window-side" />
                    <div className="window-content">
                      <b /><b /><b />
                      <div className="window-chart">
                        <i /><i /><i /><i /><i /><i /><i />
                      </div>
                    </div>
                  </div>
                </div>

                <span className="art-index">{p.n} / CONCEPT VIEW</span>
              </div>

              <div className="project-info">
                <div className="project-type">{p.type}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>

                <div className="tag-row">
                  {p.stack.map(s => <span key={s}>{s}</span>)}
                </div>

                <div className="project-links">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer">
                      Live project <ArrowUpRight size={15} />
                    </a>
                  )}

                  <a href={p.repo} target="_blank" rel="noreferrer">
                    GitHub <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>

              <div className="project-num">{p.n}</div>
            </article>
          ))}
        </div>

        <p className="work-footnote">
          Project descriptions are kept focused on the current project scope.
          More technical details can be explored in the linked repositories.
        </p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-inner">
        <SectionLabel num="05">THE PERSON BEHIND THE CODE</SectionLabel>

        <div className="about-top reveal">
          <div className="about-photo">
            <img src="/images/portrait-casual-alt.webp" alt="Prajwal B G" loading="lazy" />
            <div className="photo-stamp">PRAJWAL<br />B G</div>
          </div>

          <div className="about-intro">
            <p className="overline">A WORK IN PROGRESS — BY CHOICE</p>
            <h2>Still learning.<br /><em>Still becoming.</em></h2>

            <p>
              There have been moments when I've questioned my direction,
              especially with how quickly the technology market changes.
              But I keep coming back to the same thing: I enjoy exploring,
              building and solving problems. So I'm choosing to keep improving,
              especially in AI and software development.
            </p>

            <p>
              I'm not presenting a finished story. I'm sharing the work in
              progress — the skills I'm building, the people I've learned from
              and the ideas I want to take further.
            </p>

            <a className="text-link" href="https://www.linkedin.com/in/prajwal-b-g-08a42b259" target="_blank" rel="noreferrer">
              More about my journey on LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="skills-grid">
          {skills.map(({ icon: Icon, title, items }) => (
            <div className="skill-card reveal" key={title}>
              <div className="skill-title">
                <Icon size={18} />
                <h3>{title}</h3>
              </div>

              <div className="skill-tags">
                {items.map(i => <span key={i}>{i}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Proof() {
  return (
    <section className="section proof-section">
      <div className="section-inner">
        <SectionLabel num="06">PROOF OF PROGRESS</SectionLabel>

        <div className="proof-heading reveal">
          <div>
            <p className="overline">LEARNING · EXPERIENCE · RECOGNITION</p>
            <h2>Every step adds<br /><em>to the story.</em></h2>
          </div>

          <p>
            Some milestones come with certificates. Others come from showing
            up, working with people and learning by doing.
          </p>
        </div>

        <div className="proof-grid">
          <article className="proof-card reveal">
            <span className="proof-date">FEB — MAY 2026</span>
            <p className="proof-kind">INTERNSHIP</p>
            <h3>Generative AI Intern</h3>
            <p>CampusPe · Edufu Technologies</p>
            <p className="proof-detail">
              Worked on chat UI development and team coordination as AI
              Developer 1, helping organise tasks and collaboration during
              the project phase.
            </p>
          </article>

          <article className="proof-card reveal">
            <span className="proof-date">2026</span>
            <p className="proof-kind">EDUCATION</p>
            <h3>B.E. Computer Science</h3>
            <p>CMR Institute of Technology, Bengaluru</p>
            <p className="proof-detail">
              Computer Science and Engineering — building foundations across
              software, data and emerging technologies.
            </p>
          </article>

          <article className="proof-card reveal">
            <span className="proof-date">NOV 2025</span>
            <p className="proof-kind">JOB SIMULATION</p>
            <h3>Data Analytics</h3>
            <p>Deloitte · Forage</p>
            <p className="proof-detail">
              A practical job simulation focused on data analytics tasks and problem-solving.
            </p>
          </article>

          <article className="proof-card reveal">
            <span className="proof-date">AUG 2026</span>
            <p className="proof-kind">CERTIFICATION</p>
            <h3>Agentic AI Foundations</h3>
            <p>Oracle Certified Foundations Associate</p>
            <p className="proof-detail">
              A learning milestone in agentic AI concepts and foundations.
            </p>
          </article>
        </div>

        <div className="learning-strip reveal">
          <span>ALSO EXPLORED</span>
          <p>
            Python · Web Development · Database & SQL · Data Science ·
            Project Management · AI for Product Management
          </p>
        </div>
      </div>
    </section>
  );
}

function Moments() {
  return (
    <section className="section moments-section">
      <div className="section-inner">
        <SectionLabel num="07">MOMENTS ALONG THE WAY</SectionLabel>

        <div className="moments-head reveal">
          <h2>Not just milestones.<br /><em>People, places, memories.</em></h2>
          <p>A few glimpses from the experiences that shaped the journey so far.</p>
        </div>

        <div className="photo-grid">
          {photos.map((p, i) => (
            <figure className={`moment ${p.cls} reveal`} key={p.src}>
              <img src={p.src} alt={p.label} loading="lazy" />
              <figcaption>
                <span>0{i + 1}</span>{p.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-stars" />

      <div className="contact-inner reveal">
        <SectionLabel num="08">BEYOND THE HORIZON</SectionLabel>

        <p className="overline">THE NEXT CHAPTER IS STILL UNWRITTEN</p>
        <h2>I'm here to build<br /><em>what comes next.</em></h2>

        <p className="contact-copy">
          My ambition is to become a great software engineer, build products
          that solve meaningful problems and, one day, create a company of my own.
          For now, that starts with learning, building and connecting with people
          who love making things happen.
        </p>

        <a className="button button-primary" href="https://www.linkedin.com/in/prajwal-b-g-08a42b259" target="_blank" rel="noreferrer">
          Let's connect <ArrowUpRight size={16} />
        </a>

        <div className="contact-links">
          <a href="https://www.linkedin.com/in/prajwal-b-g-08a42b259" target="_blank" rel="noreferrer">
            <ArrowUpRight size={17} /> LinkedIn
          </a>

          <a href="https://github.com/prajwalbg05" target="_blank" rel="noreferrer">
            <ArrowUpRight size={17} /> GitHub
          </a>
        </div>
      </div>

      <footer>
        <span>© {new Date().getFullYear()} PRAJWAL B G</span>
        <span>MADE WITH CURIOSITY & A LOT OF COFFEE</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </section>
  );
}

function App() {
  useReveal();

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max * 100 : 0);
    };

    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Starfield />
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <Header />

      <main>
        <Hero />
        <Story />
        <Discovery />
        <Growth />
        <Work />
        <About />
        <Proof />
        <Moments />
        <Contact />
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
