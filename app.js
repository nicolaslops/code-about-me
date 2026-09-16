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
        <br><br>I started coding when I was 13, and since then, I have constantly wanted to understand more about computers and what I can create with them. Programming became more than just a hobby to me; it became a way of thinking, exploring ideas, and turning them into something real.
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
    lede: 'What I know and what I want to learn.',
    body: `
      <hr class="intro-rule">
      <div class="skills-list">
        <section class="skill-row">
          <span class="trait-number">01</span>
          <div>
            <h2>Technical skills</h2>
            <p>Python</p>
          </div>
        </section>
        <section class="skill-row">
          <span class="trait-number">02</span>
          <div>
            <h2>Currently studying</h2>
            <p>Redis, Data Modelling</p>
          </div>
        </section>
        <section class="skill-row">
          <span class="trait-number">03</span>
          <div>
            <h2>Next to learn</h2>
            <p>AI, ML</p>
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
    lede: 'Where I’ve worked and what I’ve contributed.',
    body: `
      <hr class="intro-rule">
      <div class="timeline">
        <section class="timeline-item">
          <p class="eyebrow">Current</p>
          <h2>Current role</h2>
          <p>DATA/AI Intern at selbetti.</p>
        </section>
        <section class="timeline-item">
          <p class="eyebrow">Previous</p>
          <h2>Previous experience</h2>
          <p></p>
        </section>
      </div>
      <div class="section-bottom">
        <a class="text-link" href="#projects">Selected projects <span aria-hidden="true">→</span>
      </a>
    </div>
    `
  },
  projects: {
    label: 'Selected projects',
    number: '05',
    heading: 'Selected projects.',
    lede: 'Projects I’m building and developing.',
    body: `
      <hr class="intro-rule">
      <section class="project-row">
        <span class="project-index">01</span>
        <div>
          <h2>Chatbot</h2>
          <p>A conversational AI designed to assist users with information and tasks.</p>
        </div>
      </section>
      <section class="project-row">
        <span class="project-index">02</span>
        <div>
          <h2>Pedestrian Detection.</h2>
          <p>An computer vision project aimed at identifying and tracking pedestrians in real-time video feeds.</p>
        </div>
      </section>
      <section class="project-row">
        <span class="project-index">03</span>
        <div>
          <h2>Project three</h2>
          <p>Project description and technologies.</p>
        </div>
      </section>
      <div class="section-bottom">
        <a class="text-link" href="#story">My story <span aria-hidden="true">↑</span>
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
