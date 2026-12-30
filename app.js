import "./navigation.js";
import "./terrain.js";
import {runSuite} from "./demo/evaluator.mjs";

const selected = [
  ["Pluto","agents","Terminal-Bench","Build Linux tasks that test whether a coding agent can diagnose a failure, fix it, and verify the result.",["Linux","Shell","Testing"]],
  ["Odyssey","agents","Stateful systems","Check whether an event processor can recover from a crash without losing updates or counting them twice.",["Python","Concurrency"]],
  ["Starfish","evaluation","Scientific computing","Recompute electrical safety limits from raw observations to verify an engineering design.",["Python","Numerical methods"]],
  ["Terminus","agents","Systems engineering","Reconcile Linux service policies and check that running the repair twice leaves the system unchanged.",["Go","systemd"]],
  ["Torch","research","ML frameworks","Test whether custom derivatives still work when JAX transformations interact.",["JAX","Autodiff","pytest"]],
  ["Corgi","research","Repository engineering","Evaluate changes across compiler and runtime code with tests for compatibility and regressions.",["Cython","SymPy"]],
  ["Dynamo","evaluation","Grader reliability","Repair evaluation environments and test which incomplete solutions can slip through a grader.",["Testing","Reproducibility"]],
  ["Fenrir","evaluation","Software reliability","Reproduce a decoder crash from a structured input and verify the fix on valid data.",["C++","libFuzzer"]],
  ["Silver","agents","Repository tasks","Use a utility billing codebase to test real bug fixes and catch regressions.",["Git","Python"]],
  ["Kepler","research","Mathematics","Test optimization and formal mathematics solutions against independent checks and difficult edge cases.",["Optimization","Python"]]
].map(([name,category,field,description,tags]) => ({
  name: "Project " + name, slug: name.toLowerCase(), category, field, description, tags
}));

const paths = {
  pluto: "M3 5h24v20H3z M3 10h24 M7 15l4 3-4 3m7 0h7",
  odyssey: "M15 2 28 9 15 16 2 9Z M2 15l13 7 13-7 M2 21l13 7 13-7",
  starfish: "M2 16h6l4-12 6 22 4-14 2 4h4",
  terminus: "M3 6h24v7H3zM3 17h24v7H3zM8 9.5h2M8 20.5h2",
  torch: "M3 25h24M5 21C9 5 16 27 25 4M18 4h7v7",
  corgi: "M9 7l-7 8 7 8M21 7l7 8-7 8M18 4l-6 22",
  dynamo: "M15 2 4 6v9q0 8 11 13 11-5 11-13V6zM9 14l4 4 8-8",
  fenrir: "M9 3l4 4m8-4-4 4M7 15h16M4 10l3 3M4 25l3-4M26 10l-3 3M26 25l-3-4M7 15a8 8 0 0 1 16 0v4a8 8 0 0 1-16 0zM15 16v10",
  silver: "M8 8v14m2-5q12 0 12-9M5 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0M19 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 25a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  kepler: "M3 15a12 6 0 1 0 24 0 12 6 0 1 0-24 0M15 3a6 12 0 1 0 0 24 6 12 0 1 0 0-24"
};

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
const projectGrid=document.getElementById("project-grid");
const filterButtons=[...document.querySelectorAll("[data-filter]")];
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const more = document.getElementById("more-projects");

function renderProjects(filter = "all", expanded = false) {
  const all = filter === "all";
  const shown = all ? selected.slice(0, expanded ? selected.length : 3)
                    : selected.filter(p => p.category === filter);
  more.hidden = !all;
  more.setAttribute("aria-expanded", String(expanded));
  more.textContent = expanded ? "Show fewer projects ↑" : "View all " + selected.length + " projects ↓";
  projectGrid.innerHTML = shown.map(p => `
    <a class="project-card ${p.category}" href="/projects/${p.slug}.html">
      <div class="project-meta">
        <svg width="28" height="28" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[p.slug]}"/></svg>
        ${p.field} <span aria-hidden="true">↗</span>
      </div>
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="tags">${p.tags.map(t => "<span>"+t+"</span>").join("")}</div>
    </a>`).join("");
}
renderProjects();
for (const b of filterButtons) b.addEventListener("click", () => {
  for (const btn of filterButtons) btn.setAttribute("aria-pressed", String(btn === b));
  renderProjects(b.dataset.filter);
});
more.addEventListener("click", () => {
  const expand = more.getAttribute("aria-expanded") !== "true";
  renderProjects("all", expand);
  if (expand) projectGrid.children[3].focus();
  else document.getElementById("work").scrollIntoView();
});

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
    return open+'<div><strong>'+escapeHtml(name)+'</strong><span>'+escapeHtml(categoryLabels[c])+(href?' · View details ↗':'')+'</span></div><span class="entry-dot '+(c==="pending"?"pending":"")+'" aria-hidden="true"></span>'+close;
  }).join(""):'<p class="empty-state">No projects match that search. Try a broader term or another category.</p>';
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

const candidateName=document.getElementById("runner-name");
const results=document.getElementById("lab-results");
const score=document.getElementById("lab-score");
function renderSuite(candidate){
  const run=runSuite(candidate);
  document.querySelectorAll(".lab-button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.id === "run-" + candidate));
  });
  candidateName.textContent=candidate;
  score.textContent=run.passed+" / "+run.total+" PASSED · "+Math.round(run.reward*100)+"%";
  results.innerHTML=run.results.map(t=>
    '<div class="lab-result"><span class="'+(t.passed?"pass":"fail")+'">'+(t.passed?"PASS":"FAIL")+'</span>'+
    '<span class="test-name">'+escapeHtml(t.name)+'</span></div>'
  ).join("");
}
for(const mode of ["starter","partial","reference"]){
  document.getElementById("run-"+mode).addEventListener("click",()=>renderSuite(mode));
}

document.getElementById("year").textContent = String(new Date().getFullYear());
