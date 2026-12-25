import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowUpRight, Menu, X, Sparkles, Code2, Layers3,
  Cpu, Globe2
} from 'lucide-react';
import './styles.css';

const projects = [
  { n:'01', title:'AI Resume Analyzer', type:'AI · Career Tools', year:'2026', desc:'A practical AI tool that reviews a resume against a role, highlights relevant skills and points out areas that could be improved. Built to make the job-search process clearer.', stack:['React','FastAPI','Python','Gemini'], live:'https://ai-resume-analyzer-poju.onrender.com', repo:'https://github.com/prajwalbg05/AI-Resume-Analyzer', visual:'resume' },
  { n:'02', title:'Fraud Detection System', type:'Machine Learning · Dashboard', year:'2026', desc:'A machine-learning project that explores suspicious transaction detection and presents results through a web dashboard.', stack:['Python','Flask','Machine Learning','Dashboard'], live:'https://fraud-dashboard-xwoz.onrender.com', repo:'https://github.com/prajwalbg05/Fraud-Detection-System', visual:'fraud' },
  { n:'03', title:'AgroAI', type:'AI · Agriculture', year:'In progress', desc:'A farmer-focused web application concept combining mandi price prediction, crop advisory and useful local information to support better decisions.', stack:['React','Node.js','Python','LSTM'], repo:'https://github.com/prajwalbg05/AgroAI', visual:'agro' },
  { n:'04', title:'Code Studio', type:'Collaboration · Developer Tools', year:'Exploration', desc:'A project concept around helping remote development teams stay connected, understand progress and work together from different locations.', stack:['Collaboration','Developer tools','Workflow'], repo:'https://github.com/prajwalbg05/CODE_STUDIO', visual:'studio' }
];

const skills = [
  { icon:Code2, title:'Building', items:['Python','JavaScript','React','Node.js','Flask','FastAPI','SQL'] },
  { icon:Cpu, title:'Exploring AI & data', items:['Generative AI','Machine Learning','LLMs','TensorFlow','scikit-learn','Pandas'] },
  { icon:Layers3, title:'Tools I use', items:['Git & GitHub','Docker','MongoDB','Figma','Google Cloud'] },
  { icon:Globe2, title:'How I work', items:['Leadership','Communication','Team coordination','Problem solving','Creative thinking'] }
];

const milestones = [
  { year:'THE FIRST SPARK', title:'Curiosity before code', text:'Science-fiction stories made technology feel full of possibility. Seeing the technical world through my father’s networking work made that curiosity feel closer to real life.', image:'/images/portrait-greenery.webp', tag:'THE BEGINNING' },
  { year:'CMRIT · BENGALURU', title:'Learning how things work', text:'Choosing Computer Science gave that curiosity a direction. College became a place to learn the foundations, try new tools, work with people and turn ideas into small experiments.', image:'/images/college-campus.webp', tag:'THE LEARNING YEARS' },
  { year:'AI · EXPERIMENTATION', title:'From using tools to building with them', text:'Exploring generative AI changed how I approached software. I began looking at AI as something I could use to solve practical problems and build useful experiences.', image:'/images/campus-walk.webp', tag:'THE DISCOVERY' },
  { year:'CAMPUSPE · 2026', title:'Learning through a team', text:'During my Generative AI internship at CampusPe, I worked on chat UI development as AI Developer 1 and took on team coordination—organising tasks, sharing progress and helping the team move together.', image:'/images/certificate-moment.webp', tag:'THE INTERNSHIP' },
  { year:'HAPPYFOX HACKATHON', title:'A different kind of building', text:'Helping organise a 36-hour hackathon for 350+ participants taught me that building is not only about code. Logistics, sponsor coordination, communication and calm execution matter just as much.', image:'/images/happyfox-recognition.webp', tag:'PEOPLE & LEADERSHIP' }
];

const gallery = [
  {src:'/images/portrait-seated.webp', label:'A pause between chapters', kind:'portrait'},
  {src:'/images/hackathon-team.webp', label:'A team effort', kind:'wide'},
  {src:'/images/team-award.webp', label:'A moment worth remembering', kind:'wide'},
  {src:'/images/college-outdoor.webp', label:'Learning beyond the classroom', kind:'wide'},
  {src:'/images/portrait-casual-alt.webp', label:'Still becoming', kind:'portrait'}
];

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    }), { threshold: 0.14 });
    nodes.forEach(node => io.observe(node));
    return () => io.disconnect();
  }, []);
}

function useCinematicMotion() {
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        document.querySelectorAll('[data-cinema]').forEach(el => {
          const rect = el.getBoundingClientRect();
          const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
          el.style.setProperty('--scene-progress', p.toFixed(3));
          el.style.setProperty('--scene-shift', `${(p - 0.5) * -70}px`);
          el.style.setProperty('--scene-scale', (1.08 + p * 0.1).toFixed(3));
        });
        const max = document.documentElement.scrollHeight - vh;
        document.documentElement.style.setProperty('--page-progress', max > 0 ? `${(window.scrollY / max) * 100}%` : '0%');
      });
    };
    update();
    window.addEventListener('scroll', update, { passive:true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
}

function Starfield() {
  useEffect(() => {
    const canvas = document.querySelector('#stars'); if (!canvas) return;
    const ctx = canvas.getContext('2d'); let w, h, points = [], raf;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.width = innerWidth * dpr; h = canvas.height = innerHeight * dpr;
      canvas.style.width = `${innerWidth}px`; canvas.style.height = `${innerHeight}px`;
      points = Array.from({length:75}, () => ({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.2+.25,v:Math.random()*.12+.025,a:Math.random()*.45+.1}));
    };
    const draw = () => {
      ctx.clearRect(0,0,w,h);
      points.forEach(p => { p.y += p.v; if(p.y>h)p.y=0; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=`rgba(174,199,255,${p.a})`; ctx.fill(); });
      raf = requestAnimationFrame(draw);
    };
    resize(); draw(); addEventListener('resize',resize);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize',resize); };
  }, []);
  return <canvas id="stars" aria-hidden="true"/>;
}

function Header() {
  const [open,setOpen] = useState(false);
  const links = [['The story','#story'],['The journey','#journey'],['The work','#work'],['About me','#about']];
  return <header className="topbar"><a className="brand" href="#top" aria-label="Prajwal B G home">Prajwal B G</a><nav className={open?'nav open':'nav'}>{links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-contact" href="#contact" onClick={()=>setOpen(false)}>Let's connect <ArrowUpRight size={14}/></a></nav><button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></header>;
}

function Chapter({number,children}) { return <div className="chapter-label"><span>{number}</span><i/>{children}</div>; }

function Hero() {
  return <section className="hero" id="top" data-cinema>
    <div className="hero-backdrop cinema-media"><div className="hero-grid"/><div className="hero-orb orb-one"/><div className="hero-orb orb-two"/></div>
    <div className="hero-core"><div className="core-ring ring-a"/><div className="core-ring ring-b"/><div className="core-glow"/><div className="core-cube"><span>BUILD</span><small>IDEAS → REALITY</small></div></div>
    <div className="hero-content reveal is-visible"><div className="eyebrow"><span className="status-dot"/> A STORY STILL IN MOTION</div><p className="hero-kicker">THE MAKING OF A BUILDER</p><h1>Curiosity started it.<br/><em>Creation drives it.</em></h1><p className="hero-sub">I'm Prajwal B G. This is the story of how a curious student became someone who loves learning, building with AI, bringing people together and turning ideas into real projects.</p><div className="hero-actions"><a className="button button-primary" href="#story">Start the story <ArrowDown size={16}/></a><a className="text-link" href="#work">Jump to selected work <ArrowUpRight size={16}/></a></div></div>
    <div className="hero-bottom"><span>01 — 08 / THE STORY</span><span>SCROLL TO MOVE THROUGH THE CHAPTERS ↓</span><span>INDIA · SOFTWARE · AI · PEOPLE</span></div><div className="hero-frame-corner corner-tl"/><div className="hero-frame-corner corner-br"/>
  </section>;
}

function StoryIntro() {
  return <section className="story-intro section" id="story"><div className="section-inner"><Chapter number="01">THE FIRST SPARK</Chapter><div className="intro-grid"><div className="intro-title reveal"><p className="overline">BEFORE THE FIRST LINE OF CODE</p><h2>It began with<br/>a world of <em>what if.</em></h2><p className="intro-aside">A curiosity that slowly found its direction.</p></div><div className="intro-copy reveal"><p className="dropcap">My interest in technology began with science-fiction movies. I was fascinated by the possibilities they showed—and by the thought that technology was something I could create with my own ideas.</p><p>My father worked in the technical networking field, which gave me another window into how technology connects the world. I chose Computer Science because I wanted to understand how things work and learn how to build them myself.</p><div className="quote-line"><span>“</span><p>I didn't want to only imagine what technology could do. I wanted to learn how to make something with it.</p></div></div></div><div className="cinema-strip" data-cinema><div className="cinema-image"><img src="/images/portrait-greenery.webp" alt="Prajwal outdoors" loading="lazy"/></div><div className="cinema-caption"><span>FRAME 001</span><span>THE BEGINNING IS OFTEN A QUESTION.</span></div></div></div></section>;
}

function Journey() {
  return <section className="journey-section section" id="journey"><div className="section-inner"><Chapter number="02">THE JOURNEY SO FAR</Chapter><div className="journey-heading reveal"><div><p className="overline">ONE CHAPTER LED TO ANOTHER</p><h2>Learning by doing.<br/><em>Growing by trying.</em></h2></div><p>Every experience added a different piece: technical foundations, curiosity about AI, the discipline of working in a team and the confidence to take responsibility.</p></div><div className="timeline">{milestones.map((m,i)=><article className={`timeline-item ${i%2?'reverse':''}`} key={m.year}><div className="timeline-marker"><span>0{i+1}</span></div><div className="timeline-visual" data-cinema><div className="timeline-image"><img src={m.image} alt={m.tag} loading="lazy"/></div><span className="image-frame-label">{m.tag}</span><span className="image-frame-index">CHAPTER 0{i+1}</span></div><div className="timeline-copy reveal"><span className="timeline-year">{m.year}</span><h3>{m.title}</h3><p>{m.text}</p></div></article>)}</div></div></section>;
}

function Leadership() {
  return <section className="leadership-section section"><div className="section-inner"><Chapter number="03">WHAT PEOPLE TAUGHT ME</Chapter><div className="leadership-grid"><div className="leadership-copy reveal"><p className="overline">NOT EVERYTHING IS LEARNED FROM A SCREEN</p><h2>Good work takes<br/><em>good people.</em></h2><p>Class representative responsibilities, college activities and event coordination helped me become more comfortable communicating, planning and taking ownership. I learned that a good idea moves forward when people understand it and work together.</p><div className="leadership-points"><div><b>01</b><span>Listen, align and communicate clearly.</span></div><div><b>02</b><span>Take ownership when a team needs direction.</span></div><div><b>03</b><span>Stay calm and solve the next problem.</span></div></div></div><div className="leadership-film" data-cinema><img src="/images/hackathon-team.webp" alt="Hackathon team" loading="lazy"/><div className="film-overlay"><span>36 HOURS</span><strong>350+</strong><small>PARTICIPANTS · HAPPYFOX HACKATHON</small></div><div className="film-edge"/></div></div></div></section>;
}

function Work() {
  return <section className="work-section section" id="work"><div className="section-inner"><Chapter number="04">THE WORKSHOP</Chapter><div className="work-heading reveal"><div><p className="overline">QUESTIONS TURNED INTO PROJECTS</p><h2>Ideas made<br/><em>tangible.</em></h2></div><p>These projects are snapshots of what I've been exploring: AI for everyday tasks, machine learning, agriculture and better ways for people to work together.</p></div><div className="project-list">{projects.map(p=><article className="project-card reveal" key={p.n}><div className={`project-art art-${p.visual}`} data-cinema><div className="art-window"><div className="window-top"><i/><i/><i/><span>{p.title}</span></div><div className="window-body"><div className="window-side"/><div className="window-content"><b/><b/><b/><div className="window-chart"><i/><i/><i/><i/><i/><i/><i/></div></div></div></div><span className="art-index">{p.n} / PROJECT FRAME</span></div><div className="project-info"><div className="project-meta"><span>{p.type}</span><span>{p.year}</span></div><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-row">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-links">{p.live&&<a href={p.live} target="_blank" rel="noreferrer">View live <ArrowUpRight size={15}/></a>}<a href={p.repo} target="_blank" rel="noreferrer">Source on GitHub <ArrowUpRight size={15}/></a></div></div><div className="project-num">{p.n}</div></article>)}</div></div></section>;
}

function About() {
  return <section className="about-section section" id="about"><div className="section-inner"><Chapter number="05">THE PERSON BEHIND THE PROJECTS</Chapter><div className="about-layout"><div className="about-portrait" data-cinema><img src="/images/portrait-casual-alt.webp" alt="Prajwal B G" loading="lazy"/><span className="portrait-caption">PRAJWAL B G · ALWAYS LEARNING</span></div><div className="about-copy reveal"><p className="overline">A WORK IN PROGRESS — BY CHOICE</p><h2>Still learning.<br/><em>Still becoming.</em></h2><p>I'm a Computer Science graduate from CMR Institute of Technology, Bengaluru, interested in software, AI and the process of turning a problem into a useful product.</p><p>I enjoy more than writing code. I like understanding what people need, organising work, communicating ideas and helping a team make progress. That mix is what keeps drawing me towards product thinking as well as technology.</p><p>My long-term ambition is to build products that solve meaningful problems—and one day, build a company of my own. For now, I'm focused on learning deeply, making useful things and getting better with every project.</p><div className="social-row"><a href="https://www.linkedin.com/in/prajwal-b-g-08a42b259" target="_blank" rel="noreferrer"><ArrowUpRight size={16}/> LinkedIn <ArrowUpRight size={13}/></a><a href="https://github.com/prajwalbg05" target="_blank" rel="noreferrer"><ArrowUpRight size={16}/> GitHub <ArrowUpRight size={13}/></a></div></div></div><div className="skills-heading reveal"><span>THE TOOLS & HABITS IN MY TOOLKIT</span><p>Skills grow through practice. These are some of the areas I'm learning and using.</p></div><div className="skills-grid">{skills.map(({icon:Icon,title,items})=><div className="skill-card reveal" key={title}><div className="skill-title"><Icon size={18}/><h3>{title}</h3></div><div className="skill-tags">{items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></div></section>;
}

function Proof() {
  const items=[
    ['FEB — MAY 2026','INTERNSHIP','Generative AI Intern','CampusPe · Edufu Technologies','Chat UI development, task allocation and team coordination as AI Developer 1.'],
    ['2026','EDUCATION','B.E. Computer Science','CMR Institute of Technology, Bengaluru','Computer Science and Engineering.'],
    ['NOV 2025','JOB SIMULATION','Data Analytics','Deloitte · Forage','Practical job simulation focused on data analytics tasks.'],
    ['AUG 2026','CERTIFICATION','Agentic AI Foundations','Oracle Certified Foundations Associate','A learning milestone in agentic AI concepts and foundations.']
  ];
  return <section className="proof-section section"><div className="section-inner"><Chapter number="06">MILESTONES & LEARNING</Chapter><div className="proof-heading reveal"><div><p className="overline">PROGRESS IS BUILT ONE STEP AT A TIME</p><h2>Small steps.<br/><em>Real progress.</em></h2></div><p>Not every milestone looks the same. Some come from study, some from hands-on work and some from taking on a challenge.</p></div><div className="proof-grid">{items.map(([date,kind,title,place,detail])=><article className="proof-card reveal" key={title}><span className="proof-date">{date}</span><p className="proof-kind">{kind}</p><h3>{title}</h3><p className="proof-place">{place}</p><p className="proof-detail">{detail}</p></article>)}</div><div className="learning-strip reveal"><span>ALSO EXPLORED</span><p>Python · Web Development · Database & SQL · Data Science · Project Management · AI for Product Management</p></div></div></section>;
}

function Moments() {
  return <section className="moments-section section"><div className="section-inner"><Chapter number="07">THE IN-BETWEEN MOMENTS</Chapter><div className="moments-heading reveal"><h2>People. Places.<br/><em>Little memories.</em></h2><p>A few frames from the experiences and people that became part of the journey.</p></div><div className="photo-grid">{gallery.map((photo,i)=><figure className={`moment ${photo.kind} reveal`} key={photo.src} data-cinema><img src={photo.src} alt={photo.label} loading="lazy"/><figcaption><span>0{i+1}</span>{photo.label}</figcaption></figure>)}</div></div></section>;
}

function Contact() {
  return <section className="contact-section" id="contact"><div className="contact-orbit orbit-a"/><div className="contact-orbit orbit-b"/><div className="contact-inner reveal"><Chapter number="08">THE NEXT CHAPTER</Chapter><p className="overline">THE STORY DOESN'T END HERE</p><h2>Let's build<br/><em>what comes next.</em></h2><p className="contact-copy">If you're building something useful, exploring a new idea or looking for someone who enjoys learning and making things happen, I'd be glad to connect.</p><a className="button button-primary" href="https://www.linkedin.com/in/prajwal-b-g-08a42b259" target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={16}/></a><div className="contact-links"><a href="https://www.linkedin.com/in/prajwal-b-g-08a42b259" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a href="https://github.com/prajwalbg05" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a></div></div><footer><span>© {new Date().getFullYear()} PRAJWAL B G</span><span>MADE WITH CURIOSITY & A LOT OF COFFEE</span><a href="#top">BACK TO THE BEGINNING ↑</a></footer></section>;
}

function App() {
  useReveal(); useCinematicMotion();
  return <><div className="page-progress"/><Starfield/><Header/><main><Hero/><StoryIntro/><Journey/><Leadership/><Work/><About/><Proof/><Moments/><Contact/></main></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
