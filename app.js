const works = [
  {
    code: "LasUIE",
    venue: "NeurIPS 2022",
    type: "paper",
    title: "LasUIE: Unifying Information Extraction with Latent Adaptive Structure-aware Generative Language Model",
    tldr: "Universal IE as one structure-aware generative formulation: latent syntactic structures are induced, then adapted to the end task, across 12 benchmarks over 7 IE tasks.",
    image: "asset/LasUIE.webp",
    alt: "IE task prototypes: span, pair and hyper-pair extraction, with NER, relation and event extraction examples.",
    links: [
      { label: "Project", url: "https://haofei.vip/LasUIE-page/" },
      { label: "Paper", url: "https://arxiv.org/abs/2304.06248" },
    ],
  },
  {
    code: "MUIE",
    venue: "ACL 2024 Findings",
    type: "paper",
    title: "Recognizing Everything from All Modalities at Once: Grounded Multimodal Universal Information Extraction",
    tldr: "Grounded multimodal universal IE: the Reamo MLLM extracts entities, relations and events from any modality combination and grounds them in images, audio and video.",
    image: "asset/MUIE.webp",
    alt: "MUIE examples combining text, image, audio and video inputs with grounded extraction outputs.",
    tall: true,
    links: [
      { label: "Project", url: "https://haofei.vip/MUIE/" },
      { label: "Paper", url: "https://arxiv.org/abs/2406.03701" },
    ],
  },
  {
    code: "SpeechEE",
    venue: "ACM MM 2024",
    type: "paper",
    title: "SpeechEE: A Novel Benchmark for Speech Event Extraction",
    tldr: "Event extraction directly from speech, with a large benchmark over diverse speakers, domains and ambiences and an end-to-end encoder-decoder baseline.",
    image: "asset/SpeechEE.webp",
    alt: "Speech event extraction applications and the task formulation from a speech waveform to an event record.",
    links: [
      { label: "Project", url: "https://speechee.github.io/" },
      { label: "Paper", url: "https://arxiv.org/abs/2408.09462" },
    ],
  },
  {
    code: "XNLP",
    venue: "ACL 2024 Demo",
    type: "system demo",
    title: "XNLP: An Interactive Demonstration System for Universal Structured NLP",
    tldr: "An interactive platform that exposes universal structured NLP, including entity, relation and event extraction, through one model and one interface.",
    image: "asset/XNLP.webp",
    alt: "XNLP task panels: syntactic parsing, semantic analysis, information extraction and sentiment analysis.",
    links: [
      { label: "Demo", url: "https://xnlp.haofei.vip/" },
      { label: "Paper", url: "https://arxiv.org/abs/2308.01846" },
    ],
  },
];

const workshop = [
  {
    code: "XLLM",
    venue: "ACL 2025 Workshop",
    type: "workshop",
    title: "XLLM: The 1st Joint Workshop on Large Language Models and Structure Modeling",
    tldr: "A venue for structure modeling in the LLM era (syntax, semantics, discourse, multilingual and multimodal settings, and structure-aware applications such as IE). Vienna, 1 August 2025.",
    visual: "tree",
    links: [{ label: "Workshop site", url: "https://xllms.github.io/" }],
  },
];

const surveys = [
  {
    code: "EE Survey",
    venue: "Survey",
    type: "event extraction",
    title: "Event Extraction in Large Language Model: A Holistic View of Method, Modality, and Future",
    tldr: "Covers text and multimodal event extraction, method evolution, datasets and evaluation, and the role of event schemas in LLM-centred systems.",
    visual: "event",
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2512.19537" },
      { label: "GitHub", url: "https://github.com/unikcc/AwesomeEventExtraction" },
    ],
  },
  {
    code: "SRL Survey",
    venue: "Survey",
    type: "semantic role labeling",
    title: "Semantic Role Labeling: A Systematical Survey",
    tldr: "Organizes SRL across architectures, syntax modeling, applications, multimodal extensions, benchmarks and LLM-era perspectives.",
    visual: "srl",
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2502.08660" },
      { label: "GitHub", url: "https://github.com/DreamH1gh/Awesome-SRL" },
    ],
  },
];

const visuals = {
  tree: `
    <svg viewBox="0 0 420 240" class="viz" aria-hidden="true">
      <g class="viz__edges">
        <path d="M210 40 L120 100 M210 40 L300 100 M120 100 L70 170 M120 100 L160 170 M300 100 L250 170 M300 100 L350 170" />
      </g>
      <g class="viz__node viz__node--a"><rect x="186" y="26" width="48" height="28" rx="6"/><text x="210" y="45">S</text></g>
      <g class="viz__node"><rect x="94" y="86" width="52" height="28" rx="6"/><text x="120" y="105">NP</text></g>
      <g class="viz__node"><rect x="274" y="86" width="52" height="28" rx="6"/><text x="300" y="105">VP</text></g>
      <g class="viz__tok"><rect x="40" y="176" width="60" height="16" rx="8"/><rect x="132" y="176" width="56" height="16" rx="8"/><rect x="220" y="176" width="60" height="16" rx="8" class="is-a"/><rect x="320" y="176" width="60" height="16" rx="8"/></g>
      <text class="viz__cap" x="210" y="222">LLM ⇄ structure</text>
    </svg>`,
  event: `
    <svg viewBox="0 0 420 240" class="viz" aria-hidden="true">
      <g class="viz__arcs">
        <path d="M200 140 C200 70 90 70 90 140" /><path d="M220 140 C220 60 320 60 320 140" /><path d="M210 140 C210 30 380 30 380 140" />
      </g>
      <g class="viz__lab"><rect x="104" y="72" width="58" height="20" rx="4"/><text x="133" y="86">agent</text></g>
      <g class="viz__lab"><rect x="244" y="62" width="58" height="20" rx="4"/><text x="273" y="76">place</text></g>
      <g class="viz__lab"><rect x="318" y="34" width="50" height="20" rx="4"/><text x="343" y="48">time</text></g>
      <g class="viz__tok viz__tok--big">
        <rect x="58" y="146" width="64" height="22" rx="5" class="is-g"/><rect x="130" y="146" width="40" height="22" rx="5"/>
        <rect x="178" y="146" width="64" height="22" rx="5" class="is-a"/><rect x="250" y="146" width="36" height="22" rx="5"/>
        <rect x="294" y="146" width="56" height="22" rx="5" class="is-g"/><rect x="358" y="146" width="44" height="22" rx="5" class="is-g"/>
      </g>
      <text class="viz__tag" x="210" y="196">TRIGGER</text>
      <text class="viz__cap" x="210" y="226">text · image · video · speech</text>
    </svg>`,
  srl: `
    <svg viewBox="0 0 420 240" class="viz" aria-hidden="true">
      <g class="viz__tok viz__tok--big">
        <rect x="30" y="96" width="96" height="26" rx="5" class="is-g"/>
        <rect x="136" y="96" width="70" height="26" rx="5" class="is-a"/>
        <rect x="216" y="96" width="92" height="26" rx="5" class="is-g"/>
        <rect x="318" y="96" width="76" height="26" rx="5" class="is-s"/>
      </g>
      <g class="viz__brk"><path d="M30 134 v8 h96 v-8 M216 134 v8 h92 v-8 M318 134 v8 h76 v-8"/></g>
      <text class="viz__tag viz__tag--g" x="78" y="164">ARG0</text>
      <text class="viz__tag" x="171" y="84">PRED</text>
      <text class="viz__tag viz__tag--g" x="262" y="164">ARG1</text>
      <text class="viz__tag viz__tag--s" x="356" y="164">ARGM-LOC</text>
      <text class="viz__cap" x="210" y="214">who did what to whom, where</text>
    </svg>`,
};

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

let counter = 0;
function card(w) {
  counter += 1;
  const n = String(counter).padStart(2, "0");
  const media = w.image
    ? `<img src="${w.image}" alt="${esc(w.alt)}" loading="lazy" />`
    : visuals[w.visual];
  const links = w.links
    .map((l, i) => `<a class="btn ${i === 0 ? "btn--fill" : ""}" href="${l.url}" target="_blank" rel="noreferrer">${l.label}</a>`)
    .join("");
  return `
    <article class="rec">
      <div class="rec__gutter" aria-hidden="true"><span>${n}</span></div>
      <div class="rec__media ${w.tall ? "rec__media--tall" : ""} ${w.image ? "" : "rec__media--viz"}">${media}</div>
      <div class="rec__body">
        <p class="rec__meta"><b>${esc(w.code)}</b><span class="venue">${esc(w.venue)}</span><span class="type">${esc(w.type)}</span></p>
        <h3>${esc(w.title)}</h3>
        <p class="justify">${esc(w.tldr)}</p>
        <div class="btns">${links}</div>
      </div>
    </article>`;
}

function renderLists() {
  const fill = (id, arr) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = arr.map(card).join("");
  };
  fill("works-list", works);
  fill("workshop-list", workshop);
  fill("survey-list", surveys);
}

function buildWave() {
  const g = document.getElementById("bars");
  if (!g) return;
  const NS = "http://www.w3.org/2000/svg";
  const n = 58;
  for (let i = 0; i < n; i++) {
    const x = 10 + i * 6;
    const env = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.21) * Math.cos(i * 0.07 + 1));
    const h = 10 + env * 100 * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7)));
    const r = document.createElementNS(NS, "rect");
    r.setAttribute("x", x);
    r.setAttribute("y", (95 - h / 2).toFixed(1));
    r.setAttribute("width", 3.2);
    r.setAttribute("height", h.toFixed(1));
    r.setAttribute("rx", 1.6);
    if (x >= 96 && x <= 156) r.setAttribute("class", "b-a");
    else if (x >= 232 && x <= 284) r.setAttribute("class", "b-g");
    g.appendChild(r);
  }
}

function drawArcs() {
  const svg = document.getElementById("arcs");
  const sent = document.getElementById("sent");
  if (!svg || !sent) return;
  const box = svg.getBoundingClientRect();
  const get = (k) => sent.querySelector(`[data-k="${k}"]`).getBoundingClientRect();
  const trg = get("trg");
  const tx = trg.left + trg.width / 2 - box.left;
  const ty = trg.top - box.top - 4;
  const args = [
    ["agent", "agent", "3.3s"],
    ["place", "place", "3.6s"],
    ["time", "time", "3.9s"],
  ];
  let out = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#0f9d76"/></marker></defs>`;
  args.forEach(([k, label, d], i) => {
    const r = get(k);
    const x = r.left + r.width / 2 - box.left;
    const y = r.top - box.top - 4;
    if (Math.abs(r.top - trg.top) > 8) return;
    const h = 24 + i * 24;
    const top = Math.min(ty, y) - h;
    const path = `M${tx.toFixed(1)},${ty.toFixed(1)} C${tx.toFixed(1)},${top} ${x.toFixed(1)},${top} ${x.toFixed(1)},${y.toFixed(1)}`;
    const lx = (tx + x) / 2;
    const ly = top + h * 0.25;
    out += `<path class="arc" d="${path}" pathLength="100" marker-end="url(#ah)" style="--d:${d}"/>`;
    out += `<g class="arc-l" style="--d:${d}"><rect x="${lx - 26}" y="${ly - 10}" width="52" height="18" rx="4"/><text x="${lx}" y="${ly + 3}">${label}</text></g>`;
  });
  svg.innerHTML = out;
}

function animateConsole() {
  const el = document.getElementById("console");
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) {
    el.classList.add("is-static", "is-on");
    return;
  }
  el.classList.add("anim");
  let visible = true;
  let timer = null;
  const cycle = () => {
    el.classList.remove("is-on");
    void el.offsetWidth;
    el.classList.add("is-on");
  };
  const start = () => {
    if (timer) return;
    cycle();
    timer = setInterval(() => visible && cycle(), 11000);
  };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start();
    }).observe(el);
  } else {
    start();
  }
}

function activeNav() {
  const links = [...document.querySelectorAll(".nav a")];
  if (!("IntersectionObserver" in window)) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  links.forEach((a) => {
    const t = document.querySelector(a.getAttribute("href"));
    if (t) obs.observe(t);
  });
}

renderLists();
buildWave();
drawArcs();
animateConsole();
activeNav();
let rz;
window.addEventListener("resize", () => {
  clearTimeout(rz);
  rz = setTimeout(drawArcs, 120);
});
if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawArcs);
