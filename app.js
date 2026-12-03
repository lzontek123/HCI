const demo = {
  metrics: [
    { label: "Open learning signals", value: "5", delta: "2 new this week", trend: "up" },
    { label: "Cases in progress", value: "5", delta: "3 actions due", trend: "neutral" },
    { label: "Evidence coverage", value: "91%", delta: "5 sources connected", trend: "down" },
    { label: "Actions on track", value: "75%", delta: "9 of 12 actions", trend: "down" }
  ],
  signals: [
    { id:"ED-24", title:"Evening ED flow", description:"Longer waits, communication feedback and safety reports move together.", priority:"Needs review", color:"#ee9265", status:"Needs review", source:"4 sources", date:"First seen 15 Oct" },
    { id:"DC-18", title:"Delayed discharge handover", description:"Discharge delays rise where pharmacy handover is completed after 16:00.", priority:"In progress", color:"#5aa7d4", status:"In progress", source:"3 sources", date:"First seen 08 Oct" },
    { id:"OP-11", title:"Outpatient appointment changes", description:"A rise in short-notice changes aligns with lower patient communication scores.", priority:"Needs review", color:"#dc7187", status:"Needs review", source:"3 sources", date:"First seen 22 Oct" },
    { id:"DG-07", title:"Diagnostic-result communication", description:"Patients report uncertainty after outpatient imaging results are available.", priority:"Needs review", color:"#8068bc", status:"Needs review", source:"3 sources", date:"First seen 19 Oct" },
    { id:"MW-03", title:"Medical ward night interruptions", description:"Repeated overnight calls align with lower rest scores and delayed morning observations.", priority:"In progress", color:"#4c9c95", status:"In progress", source:"4 sources", date:"First seen 05 Oct" }
  ],
  cases: [
    { id:"ED-24", title:"Evening ED flow — October pattern", status:"In progress", owner:"Laura Martinez", area:"Emergency Department · evening shifts", confidence:"4 connected sources", purpose:"Understand the contributing conditions behind a linked evening-flow pattern and test a communication-and-flow intervention.", evidence:["Median evening wait time rose 31% between 15–25 October.","Feedback tagged ‘communication’ rose from 8% to 23%.","Six safety reports were filed during the same evening shifts.","Actual staffing was below plan on 8 of the 11 affected evening shifts."], hypotheses:["Peak occupancy leaves no clear owner for proactive patient updates.","Staffing gaps reduce capacity to move patients from triage to treatment areas.","The waiting-area environment amplifies distress when delays are not explained."], actions:["Test a visible 30-minute update cadence for waiting patients.","Assign an evening flow coordinator for the next four weeks."], note:"This case describes a pattern requiring inquiry. It does not identify a single cause or assign individual blame." },
    { id:"DC-18", title:"Delayed discharge handover", status:"In progress", owner:"Chris Wong", area:"Medical wards A & B · weekday afternoons", confidence:"3 connected sources", purpose:"Map the conditions that delay medication reconciliation and discharge handover after 16:00.", evidence:["18 late discharges in October were linked to medication reconciliation.","Two wards account for 72% of identified delays.","Patient feedback shows frustration with changing discharge times.","The pattern occurs most often when the discharge plan is not recorded before 11:00."], hypotheses:["Pharmacy cut-off times are not visible in the discharge-planning workflow.","Teams lack a shared early-day view of patients likely to leave."], actions:["Run a 09:00 discharge readiness huddle on pilot wards.","Add a pharmacy escalation flag to the daily discharge list."], note:"This case is under review by Quality, Pharmacy and Ward Operations." },
    { id:"OP-11", title:"Outpatient appointment changes", status:"Needs review", owner:"Sofia Green", area:"Outpatient services · all clinics", confidence:"3 connected sources", purpose:"Understand why short-notice appointment changes are associated with lower communication scores.", evidence:["Short-notice changes increased 22% in the final ten days of October.","Feedback mentioning ‘notice’ or ‘rescheduling’ doubled in the same period.","Three clinics account for 68% of the observed change."], hypotheses:["Schedule changes are not consistently reaching the reminder service.","There is no shared escalation route for appointments changed within 48 hours."], actions:["Validate the reminder-service hand-off with the three pilot clinics."], note:"This signal is awaiting a joint review by Operations and Patient Experience." },
    { id:"DG-07", title:"Diagnostic-result communication", status:"Needs review", owner:"Jordan Bell", area:"Imaging services · outpatient pathway", confidence:"3 connected sources", purpose:"Review the gap between a result becoming available and the patient receiving a clear next-step communication.", evidence:["Comments about waiting for imaging results rose from 6 to 18 in October.","The longest communication gap appears in outpatient MRI pathways.","No matching rise appears in report-turnaround time, suggesting a hand-off question."], hypotheses:["Result availability does not automatically trigger an accountable communication task.","Patients do not receive a clear expected-results timeframe at appointment close."], actions:["Map the result-to-patient communication pathway with Imaging and Outpatients."], note:"The case concerns process communication, not interpretation of clinical results." },
    { id:"MW-03", title:"Medical ward night interruptions", status:"In progress", owner:"Maya Reed", area:"Medical Ward 4 · night shifts", confidence:"4 connected sources", purpose:"Explore the operational conditions associated with frequent overnight interruptions and delayed morning observations.", evidence:["Night-call volume increased 28% compared with the first week of October.","Rest feedback scores fell during the same four-night pattern.","Morning observation completion was delayed on 5 affected days.","Staffing was at or below plan on each of those shifts."], hypotheses:["Tasks that can be planned before evening handover are being generated overnight.","The ward lacks a shared visibility of competing overnight priorities."], actions:["Review the night-task list with the ward team and test a pre-handover checklist."], note:"This case is a team learning review and is not an assessment of individual staff performance." }
  ],
  actions: [
    ["Introduce 30-minute waiting-room updates", "Evening ED flow", "N. Patel", "07 Nov", "In progress"],
    ["Pilot evening flow coordinator", "Evening ED flow", "C. Wong", "10 Nov", "Planned"],
    ["Run 09:00 discharge readiness huddle", "Delayed discharge handover", "M. Reed", "05 Nov", "In progress"],
    ["Confirm pharmacy escalation pathway", "Delayed discharge handover", "A. Khan", "31 Oct", "Blocked"],
    ["Review patient communication script", "Evening ED flow", "L. Martinez", "12 Nov", "Planned"],
    ["Validate reminder-service hand-off", "Outpatient appointment changes", "S. Green", "14 Nov", "Planned"],
    ["Map result-to-patient pathway", "Diagnostic-result communication", "J. Bell", "15 Nov", "Planned"],
    ["Test pre-handover checklist", "Medical ward night interruptions", "M. Reed", "08 Nov", "In progress"]
  ],
  sources: [
    { name:"Operational shift metrics", records:"93 shift records", refresh:"Weekly CSV", fields:"shift, occupancy, wait time, boarding time", health:"Healthy" },
    { name:"Safety incident reports", records:"32 reports", refresh:"Weekly CSV", fields:"time, area, category, harm level", health:"Healthy" },
    { name:"Patient feedback", records:"126 responses", refresh:"Monthly CSV", fields:"channel, rating, theme, comment", health:"Review needed" },
    { name:"Workforce observations", records:"93 shift records", refresh:"Weekly CSV", fields:"staffing ratio, workload, safety concern", health:"Healthy" },
    { name:"Appointment operations", records:"218 schedule events", refresh:"Weekly CSV", fields:"clinic, change type, notice period, channel", health:"Healthy" }
  ]
};

const state = { activeCase: "ED-24" };
const byId = (id) => document.getElementById(id);

function renderMetrics() {
  byId("metric-grid").innerHTML = demo.metrics.map(m => `<article class="metric"><div class="metric-top"><span>${m.label}</span><span>···</span></div><b>${m.value}</b><span class="delta ${m.trend}">${m.trend === "up" ? "↑" : m.trend === "down" ? "↓" : "—"} ${m.delta}</span></article>`).join("");
}
function renderSignals() {
  byId("signal-list").innerHTML = demo.signals.map(s => `<article class="signal-row"><i class="signal-dot" style="background:${s.color}"></i><div><h3>${s.title}</h3><p>${s.description}</p></div><button data-open-case="${s.id}" aria-label="Open ${s.title}">→</button></article>`).join("");
  byId("signals-board").innerHTML = demo.signals.map(s => `<article class="signal-card"><span class="tag" style="background:${s.color}22;color:${s.color}">${s.priority}</span><h3>${s.title}</h3><p>${s.description}</p><button class="text-button" data-open-case="${s.id}">Review signal <span>→</span></button><div class="card-meta"><span>${s.source}</span><span>${s.date}</span></div></article>`).join("");
}
function chartPath(points, width, height) { return points.map((p, i) => `${i ? "L" : "M"}${(i * width/(points.length-1)).toFixed(1)},${(height - p*height).toFixed(1)}`).join(" "); }
function renderChart() {
  const wait = [.26,.31,.28,.34,.33,.37,.35,.43,.46,.52,.71,.74,.78,.81,.7,.76,.67,.61,.57,.52,.45];
  const feedback = [.19,.18,.23,.22,.25,.25,.28,.3,.31,.42,.56,.62,.6,.64,.56,.58,.51,.48,.37,.34,.3];
  const safety = [.13,.16,.15,.17,.16,.2,.18,.2,.22,.28,.44,.53,.49,.58,.45,.48,.37,.35,.29,.25,.22];
  const svg = `<svg viewBox="0 0 500 170" preserveAspectRatio="none"><rect x="230" width="145" height="170" fill="#fdf1e9" opacity=".8"/><path d="${chartPath(wait,500,150)}" fill="none" stroke="#ee9265" stroke-width="3" stroke-linecap="round"/><path d="${chartPath(feedback,500,150)}" fill="none" stroke="#5aa7d4" stroke-width="2" stroke-linecap="round"/><path d="${chartPath(safety,500,150)}" fill="none" stroke="#dc7187" stroke-width="2" stroke-linecap="round"/><text x="238" y="15" fill="#a86842" font-size="9" font-family="DM Mono">REVIEW WINDOW</text></svg>`;
  byId("chart").innerHTML = svg;
}
function statusClass(status) { return status === "In progress" ? "progress" : status === "Blocked" ? "blocked" : "planned"; }
function renderCases() {
  byId("case-list").innerHTML = demo.cases.map(c => `<button class="case-card ${state.activeCase === c.id ? "active" : ""}" data-case-id="${c.id}"><span class="status ${statusClass(c.status)}">${c.status}</span><h3>${c.title}</h3><p>${c.area}</p><small>Owner · ${c.owner}</small></button>`).join("");
  const c = demo.cases.find(x => x.id === state.activeCase) || demo.cases[0];
  byId("case-detail").innerHTML = `<div class="case-detail-header"><div><p class="eyebrow">LEARNING CASE · ${c.status.toUpperCase()}</p><h2>${c.title}</h2><p>${c.purpose}</p></div><span class="status ${statusClass(c.status)}">${c.status}</span></div><div class="case-meta"><span>⌖ ${c.area}</span><span>◫ ${c.confidence}</span><span>◉ Review: 07 Nov</span></div><div class="case-detail-grid"><section class="case-section evidence"><p class="eyebrow">WHAT WE OBSERVED</p><h3>Evidence across sources</h3><ul>${c.evidence.map(e => `<li>${e}</li>`).join("")}</ul></section><section class="case-section conditions"><p class="eyebrow">WHAT TO EXPLORE</p><h3>Possible contributing conditions</h3><ul>${c.hypotheses.map(h => `<li>${h}</li>`).join("")}</ul></section></div><div class="evidence-strip"><b>Interpretation boundary</b>${c.note}</div><div class="case-detail-grid"><section class="case-section actions"><p class="eyebrow">IMPROVEMENT PLAN</p><h3>Actions being tested</h3><ul>${c.actions.map(a => `<li>${a}</li>`).join("")}</ul></section><section class="case-section accountability"><p class="eyebrow">ACCOUNTABILITY</p><h3>Review ownership</h3><ul><li>Case owner: ${c.owner}</li><li>Next review: 07 November</li><li>Outcome: reduce unresolved system friction</li></ul></section></div>`;
}
function renderActions() { byId("action-table").innerHTML = demo.actions.map(a => `<tr><td>${a[0]}</td><td>${a[1]}</td><td>${a[2]}</td><td>${a[3]}</td><td><span class="status ${statusClass(a[4])}">${a[4]}</span></td></tr>`).join(""); }
function renderSources() { byId("data-sources").innerHTML = demo.sources.map(s => `<article class="data-source"><div class="source-heading"><h3>${s.name}</h3><span>${s.health}</span></div><p>${s.fields}</p><div class="source-meta"><span>${s.records}</span><span>${s.refresh}</span></div></article>`).join(""); }
function setView(view) {
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === view));
  document.querySelectorAll(".nav-link").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  const title = { dashboard:"Good morning, Laura.", signals:"Signals", cases:"Learning cases", actions:"Action tracker", data:"Data health" }[view];
  byId("page-title").textContent = title; window.scrollTo({ top:0, behavior:"smooth" });
}
function openCase(id) { if (demo.cases.some(c => c.id === id)) { state.activeCase = id; renderCases(); setView("cases"); } else { byId("case-modal").showModal(); } }
function handleUpload(event) {
  const file = event.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => { const lines = String(reader.result).trim().split(/\r?\n/); const headers = (lines[0] || "").split(",").map(x => x.trim()); byId("upload-result").textContent = `Checked locally: ${file.name}\n${Math.max(lines.length - 1, 0)} data rows · ${headers.length} columns\nFields: ${headers.join(", ")}\n\nReady for mapping. Nothing was uploaded to a server.`; };
  reader.readAsText(file);
}
document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-view]"); if (nav) setView(nav.dataset.view);
  const viewTarget = event.target.closest("[data-view-target]"); if (viewTarget) setView(viewTarget.dataset.viewTarget);
  const open = event.target.closest("[data-open-case]"); if (open) openCase(open.dataset.openCase);
  const card = event.target.closest("[data-case-id]"); if (card) { state.activeCase = card.dataset.caseId; renderCases(); }
});
byId("new-case-button").addEventListener("click", () => byId("case-modal").showModal());
byId("principles-button").addEventListener("click", () => byId("principles-modal").showModal());
byId("csv-upload").addEventListener("change", handleUpload);
renderMetrics(); renderSignals(); renderChart(); renderCases(); renderActions(); renderSources();
