// Replace the concise placeholders below with Nicolas's personal details.
const pages = {
  story: {
    label: 'My story',
    number: '01',
    heading: 'About me.',
    lede: 'My background and path in technology.',
    body: `
      <hr class="intro-rule">
      <section class="story-copy">
        <h2 class="section-title">My story</h2>
        <p class="body-copy">My name is Nicolas Santana Lopes. I am 17 years old, Brazilian, and from Joinville, Santa Catarina. I have always loved building things and finding solutions to different problems. Looking back, I think this curiosity has always been a big part of who I am.
        <br><br>I started coding when I was 13, and since then, I have used code to create solutions. I build software and programs that explore my imagination — turning ideas into something real.
        <br><br>I also grew up playing basketball. I trained hard for years and eventually had the opportunity to win a championship with my school. Basketball taught me that improvement comes from consistency, discipline, and being willing to keep working even when things get difficult.
        <br><br>One thing that describes me well is that when I start something, I want to finish it properly. I do not like leaving things half-done or knowing that I could have done better. Whether I am coding, playing basketball, or working on something I care about, I always try to give my best and leave things better than I found them..</p>
      </section>
      <div class="section-bottom">
        <a class="text-link" href="#person">The person <span aria-hidden="true">→</span>
      </a>
    </div>
    `
  },
  person: {
    label: 'The person',
    number: '02',
    heading: 'Beyond the work.',
    lede: 'How I think, collaborate, and spend my time.',
    body: `
      <hr class="intro-rule">
      <div class="traits">
        <section class="trait">
          <h2>My approach</h2>
          <p>I always start by identifying the problem, understanding the challenge, and analyzing it. Then, I look for ways to solve it. Organization is key to solving complex problems. When I organize the process step by step, it becomes clear what I need to do to achieve the desired result.</p>
        </section>
        <section class="trait">
          <h2>Working with others</h2>
          <p>I always try to understand other people's opinions and points of view. Everyone has ideas; some may be good, while others may not work as well. What matters to me is listening to others and knowing how to discuss different ideas respectfull.</p>
        </section>
        <section class="trait">
          <h2>My values</h2>
          <p>I value determination, focus, resilience, and responsibility. When I set a goal, I commit myself to it and remain focused even when the process becomes difficult. I see challenges as opportunities to learn, improve, and find a different approach rather than reasons to give up.</p>
        </section>
        <section class="trait">
          <h2>Outside work</h2>
          <p>One of my favorite hobbies is studying math. Beyond technology, I believe math is essential for developing critical thinking and improving the way I approach problems.</p>
        </section>
      </div>
      <div class="section-bottom">
        <a class="text-link" href="#skills">Skills & learning <span aria-hidden="true">→</span>
      </a>
    </div>
    `
  },
  skills: {
    label: 'Skills & learning',
    number: '03',
    heading: 'Skills & learning.',
    lede: 'Building stronger foundations across software engineering, data, and AI.',
    body: `
      <hr class="intro-rule">
      <div class="skills-list">
        <section class="skill-row">
          <span class="trait-number">01</span>
          <div>
            <h2><i class="devicon-python-plain colored" aria-hidden="true"></i> Core & Data</h2>
            <p>Python · Pandas · NumPy · scikit-learn</p>
          </div>
        </section>
        <section class="skill-row">
          <span class="trait-number">02</span>
          <div>
            <h2><i class="devicon-redis-plain colored" aria-hidden="true"></i> AI & Data Infrastructure</h2>
            <p>Redis · Qdrant · Data Modeling · Data & AI Pipelines</p>
          </div>
        </section>
        <section class="skill-row">
          <span class="trait-number">03</span>
          <div>
            <h2><i class="devicon-fastapi-plain colored" aria-hidden="true"></i> Engineering & Architecture</h2>
            <p>Pipeline Design · System Architecture · FastAPI · API Development</p>
          </div>
        </section>
        <section class="skill-row">
          <span class="trait-number">04</span>
          <div>
            <h2><span class="skill-symbol" aria-hidden="true">↔</span> Business & Communication</h2>
            <p>Client Communication · Requirements Analysis · Business-to-Technical Translation</p>
          </div>
        </section>
        <section class="skill-row">
          <span class="trait-number">05</span>
          <div>
            <h2><span class="skill-symbol" aria-hidden="true">+</span> Currently Improving</h2>
            <p>Advanced Python · Data & AI Engineering · ML Engineering · FastAPI</p>
          </div>
        </section>
      </div>
      <div class="section-bottom">
        <a class="text-link" href="#experience">Experience <span aria-hidden="true">→</span>
      </a>
    </div>
    `
  },
  experience: {
  label: 'Experience',
  number: '04',
  heading: 'Experience.',
  lede: 'My first professional experience in Data & AI engineering.',
  body: `
    <hr class="intro-rule">

    <div class="timeline">
      <section class="timeline-item">
        <p class="eyebrow">December 2025 — December 2, 2026</p>
        <h2>Data & AI Engineering Intern</h2>

        <p>
          <strong class="brand-selbetti">Selbetti</strong><br>
          Working on data and AI solutions involving data mapping,
          automation scripts, pipeline design, and system integrations.
          I also collaborate with clients to understand business requirements
          and translate them into technical solutions.
        </p>
      </section>
    </div>

    <div class="section-bottom">
      <a class="text-link" href="#projects">
        Selected projects <span aria-hidden="true">→</span>
      </a>
    </div>
  `
},
  projects: {
  label: 'Selected projects',
  number: '05',
  heading: 'Selected projects.',
  lede: 'A selection of projects across generative AI and computer vision.',
  body: `
    <hr class="intro-rule">

    <section class="project-row">
      <span class="project-index">01</span>

      <div>
        <h2>
          <a
            href="https://github.com/nicolaslops/chatbot"
            target="_blank"
            rel="noopener noreferrer"
          >
            AI Coder <span aria-hidden="true">↗</span>
          </a>
        </h2>

        <p>
          A Streamlit-based AI assistant that uses the Groq API and a
          structured system prompt to provide focused Python support while
          maintaining conversation history.
        </p>

        <ul class="tech-tags" aria-label="Technologies used">
          <li class="tech-tag tech-python">Python</li>
          <li class="tech-tag tech-streamlit">Streamlit</li>
          <li class="tech-tag tech-groq">Groq API</li>
          <li class="tech-tag tech-prompt">Prompt Engineering</li>
        </ul>
      </div>
    </section>

    <section class="project-row">
      <span class="project-index">02</span>

      <div>
        <h2>
          <a
            href="https://github.com/nicolaslops/pedestrian-detection"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedestrian Detection <span aria-hidden="true">↗</span>
          </a>
        </h2>

        <p>
          A computer vision application that processes video frame by frame
          and uses a pre-trained Haar Cascade classifier to detect pedestrians
          and display bounding boxes around them.
        </p>

        <ul class="tech-tags" aria-label="Technologies used">
          <li class="tech-tag tech-python">Python</li>
          <li class="tech-tag tech-opencv">OpenCV</li>
          <li class="tech-tag tech-vision">Computer Vision</li>
          <li class="tech-tag tech-haar">Haar Cascade</li>
        </ul>
      </div>
    </section>

    <div class="section-bottom">
      <a class="text-link" href="#story">
        My story <span aria-hidden="true">↑</span>
      </a>
    </div>
  `
}
};
const main = document.getElementById('main');
function renderPage(moveFocus = false) {
  const key = location.hash.slice(1);
  if (key === 'main' && main.children.length) { main.focus(); return; }
  const active = Object.hasOwn(pages, key) ? key : 'story';
  const page = pages[active];
  main.innerHTML = `<div class="page-enter"><div class="page-meta"><span class="page-count">${page.number} / 05</span></div><h1 class="page-heading">${page.heading}</h1><p class="lede">${page.lede}</p>${page.body}</div>`;
  document.title = `${page.label} — Nicolas Santana Lopes`;
  document.querySelectorAll('[data-page]').forEach(link => {
    if (link.dataset.page === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (moveFocus) { main.focus({preventScroll:true}); window.scrollTo({top:0,behavior:'instant'}); }
}
window.addEventListener('hashchange', () => renderPage(true));
document.getElementById('year').textContent = new Date().getFullYear();
renderPage();
