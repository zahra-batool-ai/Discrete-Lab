const topics = {
logic:{title:"Logic & reasoning",icon:"∧",formula:"p ∧ q",label:"PROPOSITION",desc:"Logic gives us a formal way to describe statements and decide whether a conclusion follows from given conditions.",formulaText:"“p AND q” is true only when both statements are true.",why:"AI systems use logical conditions to check rules, validate decisions and control what happens next."},
predicates:{title:"Predicates & quantifiers",icon:"∀",formula:"∀x P(x)",label:"UNIVERSAL QUANTIFIER",desc:"A predicate is a statement whose truth depends on a variable. Quantifiers tell us whether it applies to every element or at least one element.",formulaText:"For every x in the domain, P(x) is true.",why:"Eligibility rules can be expressed as predicates, such as checking whether every required condition is satisfied."},
proofs:{title:"Inference & proofs",icon:"∴",formula:"p → q",label:"IMPLICATION",desc:"A proof is a logical argument that demonstrates why a mathematical statement must be true under stated assumptions.",formulaText:"If p is true and p implies q, then q follows.",why:"Formal reasoning helps verify algorithms and justify why a system's rules produce valid results."},
sets:{title:"Sets & Venn diagrams",icon:"∩",formula:"A ∩ B",label:"INTERSECTION",desc:"A set is a well-defined collection of distinct objects. Set operations combine or compare collections.",formulaText:"The intersection contains elements that belong to both A and B.",why:"Databases, search filters and admission systems use set operations to select records that satisfy multiple conditions."},
relations:{title:"Relations & partial orders",icon:"↔",formula:"R ⊆ A × B",label:"RELATION",desc:"A relation describes which elements are connected or associated with one another. A partial order adds properties such as reflexivity, antisymmetry and transitivity.",formulaText:"A relation is a subset of the Cartesian product A × B.",why:"Relations model student-course enrolments, task dependencies and links between data entities."},
functions:{title:"Functions & mappings",icon:"ƒ",formula:"f : A → B",label:"FUNCTION",desc:"A function maps every element of a domain to exactly one element of a codomain.",formulaText:"Each input has one well-defined output.",why:"An AI pipeline can map input features to a prediction, while software functions map identifiers to records."},
sequences:{title:"Sequences & recurrences",icon:"aₙ",formula:"aₙ = aₙ₋₁ + aₙ₋₂",label:"RECURRENCE",desc:"A sequence is an ordered list of values. A recurrence defines later terms using earlier terms.",formulaText:"The Fibonacci sequence begins 0, 1, 1, 2, 3, 5, 8…",why:"Recurrences appear in algorithm analysis, dynamic programming and models that evolve step by step."},
number:{title:"Number theory",icon:"mod",formula:"a ≡ b (mod n)",label:"MODULAR ARITHMETIC",desc:"Number theory studies integers and their properties. Modular arithmetic focuses on remainders after division.",formulaText:"a and b are congruent modulo n when n divides their difference.",why:"Modular arithmetic is central to cryptography, checksums and cyclic scheduling."},
counting:{title:"Counting & combinatorics",icon:"n!",formula:"P(n,r) = n!/(n-r)!",label:"PERMUTATIONS",desc:"Combinatorics counts possible arrangements and selections without listing every possibility.",formulaText:"Permutations count ordered selections of r objects from n distinct objects.",why:"Counting helps estimate search spaces, analyze password strength and plan resource allocation."},
algorithms:{title:"Algorithms & growth",icon:"O(n)",formula:"O(n log n)",label:"TIME COMPLEXITY",desc:"An algorithm is a finite sequence of steps for solving a problem. Complexity describes how resource use grows with input size.",formulaText:"O(n log n) grows more slowly than O(n²) for large n.",why:"AI and data systems depend on algorithms that process information within practical time and memory limits."},
search:{title:"Searching algorithms",icon:"⌕",formula:"O(log n)",label:"BINARY SEARCH",desc:"Searching algorithms locate a target item. Binary search repeatedly halves a sorted search range.",formulaText:"Binary search takes logarithmic time on sorted data.",why:"Search is used in databases, indexes and retrieval systems that need to find information efficiently."},
sorting:{title:"Sorting algorithms",icon:"↕",formula:"n log n",label:"SORTING",desc:"Sorting arranges data into a defined order. Different algorithms trade off speed, memory and simplicity.",formulaText:"Merge sort has O(n log n) time complexity in its standard cases.",why:"Sorted data supports efficient searching, ranking, reporting and preparation for machine-learning workflows."},
graphs:{title:"Graph models & coloring",icon:"G",formula:"G = (V, E)",label:"GRAPH",desc:"A graph consists of vertices and edges. It models objects and the connections or conflicts between them.",formulaText:"Graph coloring assigns colors to vertices so adjacent vertices receive different colors.",why:"Graph coloring can model timetable conflicts, while graph traversal helps analyze networks and routes."},
trees:{title:"Trees & traversals",icon:"⑂",formula:"|E| = |V| − 1",label:"TREE PROPERTY",desc:"A tree is a connected graph with no cycles. Traversals visit its nodes in a systematic order.",formulaText:"A finite tree with n vertices has exactly n − 1 edges.",why:"Trees organize file systems, decision processes, search structures and hierarchical data."}
};
const topicList=document.getElementById("topicList"), topicDetail=document.getElementById("topicDetail");
const quickAnswers={
logic:"Logic describes whether statements and combined conditions are true or false. It helps systems make decisions from clear rules.",
predicates:"Predicates describe properties of objects, while quantifiers tell us whether a property applies to every object or at least one.",
proofs:"Proofs explain why a mathematical statement must be true, using definitions, assumptions and valid logical steps.",
sets:"Set theory describes collections of distinct objects and how those collections overlap, combine or differ.",
relations:"Relations describe connections between elements, such as which students are enrolled in which courses.",
functions:"Functions describe precise input-to-output mappings where every input has exactly one output.",
sequences:"Sequences describe ordered patterns of values, and recurrences explain how later values depend on earlier ones.",
number:"Number theory describes integer properties, divisibility and remainders, including modular arithmetic.",
counting:"Combinatorics describes how to count possible selections and arrangements without listing every possibility.",
algorithms:"Algorithms describe finite, step-by-step methods for solving problems and allow us to analyze efficiency.",
search:"Searching algorithms describe how to locate a target value in a collection of data.",
sorting:"Sorting algorithms describe how to arrange data into a chosen order, such as ascending or descending.",
graphs:"Graph theory describes objects and the connections between them, such as devices in a network or timetable conflicts.",
trees:"Trees describe hierarchical structures with connected nodes and no cycles, such as folders or decision paths."
};
topicList.addEventListener("click",e=>{const btn=e.target.closest("[data-topic]");if(!btn)return;document.querySelectorAll(".topic-button").forEach(b=>b.classList.toggle("active",b===btn));const key=btn.dataset.topic,t=topics[key];topicDetail.innerHTML=`<div class="topic-detail-top"><span class="tag">FOUNDATION / ${btn.querySelector("span").textContent}</span><span class="topic-icon">${t.icon}</span></div><h3>${t.title}</h3><p>${t.desc}</p><div class="formula-panel"><span>${t.label}</span><strong>${t.formula}</strong><small>${t.formulaText}</small></div><div class="mini-lab"><div><b>Quick concept check</b><small>What does this mathematical idea help us describe?</small><p class="quick-answer" id="quickAnswer" hidden>${quickAnswers[key]||t.why}</p></div><button class="quick-explore" id="quickExplore" type="button" aria-expanded="false">EXPLORE <span>↗</span></button></div><div class="topic-application"><span>WHY IT MATTERS</span><p>${t.why}</p></div>`;});
topicDetail.addEventListener("click",e=>{const button=e.target.closest("#quickExplore");if(!button)return;const answer=topicDetail.querySelector("#quickAnswer"),shown=button.getAttribute("aria-expanded")==="true";answer.hidden=shown;button.setAttribute("aria-expanded",String(!shown));button.innerHTML=shown?'EXPLORE <span>↗</span>':'HIDE ANSWER <span>↑</span>';});
function updateLogic(){const p=document.getElementById("logicP").value==="true",q=document.getElementById("logicQ").value==="true",r=document.getElementById("logicResult");r.textContent=p&&q?"TRUE":"FALSE";r.style.background=p&&q?"#e0f1ec":"#f7e9e7";r.style.color=p&&q?"#27785e":"#a14d46"}
document.getElementById("logicP").addEventListener("change",updateLogic);document.getElementById("logicQ").addEventListener("change",updateLogic);

const appData={
admission:{eyebrow:"CASE STUDY 01 · SETS + LOGIC + FUNCTIONS",title:"How does a university check admission eligibility?",desc:"A university receives applications from many students. It needs to organize applicants, check requirements and assign eligible students to available programs.",chips:["Sets","Set intersection","Predicates","Functions"],question:"Which applicants satisfy all admission conditions for the selected program?",caption:"Illustrative data only. Real admission rules may include additional criteria such as subject requirements, quotas and seat availability."},
recommendation:{eyebrow:"CASE STUDY 02 · SETS + RELATIONS + FUNCTIONS",title:"How can a recommendation system find relevant items?",desc:"A recommendation system compares a user's interests with available items, then uses relationships and ranking logic to produce a relevant shortlist.",chips:["Sets","Relations","Functions","Ranking"],question:"Which items belong to the user's interest set and match the chosen criteria?",caption:"Simplified recommendation model. Real AI recommenders may learn patterns from user-item interactions and use ranking models."},
network:{eyebrow:"CASE STUDY 03 · GRAPH THEORY + ALGORITHMS",title:"How does a network find a path between devices?",desc:"A computer network can be represented as devices connected by communication links. Graph algorithms can check whether a route exists.",chips:["Vertices","Edges","Connectivity","BFS"],question:"Can Device A reach Device F through the available connections?",caption:"A simplified network graph. Real networks also consider link failures, bandwidth, latency and routing policies."}
};
document.getElementById("applicationTabs").addEventListener("click",e=>{const b=e.target.closest("[data-app]");if(!b)return;document.querySelectorAll(".app-tab").forEach(x=>x.classList.toggle("active",x===b));const d=appData[b.dataset.app];document.getElementById("appEyebrow").textContent=d.eyebrow;document.getElementById("appTitle").textContent=d.title;document.getElementById("appDescription").textContent=d.desc;document.getElementById("conceptChips").innerHTML=d.chips.map(x=>`<span>${x}</span>`).join("");document.querySelector("#appQuestion p").textContent=d.question;document.getElementById("modelCaption").textContent=d.caption;const model=document.getElementById("admissionModel"),controls=document.getElementById("admissionControls");if(b.dataset.app==="admission"){model.innerHTML=`<div class="set-row"><div class="set-card set-a"><span>SET A</span><b>Applicants</b><strong>{Ali, Sara, Hamza, Noor, Zain}</strong></div><div class="set-card set-b"><span>SET B</span><b>Minimum marks met</b><strong>{Ali, Sara, Noor, Zain}</strong></div><div class="set-card set-c"><span>SET C</span><b>Test passed</b><strong>{Ali, Hamza, Noor}</strong></div></div><div class="set-operation"><span class="operation-line"></span><div class="operation-symbol">A ∩ B ∩ C</div><span class="operation-line"></span></div><div class="eligible-result"><div><span>INTERSECTION / ELIGIBLE SET</span><strong id="eligibleSet">{Ali, Noor}</strong><small>Only students in every required set qualify in this example.</small></div><div class="result-count"><b id="eligibleCount">02</b><small>eligible</small></div></div><div class="model-steps"><div class="model-step done"><i>1</i><span>Collect student data</span></div><div class="model-step done"><i>2</i><span>Build requirement sets</span></div><div class="model-step done"><i>3</i><span>Apply intersection</span></div><div class="model-step"><i>4</i><span>Return eligible students</span></div></div>`;controls.classList.remove("hidden");updateAdmission();}else{controls.classList.add("hidden");if(b.dataset.app==="recommendation"){model.innerHTML=`<div class="set-row"><div class="set-card set-a"><span>USER INTERESTS</span><b>Set U</b><strong>{AI, Robotics, Python, Data}</strong></div><div class="set-card set-b"><span>ITEM TAGS</span><b>Set I</b><strong>{AI, Python, Web, Design}</strong></div><div class="set-card set-c"><span>RELATED ITEMS</span><b>Set R</b><strong>{ML course, Python lab}</strong></div></div><div class="set-operation"><span class="operation-line"></span><div class="operation-symbol">U ∩ I</div><span class="operation-line"></span></div><div class="eligible-result"><div><span>COMMON INTERESTS</span><strong>{AI, Python}</strong><small>Matching tags can help filter candidate items before ranking.</small></div><div class="result-count"><b>02</b><small>matches</small></div></div><div class="model-steps"><div class="model-step done"><i>1</i><span>User profile</span></div><div class="model-step done"><i>2</i><span>Item features</span></div><div class="model-step done"><i>3</i><span>Find matches</span></div><div class="model-step"><i>4</i><span>Rank results</span></div></div>`;}else{model.innerHTML=`<div class="set-row"><div class="set-card set-a"><span>VERTICES</span><b>Devices</b><strong>{A, B, C, D, E, F}</strong></div><div class="set-card set-b"><span>EDGES</span><b>Connections</b><strong>{AB, AC, BD, CE, DE, EF}</strong></div><div class="set-card set-c"><span>ALGORITHM</span><b>BFS</b><strong>Explore neighbours level by level.</strong></div></div><div class="set-operation"><span class="operation-line"></span><div class="operation-symbol">G = (V, E)</div><span class="operation-line"></span></div><div class="eligible-result"><div><span>EXAMPLE PATH</span><strong>A → C → E → F</strong><small>A path exists between Device A and Device F.</small></div><div class="result-count"><b>3</b><small>links</small></div></div><div class="model-steps"><div class="model-step done"><i>1</i><span>Represent devices</span></div><div class="model-step done"><i>2</i><span>Add connections</span></div><div class="model-step done"><i>3</i><span>Run BFS</span></div><div class="model-step"><i>4</i><span>Show path</span></div></div>`;}}});
function updateAdmission(){const passed=[...document.querySelectorAll("[data-student]")].filter(x=>x.checked).map(x=>x.dataset.student);const marks=["Ali","Sara","Noor","Zain"];const eligible=passed.filter(x=>marks.includes(x));const text=eligible.length?eligible.join(", "):"No eligible applicants";const strong=document.getElementById("eligibleSet"),count=document.getElementById("eligibleCount");if(strong)strong.textContent=eligible.length?`{${eligible.join(", ")}}`:"∅";if(count)count.textContent=String(eligible.length).padStart(2,"0");document.getElementById("admissionOutput").textContent=text;}
document.getElementById("studentToggles").addEventListener("change",updateAdmission);

const sampleCourses=`Discrete Structures | Dr. Ahmed
Programming Fundamentals | Ms. Sana
Introduction to AI | Dr. Bilal
Calculus | Ms. Hira
Communication Skills | Mr. Usman
Computer Fundamentals | Dr. Ahmed`;
const courseInput=document.getElementById("courseInput"),roomInput=document.getElementById("roomInput"),dayInput=document.getElementById("dayInput"),slotInput=document.getElementById("slotInput");
function parseList(v){return v.split(",").map(x=>x.trim()).filter(Boolean)}
function generateSchedule(){
  const err=document.getElementById("timetableError");err.textContent="";
  const courses=courseInput.value.split(/\n/).map(x=>x.trim()).filter(Boolean).map((line,i)=>{const parts=line.split("|").map(x=>x.trim());return{id:i,name:parts[0],teacher:parts[1]||""}});
  const rooms=parseList(roomInput.value),days=parseList(dayInput.value),slots=parseList(slotInput.value);
  if(!courses.length||!rooms.length||!days.length||!slots.length){err.textContent="Please enter at least one course, room, day and time slot.";return;}
  if(courses.some(c=>!c.name||!c.teacher)){err.textContent="Each course line needs both a course name and teacher, separated by |.";return;}
  if(courses.length>24){err.textContent="For this browser-based demonstration, enter no more than 24 courses at once.";return;}
  if(new Set(courses.map(c=>c.name.toLowerCase())).size!==courses.length){err.textContent="Course names must be unique so each class can be identified clearly.";return;}
  const periods=days.flatMap(day=>slots.map(slot=>({day,slot,key:`${day}|${slot}`})));
  const capacity=periods.length*rooms.length;
  if(courses.length>capacity){err.textContent=`There are ${courses.length} courses but only ${capacity} room/time combinations. Add more rooms, days or time slots.`;return;}

  // Conflict graph: each course is a vertex; an edge joins courses taught
  // by the same teacher. Adjacent vertices must receive different time colors.
  const adj=courses.map(()=>new Set());
  for(let i=0;i<courses.length;i++)for(let j=i+1;j<courses.length;j++){
    if(courses[i].teacher.toLowerCase()===courses[j].teacher.toLowerCase()){adj[i].add(j);adj[j].add(i);}
  }
  const color=Array(courses.length).fill(-1),colorLoad=Array(periods.length).fill(0),limit=100000;let visits=0;
  function chooseVertex(){
    let best=-1,bestSat=-1,bestDegree=-1;
    for(let v=0;v<courses.length;v++)if(color[v]===-1){
      const sat=new Set([...adj[v]].map(n=>color[n]).filter(c=>c!==-1)).size;
      if(sat>bestSat||(sat===bestSat&&adj[v].size>bestDegree)){best=v;bestSat=sat;bestDegree=adj[v].size;}
    }
    return best;
  }
  function solve(usedColors){
    if(color.every(c=>c!==-1))return true;
    if(++visits>limit)return false;
    const v=chooseVertex(),forbidden=new Set([...adj[v]].map(n=>color[n]).filter(c=>c!==-1));
    // Try existing colors first, then introduce the next unused color.
    const maxTry=Math.min(periods.length,usedColors+1);
    for(let c=0;c<maxTry;c++){
      if(c>=usedColors&&c!==usedColors)continue;
      if(forbidden.has(c)||colorLoad[c]>=rooms.length)continue;
      color[v]=c;colorLoad[c]++;
      if(solve(Math.max(usedColors,c+1)))return true;
      color[v]=-1;colorLoad[c]--;
    }
    return false;
  }
  if(!solve(0)){
    err.textContent=visits>limit?"The search reached its safety limit. Try fewer courses or more available periods.":"No valid timetable was found with these teacher, room and time constraints. Add more days, time slots or rooms.";
    document.getElementById("timetableResult").classList.add("hidden");document.getElementById("emptyState").classList.remove("hidden");return;
  }
  const roomIndex=Array(periods.length).fill(0);
  const assigned=courses.map((course,i)=>{const c=color[i],period=periods[c],room=rooms[roomIndex[c]++];return{...course,...period,room,color:c+1};});
  assigned.sort((a,b)=>a.color-b.color||a.name.localeCompare(b.name));
  const tbody=document.getElementById("scheduleBody");
  tbody.innerHTML=assigned.map(x=>`<tr><td>${escapeHTML(x.day)}<br><span style="color:#8494a2">${escapeHTML(x.slot)}</span></td><td>${escapeHTML(x.name)}</td><td>${escapeHTML(x.teacher)}</td><td>${escapeHTML(x.room)}</td></tr>`).join("");
  document.getElementById("scheduledCount").textContent=assigned.length;document.getElementById("conflictCount").textContent=0;document.getElementById("openCount").textContent=capacity-assigned.length;
  document.getElementById("scheduleNote").textContent=`All ${assigned.length} courses were assigned. Courses sharing a teacher received different time slots; courses in the same time slot received different rooms. The conflict graph used ${adj.reduce((n,a)=>n+a.size,0)/2} edge(s) and ${new Set(color).size} time color(s).`;
  document.getElementById("emptyState").classList.add("hidden");document.getElementById("timetableResult").classList.remove("hidden");document.getElementById("outputLabel").textContent="GRAPH COLORING COMPLETE";window.generatedSchedule=assigned;
  const graphHost=document.getElementById("timetableGraph");
  if(graphHost){
    const n=courses.length,w=760,h= Math.max(190,Math.ceil(n/6)*145),cx=w/2,cy=h/2,rx=Math.min(300,w*.42),ry=Math.max(65,h*.36);
    const pos=courses.map((course,i)=>({x:cx+rx*Math.cos(2*Math.PI*i/n-Math.PI/2),y:cy+ry*Math.sin(2*Math.PI*i/n-Math.PI/2)}));
    const edges=[];adj.forEach((set,i)=>set.forEach(j=>{if(j>i)edges.push(`<line x1="${pos[i].x}" y1="${pos[i].y}" x2="${pos[j].x}" y2="${pos[j].y}" class="timetable-conflict-edge"/>`);}));
    const palette=["#63e4e9","#9b8cff","#f0b86b","#7dd3a7","#ef8fa8","#83b8ff","#c4a1e8","#b8d56a"];
    const nodes=courses.map((course,i)=>`<g><circle cx="${pos[i].x}" cy="${pos[i].y}" r="23" fill="${palette[color[i]%palette.length]}" class="timetable-color-node"/><text x="${pos[i].x}" y="${pos[i].y+4}" text-anchor="middle">C${i+1}</text><title>${escapeHTML(course.name)} — ${escapeHTML(course.teacher)} — ${escapeHTML(periods[color[i]].day)} ${escapeHTML(periods[color[i]].slot)}</title></g>`).join("");
    graphHost.innerHTML=`<div class="timetable-graph-heading"><b>Generated conflict graph</b><span>${adj.reduce((n,a)=>n+a.size,0)/2} conflict edges · ${new Set(color).size} time colors</span></div><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Conflict graph. Courses with the same teacher are connected and assigned different time colors.">${edges.join("")}${nodes}</svg><p>Each circle is a course. An edge means the courses share a teacher, so they cannot occupy the same time slot. Colors represent assigned time slots; rooms distinguish simultaneous non-conflicting courses.</p>`;
  }
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.getElementById("generateBtn").addEventListener("click",generateSchedule);
document.getElementById("resetBtn").addEventListener("click",()=>{courseInput.value=sampleCourses;roomInput.value="Lab 1, Room 101, Room 102";dayInput.value="Monday, Tuesday, Wednesday";slotInput.value="09:00–10:00, 10:00–11:00, 11:00–12:00";document.getElementById("timetableError").textContent="";document.getElementById("timetableResult").classList.add("hidden");document.getElementById("emptyState").classList.remove("hidden");document.getElementById("outputLabel").textContent="AWAITING INPUT";window.generatedSchedule=[];const graph=document.getElementById("timetableGraph");if(graph)graph.innerHTML='<div class="timetable-graph-empty">Generate a timetable to see its actual conflict graph and color assignments.</div>';});
document.getElementById("downloadBtn").addEventListener("click",()=>{const rows=window.generatedSchedule||[];const csv=[["Day","Time","Course","Teacher","Room"],...rows.map(x=>[x.day,x.slot,x.name,x.teacher,x.room])].map(row=>row.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="discretelab-timetable.csv";a.click();URL.revokeObjectURL(a.href)});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
// Underline the navigation link for the section currently in view.
const sectionLinks=[...document.querySelectorAll('#mainNav a[href^="#"]')];
const sectionObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){sectionLinks.forEach(link=>{const active=link.getAttribute('href')==='#'+entry.target.id;link.classList.toggle('active-section',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}});},{rootMargin:'-22% 0px -65% 0px',threshold:0});
sectionLinks.forEach(link=>{const section=document.querySelector(link.getAttribute('href'));if(section)sectionObserver.observe(section);});


/* DISCRETELAB COMPETITION UPGRADE — interactive mathematical laboratories */
(() => {
  const $ = id => document.getElementById(id);
  const values = s => s.split(",").map(x => x.trim()).filter(Boolean);
  const unique = a => [...new Set(a)];
  const showSet = a => `{${a.join(", ")}}`;
  const safe = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  // Lab navigation
  document.querySelectorAll(".lab-tab").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".lab-tab").forEach(x => x.classList.toggle("active", x === btn));
    document.querySelectorAll(".lab-panel").forEach(x => x.classList.toggle("active", x.dataset.panel === btn.dataset.lab));
  }));

  // Truth table: complete four-row table and current input evaluation.
  const truthOps = {
    AND:{symbol:"∧",fn:(a,b)=>a&&b,ex:"True only when both inputs are true."},
    OR:{symbol:"∨",fn:(a,b)=>a||b,ex:"True when at least one input is true."},
    XOR:{symbol:"⊕",fn:(a,b)=>a!==b,ex:"True when exactly one input is true."},
    IMPLIES:{symbol:"→",fn:(a,b)=>(!a)||b,ex:"False only when A is true and B is false."},
    BICOND:{symbol:"↔",fn:(a,b)=>a===b,ex:"True when both inputs have the same truth value."}
  };
  function renderTruth(){
    const op=truthOps[$("truthOperator").value], a=$("truthA").value==="true", b=$("truthB").value==="true";
    $("truthHeader").textContent=`A ${op.symbol} B`;
    $("truthResult").textContent=op.fn(a,b)?"TRUE":"FALSE";
    $("truthExplanation").textContent=op.ex;
    $("truthRows").innerHTML=[[true,true],[true,false],[false,true],[false,false]].map(([x,y])=>
      `<tr class="${x===a&&y===b?"selected-row":""}"><td>${x?"T":"F"}</td><td>${y?"T":"F"}</td><td><b>${op.fn(x,y)?"T":"F"}</b></td></tr>`
    ).join("");
  }
  ["truthOperator","truthA","truthB"].forEach(id=>$(id).addEventListener("change",renderTruth));
  renderTruth();

  // Finite set operations and Venn-style region labels.
  function renderSets(){
    const A=unique(values($("setAInput").value)), B=unique(values($("setBInput").value)), U=unique(values($("setUInput").value));
    const inter=A.filter(x=>B.includes(x)), onlyA=A.filter(x=>!B.includes(x)), onlyB=B.filter(x=>!A.includes(x));
    const op=$("setOperation").value;
    if(op==="complement"&&A.some(x=>!U.includes(x))){$("setResult").textContent="Invalid universal set";$("setExplanation").textContent="For a complement relative to U, every element of A must belong to U.";$("setVisual").classList.add("input-invalid");return;}
    $("setVisual").classList.remove("input-invalid");
    const result=op==="union"?unique([...A,...B]):op==="intersection"?inter:op==="difference"?onlyA:op==="symmetric"?[...onlyA,...onlyB]:U.filter(x=>!A.includes(x));
    $("vennOnlyA").textContent=onlyA.join(", ")||"∅"; $("vennOnlyB").textContent=onlyB.join(", ")||"∅";
    $("vennOverlap").textContent=inter.join(", ")||"∅";
    $("setResult").textContent=showSet(result);
    $("setExplanation").textContent=({union:"Elements that belong to A or B (or both).",intersection:"Elements common to A and B.",difference:"Elements in A that are not in B.",symmetric:"Elements in exactly one of the two sets.",complement:"Elements in the supplied universal set U that are not in A."})[op];
    $("setVisual").classList.toggle("complement-mode",op==="complement");
  }
  ["setAInput","setBInput","setUInput","setOperation"].forEach(id=>$(id).addEventListener("input",renderSets));
  renderSets();

  // Relation checker: compute each property directly from ordered pairs.
  function parsePairs(s){
    const pairs=[]; const re=/\(\s*([^,()]+)\s*,\s*([^,()]+)\s*\)/g; let m;
    while((m=re.exec(s))!==null) pairs.push([m[1].trim(),m[2].trim()]);
    if(!pairs.length && s.trim()) throw Error("Enter ordered pairs like (1,1), (1,2).");
    return pairs;
  }
  function checkRelation(){
    try{
      const S=unique(values($("relSet").value)), pairs=parsePairs($("relPairs").value);
      if(!S.length) throw Error("Enter at least one set element.");
      const outside=pairs.find(([a,b])=>!S.includes(a)||!S.includes(b));
      if(outside) throw Error(`Pair (${outside[0]}, ${outside[1]}) contains an element outside the declared set.`);
      const R=new Set(pairs.map(([a,b])=>`${a}→${b}`));
      const has=(a,b)=>R.has(`${a}→${b}`);
      const reflexive=S.every(a=>has(a,a));
      const symmetric=pairs.every(([a,b])=>has(b,a));
      const antisymmetric=pairs.every(([a,b])=>a===b||!has(b,a));
      const transitive=pairs.every(([a,b])=>pairs.filter(([x])=>x===b).every(([,c])=>has(a,c)));
      const items=[["Reflexive",reflexive,"Every (a,a) must be present."],["Symmetric",symmetric,"If (a,b) is present, (b,a) must also be present."],["Antisymmetric",antisymmetric,"Opposite pairs can occur only when a = b."],["Transitive",transitive,"If (a,b) and (b,c) are present, (a,c) must be present."]];
      $("relationResults").innerHTML=items.map(([n,v,d])=>`<div class="property-card"><span class="${v?"property-pass":"property-fail"}">${v?"PASS":"NOT SATISFIED"}</span><b>${n}</b><small>${d}</small></div>`).join("");
      $("relationStatus").textContent=`Checked ${pairs.length} ordered pair(s) over ${S.length} element(s).`;
    }catch(e){$("relationStatus").textContent=e.message;$("relationResults").innerHTML="";}
  }
  $("checkRelationBtn").addEventListener("click",checkRelation); checkRelation();

  // Graph parsing, SVG drawing, BFS/DFS, and shortest path for unweighted undirected graphs.
  function makeGraph(){
    const V=unique(values($("graphVertices").value)); if(!V.length) throw Error("Enter at least one vertex.");
    const adj=new Map(V.map(v=>[v,[]]));
    values($("graphEdges").value).forEach(edge=>{
      const p=edge.split("-").map(x=>x.trim()); if(p.length!==2||!adj.has(p[0])||!adj.has(p[1])) throw Error(`Invalid edge "${edge}". Use edges between listed vertices.`);
      if(!adj.get(p[0]).includes(p[1])) adj.get(p[0]).push(p[1]);
      if(!adj.get(p[1]).includes(p[0])) adj.get(p[1]).push(p[0]);
    });
    for(const a of adj.values()) a.sort(); return adj;
  }
  function traverse(adj,start,depth=false){
    if(!adj.has(start)) throw Error("Start vertex must be in the vertex list.");
    const order=[];
    if(!depth){
      const seen=new Set([start]), q=[start];
      while(q.length){const v=q.shift();order.push(v);for(const n of adj.get(v))if(!seen.has(n)){seen.add(n);q.push(n);}}
      return order;
    }
    // Mark vertices when popped; this avoids prematurely marking a vertex
    // reached through a later DFS branch.
    const seen=new Set(), stack=[start];
    while(stack.length){
      const v=stack.pop(); if(seen.has(v)) continue;
      seen.add(v); order.push(v);
      const ns=adj.get(v);
      for(let i=ns.length-1;i>=0;i--) if(!seen.has(ns[i])) stack.push(ns[i]);
    }
    return order;
  }
  function drawGraph(adj,highlight=[]){
    const V=[...adj.keys()], n=V.length, cx=300,cy=145,rx=220,ry=105;
    const pos=new Map(V.map((v,i)=>[v,[cx+rx*Math.cos(2*Math.PI*i/n-Math.PI/2),cy+ry*Math.sin(2*Math.PI*i/n-Math.PI/2)]]));
    const active=new Set(highlight), orderIndex=new Map(highlight.map((v,i)=>[v,i])), edges=[];
    V.forEach(v=>adj.get(v).forEach(w=>{if(V.indexOf(v)<V.indexOf(w)){const [x1,y1]=pos.get(v),[x2,y2]=pos.get(w);edges.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="graph-edge"/>`);}}));
    const nodes=V.map(v=>{const [x,y]=pos.get(v),delay=orderIndex.has(v)?orderIndex.get(v)*.13:0;return `<g><circle cx="${x}" cy="${y}" r="21" style="animation-delay:${delay}s" class="${active.has(v)?"graph-node-active":"graph-node"}"/><text x="${x}" y="${y+4}" text-anchor="middle">${safe(v)}</text></g>`;}).join("");
    $("graphCanvas").innerHTML=`<svg viewBox="0 0 600 290" role="img" aria-label="Undirected graph with ${V.length} vertices">${edges.join("")}${nodes}</svg>`;
  }
  function runGraph(mode){
    try{
      const adj=makeGraph(), start=$("graphStart").value.trim(), target=$("graphTarget").value.trim();
      if(mode==="path"){
        if(!adj.has(start)||!adj.has(target)) throw Error("Start and target must be listed vertices.");
        const parent=new Map([[start,null]]),q=[start];
        while(q.length){const v=q.shift();if(v===target)break;for(const w of adj.get(v))if(!parent.has(w)){parent.set(w,v);q.push(w);}}
        if(!parent.has(target)){ $("graphResult").textContent="No path found";$("graphExplanation").textContent=`${target} is not reachable from ${start}.`;drawGraph(adj,[]);return;}
        const path=[];for(let v=target;v!==null;v=parent.get(v))path.unshift(v);
        $("graphOutputLabel").textContent="SHORTEST PATH";$("graphResult").textContent=path.join(" → ");$("graphExplanation").textContent=`${path.length-1} edge(s). BFS returns a shortest path in an unweighted graph.`;drawGraph(adj,path);
      }else{
        const order=traverse(adj,start,mode==="dfs");$("graphOutputLabel").textContent=mode==="dfs"?"DEPTH-FIRST SEARCH":"BREADTH-FIRST SEARCH";$("graphResult").textContent=order.join(" → ");$("graphExplanation").textContent=`Visited ${order.length} of ${adj.size} vertices from ${start}. Unvisited vertices, if any, are in other components.`;drawGraph(adj,order);
      }
    }catch(e){$("graphResult").textContent="Input needs attention";$("graphExplanation").textContent=e.message;}
  }
  $("runBfsBtn").addEventListener("click",()=>runGraph("bfs"));$("runDfsBtn").addEventListener("click",()=>runGraph("dfs"));$("runPathBtn").addEventListener("click",()=>runGraph("path"));
  try{drawGraph(makeGraph(),[]);}catch(e){}

  // Binary search tree with SVG layout and exact traversal sequences.
  let treeRoot=null;
  function insertNode(root,v){if(!root)return {v,left:null,right:null};if(v===root.v)return root;if(v<root.v)root.left=insertNode(root.left,v);else root.right=insertNode(root.right,v);return root;}
  function buildTree(){
    const nums=values($("treeValues").value).map(Number);if(!nums.length||nums.some(n=>!Number.isFinite(n)))throw Error("Enter valid comma-separated numbers.");
    treeRoot=null;nums.forEach(n=>treeRoot=insertNode(treeRoot,n));drawTree();
  }
  function drawTree(){
    if(!treeRoot)return;
    const nodes=[],edges=[];let maxDepth=0,inorderIndex=0;
    // Assign x positions by in-order rank. Unlike fixed complete-tree slots,
    // this keeps sparse and unbalanced trees readable without collapsing nodes.
    function layout(node,depth){
      if(!node)return null;maxDepth=Math.max(maxDepth,depth);
      const left=layout(node.left,depth+1);
      const current={node,x:inorderIndex*88+54,y:48+depth*92};inorderIndex++;nodes.push(current);
      const right=layout(node.right,depth+1);
      if(left)edges.push([current,left]);if(right)edges.push([current,right]);
      return current;
    }
    layout(treeRoot,0);
    const W=Math.max(420,inorderIndex*88+20),H=Math.max(150,48+maxDepth*92+42);
    const lines=edges.map(([a,b])=>`<line x1="${a.x}" y1="${a.y+19}" x2="${b.x}" y2="${b.y-19}" class="tree-edge"/>`).join("");
    const circles=nodes.map(({node,x,y})=>`<g><circle cx="${x}" cy="${y}" r="19" class="tree-node"/><text x="${x}" y="${y+5}" text-anchor="middle">${node.v}</text></g>`).join("");
    $("treeCanvas").innerHTML=`<svg width="${W}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin meet" role="img" aria-label="Binary search tree with ${nodes.length} nodes">${lines}${circles}</svg>`;
    const pre=[],ino=[],post=[];function walk(n){if(!n)return;pre.push(n.v);walk(n.left);ino.push(n.v);walk(n.right);post.push(n.v);}walk(treeRoot);
    $("preorderResult").textContent=pre.join(", ");$("inorderResult").textContent=ino.join(", ");$("postorderResult").textContent=post.join(", ");
  }
  $("buildTreeBtn").addEventListener("click",()=>{try{buildTree();}catch(e){$("preorderResult").textContent=e.message;}});
  $("insertTreeBtn").addEventListener("click",()=>{const v=Number($("treeInsertValue").value);if($("treeInsertValue").value.trim()===""||!Number.isFinite(v))return;if(!treeRoot)treeRoot={v,left:null,right:null};else treeRoot=insertNode(treeRoot,v);const existing=values($("treeValues").value);if(!existing.includes(String(v)))$("treeValues").value=[...existing,String(v)].join(", ");drawTree();$("treeInsertValue").value="";});
  try{buildTree();}catch(e){}

  // BigInt combinatorics, bounded to n <= 100 for responsive browser execution.
  function fact(n){let r=1n;for(let i=2n;i<=BigInt(n);i++)r*=i;return r;}
  function renderCount(){
    const n=Number($("countN").value),r=Number($("countR").value),mode=$("countMode").value;
    if(!Number.isInteger(n)||!Number.isInteger(r)||n<0||r<0||n>100||r>n){$("countResult").textContent="Invalid input";$("countFormula").textContent="Use integers with 0 ≤ r ≤ n ≤ 100.";return;}
    const result=mode==="permutation"?fact(n)/fact(n-r):fact(n)/(fact(r)*fact(n-r));
    $("countResult").textContent=result.toString();$("countFormula").textContent=mode==="permutation"?`P(${n},${r}) = ${n}! / (${n}−${r})! = ${result}`:`C(${n},${r}) = ${n}! / (${r}!(${n}−${r})!) = ${result}`;
  }
  ["countN","countR","countMode"].forEach(id=>$(id).addEventListener("input",renderCount));renderCount();

  // Binary search trace.
  $("binarySearchBtn").addEventListener("click",()=>{
    const a=values($("searchValues").value).map(Number),target=Number($("searchTarget").value);
    if(!a.length||a.some(x=>!Number.isFinite(x))||a.some((x,i)=>i&&x<a[i-1])){$("searchOutput").textContent="Enter a non-empty ascending list of numbers.";return;}
    let l=0,r=a.length-1,steps=[],found=-1;
    while(l<=r){const m=Math.floor((l+r)/2);steps.push(`Check index ${m}: ${a[m]}`);if(a[m]===target){found=m;break;}if(a[m]<target)l=m+1;else r=m-1;}
    $("searchOutput").innerHTML=`${steps.map(s=>`<div>${safe(s)}</div>`).join("")}<b>${found>=0?`Found ${target} at zero-based index ${found}.`:`${target} was not found.`}</b>`;
  });

  // Bubble-sort trace and bars.
  $("bubbleSortBtn").addEventListener("click",()=>{
    const a=values($("sortValues").value).map(Number);
    if(!a.length||a.some(x=>!Number.isFinite(x))){$("sortOutput").textContent="Enter valid comma-separated numbers.";return;}
    let swaps=0,passes=0;const max=Math.max(1,...a.map(Math.abs));
    const draw=()=>{$("sortBars").innerHTML=a.map(v=>`<div class="sort-bar-wrap"><span>${v}</span><i style="height:${Math.max(8,Math.abs(v)/max*105)}px"></i></div>`).join("");};
    draw();for(let i=0;i<a.length-1;i++){let changed=false;for(let j=0;j<a.length-i-1;j++){if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];swaps++;changed=true;}}passes++;if(!changed)break;}
    draw();$("sortOutput").textContent=`Sorted: ${a.join(", ")} · ${passes} pass(es) · ${swaps} swap(s).`;
  });

  // Four-question formative quiz with explanations.
  const quiz=[
    {q:"How many rows are in a truth table with three propositions?",o:["6","8","9","12"],a:"8",why:"There are 2ⁿ possible truth assignments. For n = 3, 2³ = 8."},
    {q:"A graph has 5 vertices and is a tree. How many edges does it have?",o:["3","4","5","6"],a:"4",why:"Every finite tree with n vertices has n − 1 edges. Thus 5 − 1 = 4."},
    {q:"Which traversal explores a graph level by level?",o:["DFS","BFS","Inorder","Bubble sort"],a:"BFS",why:"Breadth-first search uses a queue and visits vertices in increasing distance from the start vertex."},
    {q:"When order does not matter, which counting method is used?",o:["Permutation","Combination","Binary search","Factorial only"],a:"Combination",why:"Combinations count selections where different orders of the same chosen items are considered identical."}
  ];
  let qi=0,score=0,answered=false;
  function showQuestion(){const q=quiz[qi];$("quizProgress").textContent=`QUESTION ${qi+1} OF ${quiz.length}`;$("quizQuestion").textContent=q.q;$("quizOptions").innerHTML=q.o.map(v=>`<button data-answer="${safe(v)}">${safe(v)}</button>`).join("");$("quizFeedback").textContent="";$("nextQuestionBtn").disabled=true;$("nextQuestionBtn").textContent=qi===quiz.length-1?"Finish quiz":"Next question →";answered=false;}
  $("quizOptions").addEventListener("click",e=>{const b=e.target.closest("[data-answer]");if(!b||answered)return;answered=true;const q=quiz[qi],correct=b.dataset.answer===q.a;if(correct)score++;$("quizScore").textContent=`Score: ${score} / ${quiz.length}`;$("quizFeedback").textContent=`${correct?"Correct. ":"Not quite. "} ${q.why}`;$("quizFeedback").className=`quiz-feedback ${correct?"correct":"incorrect"}`;[...$("quizOptions").children].forEach(x=>{x.disabled=true;if(x.dataset.answer===q.a)x.classList.add("answer-correct");});$("nextQuestionBtn").disabled=false;});
  $("nextQuestionBtn").addEventListener("click",()=>{if(!answered)return;if(qi===quiz.length-1){$("quizQuestion").textContent=`Quiz complete — you scored ${score} out of ${quiz.length}.`;$("quizOptions").innerHTML="";$("quizFeedback").textContent="Review the explanations and revisit any topic you found difficult.";$("nextQuestionBtn").textContent="Try again";$("nextQuestionBtn").disabled=false;$("nextQuestionBtn").onclick=()=>{qi=0;score=0;$("quizScore").textContent="Score: 0 / 4";showQuestion();$("nextQuestionBtn").onclick=null;};}else{qi++;showQuestion();}});
  showQuestion();

  // Timetable safety/accuracy improvement: clearly report any unplaced courses.
  // Existing generator remains the actual working application.
})();
