import "/navigation.js";
import {projects} from "/project-data.js";
const slug=document.body.dataset.project;
const project=projects[slug];
const mount=document.getElementById("project-detail");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
if(!project){mount.innerHTML='<div class="shell"><h1>Project not found</h1><a href="/#work">Return to selected work</a></div>';}else{
document.title=project.name+" | Lokesh Matta — AI Benchmark Engineering";
const examples=project.examples.map((e,i)=>`
<article class="detail-example">
  <div class="detail-example-top"><span>CASE ${String(i+1).padStart(2,"0")}</span><span>${esc(e.type)}</span></div>
  <h3>${esc(e.title)}</h3>
  <p>${esc(e.detail)}</p>
  <div class="evidence-block"><span>EVIDENCE</span><p>${esc(e.evidence)}</p><small>${esc(e.status)}</small></div>
</article>`).join("");
const all=Object.entries(projects);
const idx=all.findIndex(([key])=>key===slug);
const prev=all[(idx-1+all.length)%all.length];
const next=all[(idx+1)%all.length];
mount.innerHTML=`
<section class="detail-hero shell">
  <a class="back-link" href="/#work">← Selected projects</a>
  <div class="detail-banner">
    <div>
      <div class="detail-kicker">${esc(project.company)} · ${esc(project.category)}</div>
      <h1>${esc(project.name)}</h1>
      <p class="detail-subtitle">${esc(project.subtitle)}</p>
    </div>
    <aside class="detail-metric"><strong>${esc(project.metric)}</strong><span>${esc(project.metricCaption)}</span><p>${esc(project.outcome)}</p></aside>
  </div>
  <nav class="detail-links" aria-label="On this page">
    <a href="#overview">Overview</a><a href="#examples">Examples</a>
    <a href="#verification">Grading</a><a href="#evidence">Evidence</a>
  </nav>
</section>
<section id="overview" class="detail-section shell">
  <div class="detail-section-head"><h2>Overview</h2></div>
  <div class="detail-intro"><p>${esc(project.intro)}</p><div class="detail-tags">${project.stack.map(t=>'<span>'+esc(t)+'</span>').join("")}</div></div>
</section>
<section class="detail-section shell"><div class="detail-section-head"><h2>Technical focus</h2></div>
  <div class="detail-points">${project.focus.map((p,i)=>'<div class="detail-point"><span>'+String(i+1).padStart(2,"0")+'</span><p>'+esc(p)+'</p></div>').join("")}</div>
</section>
<section id="examples" class="detail-section detail-examples-wrap"><div class="shell">
  <div class="detail-section-head"><h2>Project examples</h2><p>These examples summarize the work without sharing private code, data, or tests.</p></div>
  <div class="detail-examples">${examples}</div>
</div></section>
<section id="verification" class="detail-section shell"><div class="detail-section-head"><h2>Grading criteria</h2></div>
  <div class="detail-verifiers">${project.grader.map((g,i)=>'<div><b>'+String(i+1).padStart(2,"0")+'</b><p>'+esc(g)+'</p></div>').join("")}</div>
</section>
<section id="evidence" class="detail-section shell detail-integrity">
  <div><h2>Evidence and limits</h2></div>
  <div><p>${esc(project.evidence)}</p>
  <p>Local tests measure the reference implementation. Client approval is recorded separately. I used AI tools during parts of development and verification.</p></div>
</section>
<section class="detail-nav shell">
  <a href="/projects/${esc(prev[0])}.html"><span>← PREVIOUS PROJECT</span><strong>${esc(prev[1].name)}</strong></a>
  <a href="/projects/${esc(next[0])}.html"><span>NEXT PROJECT →</span><strong>${esc(next[1].name)}</strong></a>
</section>`;
}
