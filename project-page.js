import {projects} from "/project-data.js?v=scope1";

const slug = document.body.dataset.project;
const project = projects[slug];
const mount = document.getElementById("project-detail");
const esc = value => String(value).replace(/[&<>"']/g, ch =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

if (project) {
  const all = Object.entries(projects);
  const idx = all.findIndex(([key]) => key===slug);
  const prev = all[(idx-1+all.length)%all.length];
  const next = all[(idx+1)%all.length];
  const notes = project.examples.map(example => `
    <section class="example">
      <h2>${esc(example.title)}</h2>
      <p>${esc(example.detail)}</p>
      <p>${esc(example.evidence)}</p>
    </section>`).join("");
  const items = a => a.map(text => "<li>" + esc(text) + "</li>").join("");
  mount.innerHTML = `
    <article class="essay">
      <header id="overview">
        <a class="back" href="/#work">← Selected work</a>
        <h1>${esc(project.name)}</h1>
        <p class="credit">${esc(project.company)} &nbsp; / &nbsp; ${esc(project.stack.slice(0,3).join(", "))}</p>
        <p class="lead">${esc(project.intro)}</p>
      </header>
      <div id="examples">${notes}</div>
      <p id="evidence">${esc(project.evidence)}</p>
      <details id="verification">
        <summary>Technical details and tests</summary>
        <h3>Scope</h3><ul>${items(project.focus)}</ul>
        <h3>Grading checklist</h3><ul>${items(project.grader)}</ul>
        <p>${esc(project.stack.join(" · "))}</p>
      </details>
    </article>
    <nav class="next" aria-label="Other projects">
      <a href="/projects/${prev[0]}.html">← ${esc(prev[1].name.split(" —")[0])}</a>
      <a href="/projects/${next[0]}.html">${esc(next[1].name.split(" —")[0])} →</a>
    </nav>`;
  const fragment = document.getElementById(location.hash.slice(1));
  if (fragment) {
    if (fragment.tagName === "DETAILS") fragment.open = true;
    fragment.scrollIntoView();
  }
}
