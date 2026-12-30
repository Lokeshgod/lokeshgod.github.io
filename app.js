import {runSuite} from "./demo/evaluator.mjs";

const selected = [
  ["Pluto", "agents", "Writing Terminal-Bench tasks for Linux", "Shell, Docker"],
  ["Corgi", "research", "Testing a Cython patch across 23 files", "Cython, SymPy"],
  ["Odyssey", "agents", "Replaying events after a crash", "Python"],
  ["Starfish", "evaluation", "Diagnosing faults from electrical measurements", "Engineering"],
  ["Fenrir", "evaluation", "Tracing a decoder crash back to a block header", "C++, libFuzzer"],
  ["Terminus", "agents", "Applying a systemd policy twice", "Go, Linux"],
  ["Torch", "research", "Testing custom derivatives on batched inputs", "JAX"],
  ["Silver", "agents", "Finding billing errors in meter data", "Python, Git"],
  ["Dynamo", "evaluation", "Catching partial fixes that pass the visible tests", "pytest"],
  ["Kepler", "research", "Checking an optimization result independently", "SymPy"]
].map(([name,category,title,stack]) => ({
  name: "Project " + name, slug: name.toLowerCase(), category, title, stack
}));

const categoryLabels={software:"Software & agents",coding:"Coding evaluation",stem:"Math & STEM",language:"Language & multimodal",pending:"Reference only / pending"};
const history=[
  ["Project Odyssey","software"],["Project Pluto","software"],["Project Terminus — Edition 2","software"],
  ["Project Torch","software"],["Project Corgi","software"],["Project Dynamo","software"],
  ["Project Fenrir","software"],["Project Silver","software"],["Project Kepler / Frontier Bench","software"],
  ["Project Starfish — Coding","software"],["Rainforest SciCode Benchmark","software"],
  ["pydantic-assessment","software"],["GridOps Billing & Power Analysis Toolkit","software"],
  ["Project Blackhat","coding"],["Project Shield — Agentic Preference Ranking","coding"],
  ["Code Eval Project","coding"],["Code Human Preferences","coding"],["Mechanic Rainstorm","coding"],
  ["Code and Text Annotation for AI Model Improvement","coding"],["Hopper Coding RLHF","coding"],
  ["Plowman RLHF","coding"],["Sundial Coding Multimodal RLHF","coding"],
  ["Project Ceres","stem"],["Project Tabula","stem"],["Project Baby Carrot","stem"],["Mail Valley Reasoning","stem"],
  ["Green Wizards Math Reasoning","stem"],["Laurelin Moon Reasoning","stem"],["Beetle Crown","stem"],["Noir Gautr","stem"],
  ["Red Wizards Math Reasoning","stem"],["Purple Wizards Math Reasoning","stem"],["Blue Wizards","stem"],
  ["Laurelin Sun / Lorelin Sun","stem"],["Mathematics Benchmark Question Submission","stem"],
  ["Constellation SFT Math Singleturn","stem"],["Project Phoenix","stem"],["Project Rainier","stem"],
  ["Project Planck","stem"],["Project Riga / EK_Riga_Production","stem"],
  ["Cabbage Patch — Long Context Tasking","language"],["Ambassador Cafe / Assist Remove","language"],
  ["War Room","language"],["Omni Hindi","language"],["Community Alignment","language"],
  ["Mighty Moo — Vision Reasoning","language"],["Mindrift — Graphic Interpretation","language"],
  ["Project Canary — Reviewer Training","language"],["Project Hawkeye","language"],
  ["Dolphin Audio2Text English","language"],["Text Response Evaluation for AI Model Training","language"],
  ["Nexus Generation","pending"],["Cypher RLHF","pending"],["Gator’s Wife","pending"],
  ["Nexus Guardian","pending"],["Hedgehog","pending"],["Sculptor","pending"],
  ["Project Hippo Volt / VOLT","pending"],["Project Peridot67","pending"],
  ["Dolphin SRT","pending"],["Valkyrie","pending"]
];
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const grid = document.querySelector("#project-grid");
const more = document.querySelector("#more-projects");
const filter = document.querySelector("#work-filter");
const initialCount = 4;
function renderProjects(expanded = false) {
  const all = filter.value === "all";
  const shown = all ? selected.slice(0, expanded ? selected.length : initialCount)
                    : selected.filter(p => p.category === filter.value);
  more.hidden = !all;
  more.setAttribute("aria-expanded", String(expanded));
  more.textContent = expanded ? "Show fewer ↑" : "All " + selected.length + " projects ↓";
  grid.innerHTML = shown.map(p => `
    <a class="project" href="/projects/${p.slug}.html">
      <span>${p.name.replace("Project ", "")}</span>
      <h3>${p.title}</h3>
      <small>${p.stack}</small>
      <span aria-hidden="true">↗</span>
    </a>`).join("");
}
filter.addEventListener("change", () => renderProjects());
more.addEventListener("click", () => {
  const expand = more.getAttribute("aria-expanded") !== "true";
  renderProjects(expand);
  if (expand) grid.children[initialCount].focus();
  else document.getElementById("work").scrollIntoView();
});
renderProjects();

const showAll = document.getElementById("more-archive");
const list=document.getElementById("archive-list");
const search=document.getElementById("archive-search");
const category=document.getElementById("archive-category");
const count=document.getElementById("archive-count");
function renderArchive(expanded = false){
  const term=search.value.trim().toLocaleLowerCase();
  const cat=category.value;
  const matches=history.filter(([name,c])=>(cat==="all"||cat===c)&&name.toLocaleLowerCase().includes(term));
  count.textContent=matches.length+" / "+history.length+" entries";
  showAll.hidden = matches.length <= 6;
  showAll.setAttribute("aria-expanded", String(expanded));
  showAll.textContent = expanded ? "Show fewer entries ↑" : "View all " + matches.length + " entries ↓";
  const visible = expanded ? matches : matches.slice(0, 6);
  list.innerHTML=matches.length?visible.map(([name,c])=>{
    const project=selected.find(p=>name===p.name || name.startsWith(p.name+" —") || name.startsWith(p.name+" /"));
    const href=project?'/projects/'+project.slug+'.html':null;
    const open=href?'<a class="archive-entry" href="'+href+'">':'<div class="archive-entry">';
    const close=href?'</a>':'</div>';
    return open+'<div><strong>'+escapeHtml(name)+'</strong><span>'+escapeHtml(categoryLabels[c])+(href?' ↗':'')+'</span></div><span class="entry-dot '+(c==="pending"?"pending":"")+'" aria-hidden="true"></span>'+close;
  }).join(""):'<p class="empty-state">No matches. Try another name or category.</p>';
}
search.addEventListener("input", () => renderArchive());
category.addEventListener("change", () => renderArchive());
showAll.addEventListener("click", () => {
  const expand = showAll.getAttribute("aria-expanded") !== "true";
  renderArchive(expand);
  if (expand) list.children[6].scrollIntoView({block:"center"});
  else document.getElementById("archive").scrollIntoView();
});
renderArchive();
const candidates = {starter:"Starter",partial:"Partial fix",reference:"My solution"};
function renderSuite(name) {
  const run = runSuite(name);
  for (const mode of Object.keys(candidates)) {
    document.getElementById("run-"+mode).setAttribute("aria-pressed", String(mode===name));
  }
  document.getElementById("lab-results").innerHTML = run.results.map(t =>
    `<div class="result"><span>${escapeHtml(t.name)}</span><span class="${t.passed?"pass":"fail"}">${t.passed?"Pass":"Fail"}</span></div>`
  ).join("");
  document.getElementById("lab-score").textContent = candidates[name]+" · "+run.passed+" of "+run.total+" tests passed";
}
for (const mode of Object.keys(candidates)) {
  document.getElementById("run-"+mode).addEventListener("click",()=>renderSuite(mode));
}
renderSuite("partial");
if (location.hash === "#method") document.getElementById("method").open = true;
