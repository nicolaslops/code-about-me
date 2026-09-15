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
        <p class="body-copy">Biography coming soon.</p>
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
          <p>How I handle challenges.</p>
        </section>
        <section class="trait">
          <h2>Working with others</h2>
          <p>Communication and teamwork.</p>
        </section>
        <section class="trait">
          <h2>My values</h2>
          <p>What guides my decisions.</p>
        </section>
        <section class="trait">
          <h2>Outside work</h2>
          <p>Interests and hobbies.</p>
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
            <p>Languages, frameworks, and tools.</p>
          </div>
        </section>
        <section class="skill-row">
          <span class="trait-number">02</span>
          <div>
            <h2>Currently studying</h2>
            <p>Courses and topics in progress.</p>
          </div>
        </section>
        <section class="skill-row">
          <span class="trait-number">03</span>
          <div>
            <h2>Next to learn</h2>
            <p>Technologies I want to explore.</p>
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
          <p>Company, responsibilities, and key contributions.</p>
        </section>
        <section class="timeline-item">
          <p class="eyebrow">Previous</p>
          <h2>Previous experience</h2>
          <p>Past roles and achievements.</p>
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
          <h2>Project one</h2>
          <p>Project description and technologies.</p>
        </div>
      </section>
      <section class="project-row">
        <span class="project-index">02</span>
        <div>
          <h2>Project two</h2>
          <p>Project description and technologies.</p>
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
