const multimodal = [
  {
    code: "VAT-GI",
    venue: "AIJ 2025",
    type: "journal",
    title: "Grammar Induction from Visual, Speech and Text",
    tldr: "Unsupervised constituency grammar induction from parallel images, speech and text, including a textless setting; the VaTiora inside-outside recursive autoencoder combines modality-specific and complementary features to parse.",
    image: "asset/works/VAT-GI.webp",
    alt: "A constituency tree over the caption 'a woman scanning a tour map with her smartphone', with image regions and speech segments attached to its constituents.",
    links: [{ label: "Paper", url: "https://arxiv.org/abs/2410.03739" }],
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
];

const foundations = [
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
  {
    code: "ERE",
    venue: "Information Fusion 2023",
    type: "journal",
    title: "Knowledge-enhanced Event Relation Extraction via Event Ontology Prompt",
    tldr: "Event ontology knowledge is turned into natural-language prompts and fused with the event context through dual-stack attention, together with an event direction induction mechanism, for event relation extraction.",
    visual: "onto",
    links: [{ label: "Paper", url: "https://www.sciencedirect.com/science/article/abs/pii/S156625352300235X" }],
  },
  {
    code: "XRE",
    venue: "ACL 2023",
    type: "paper",
    title: "Constructing Code-mixed Universal Dependency Forest for Unbiased Cross-lingual Relation Extraction",
    tldr: "Unbiased cross-lingual relation extraction: the source sentence and its translation are parsed into UD trees and merged into one code-mixed UD forest, closing the gap between training and prediction on ACE05.",
    image: "asset/works/XLSIE.webp",
    wide: true,
    alt: "English and Chinese UD trees for the same sentence merged into a code-mixed EN-ZH UD forest, with merging and copying actions.",
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2305.12258" },
      { label: "Code", url: "https://github.com/scofield7419/XLSIE/" },
    ],
  },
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
    code: "D²G",
    venue: "IJCAI 2022",
    type: "paper",
    title: "Global Inference with Explicit Syntactic and Discourse Structures for Dialogue-Level Relation Extraction",
    tldr: "Dialogue-level relation extraction over a mixed dependency graph that unifies syntactic and discourse structures, with an argument reasoning graph stacked on top for global relation inference.",
    image: "asset/works/D2G.webp",
    wide: true,
    alt: "DiaRE framework: base encoding of speakers and utterances, a dialogue-level mixed dependency graph, an argument reasoning graph and a triaffine relation classifier.",
    links: [
      { label: "Paper", url: "https://www.ijcai.org/proceedings/2022/0570.pdf" },
      { label: "Code", url: "https://github.com/scofield7419/DiaRE-D2G" },
    ],
  },
  {
    code: "POLar",
    venue: "IJCAI 2022",
    type: "paper",
    title: "Conversational Semantic Role Labeling with Predicate-Oriented Latent Graph",
    tldr: "Conversational SRL with a predicate-oriented latent graph, induced by a predicate-centred Gaussian mechanism and dynamically pruned, plus the dialogue-level CoDiaBERT encoder; over 4% F1 gain on cross-utterance arguments.",
    image: "asset/works/CSRL.webp",
    alt: "CSRL framework: CoDiaBERT dialogue encoder, POLar induction and pruning, a GCN encoder and a gated BIO decoder.",
    links: [{ label: "Paper", url: "https://arxiv.org/abs/2210.03037" }],
  },
  {
    code: "W²NER",
    venue: "AAAI 2022",
    type: "paper",
    title: "Unified Named Entity Recognition as Word-Word Relation Classification",
    tldr: "Flat, nested and discontinuous NER unified as word-word relation classification on a 2D word-pair grid with Next-Neighboring-Word and Tail-Head-Word relations, reaching state-of-the-art results on 14 benchmarks.",
    image: "asset/works/W2NER.webp",
    wide: true,
    alt: "W2NER architecture: BERT and BiLSTM encoder, a word-pair grid refined by multi-granularity dilated convolutions, and a biaffine plus MLP co-predictor.",
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2112.10070" },
      { label: "Code", url: "https://github.com/ljynlp/W2NER" },
    ],
  },
];

const workshop = [
  {
    code: "MKLM",
    venue: "IJCAI 2025 Workshop",
    type: "workshop",
    title: "MKLM: The 1st Workshop on Multimodal Knowledge and Language Modeling",
    tldr: "Brings external knowledge into multimodal LLMs for better reasoning, grounding and decision-making, from multimodal knowledge graphs to factuality, hallucination and trustworthiness. Montreal, 16 August 2025.",
    visual: "mklm",
    links: [{ label: "Workshop site", url: "https://sites.google.com/view/ijcai-mklm/home" }],
  },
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
  onto: `
    <svg viewBox="0 0 420 240" class="viz" aria-hidden="true">
      <g class="viz__edges"><path d="M210 44 L118 78 M210 44 L302 78" /></g>
      <g class="viz__link"><path d="M118 104 V132 M302 104 V132" /></g>
      <g class="viz__node viz__node--a"><rect x="172" y="18" width="76" height="26" rx="6"/><text x="210" y="35">Event</text></g>
      <g class="viz__node"><rect x="78" y="78" width="80" height="26" rx="6"/><text x="118" y="95">Conflict</text></g>
      <g class="viz__node"><rect x="262" y="78" width="80" height="26" rx="6"/><text x="302" y="95">Life</text></g>
      <g class="viz__tok viz__tok--big">
        <rect x="30" y="134" width="52" height="22" rx="5"/><rect x="90" y="134" width="56" height="22" rx="5" class="is-a"/>
        <rect x="154" y="134" width="48" height="22" rx="5"/><rect x="210" y="134" width="56" height="22" rx="5"/>
        <rect x="274" y="134" width="56" height="22" rx="5" class="is-a"/><rect x="338" y="134" width="52" height="22" rx="5"/>
      </g>
      <g class="viz__arcs"><path d="M118 158 C118 204 302 204 302 158" /></g>
      <g class="viz__lab"><rect x="174" y="179" width="72" height="20" rx="4"/><text x="210" y="193">BEFORE</text></g>
      <text class="viz__cap" x="210" y="230">ontology → prompt → event relation</text>
    </svg>`,
  mklm: `
    <svg viewBox="0 0 420 240" class="viz" aria-hidden="true">
      <g class="viz__edges">
        <path d="M108 66 C140 66 140 92 168 92 M108 132 C140 132 140 106 168 106 M210 120 V160" />
        <path d="M312 52 L366 40 L392 86 L346 104 L306 98 Z M312 52 L346 104" />
      </g>
      <g class="viz__link"><path d="M298 99 H256" /></g>
      <g class="viz__kg"><circle cx="312" cy="52" r="8"/><circle cx="366" cy="40" r="8"/><circle cx="392" cy="86" r="8"/><circle cx="346" cy="104" r="8"/><circle cx="306" cy="98" r="8" class="is-a"/></g>
      <g class="viz__node"><rect x="24" y="52" width="84" height="28" rx="6"/><text x="66" y="71">image</text></g>
      <g class="viz__node"><rect x="24" y="118" width="84" height="28" rx="6"/><text x="66" y="137">text</text></g>
      <g class="viz__node viz__node--a"><rect x="168" y="78" width="84" height="42" rx="6"/><text x="210" y="104">MLLM</text></g>
      <g class="viz__node"><rect x="150" y="160" width="120" height="28" rx="6"/><text x="210" y="179">reasoning</text></g>
      <text class="viz__tag viz__tag--g" x="352" y="138">knowledge</text>
      <text class="viz__cap" x="210" y="226">knowledge ⇄ multimodal LLM</text>
    </svg>`,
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
    <article class="rec${w.wide ? " rec--wide" : ""}">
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
  fill("multimodal-list", multimodal);
  fill("foundations-list", foundations);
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
