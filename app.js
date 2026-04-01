const researchPapers = [
  {
    venue: "NeurIPS 2022",
    type: "Research paper",
    title: "LasUIE",
    subtitle: "Latent adaptive structure-aware universal IE",
    summary:
      "LasUIE extends universal IE with latent syntactic structure, showing that entity, relation, and event extraction can benefit from one structure-aware generative formulation instead of fragmented task-specific systems.",
    detail:
      "It post-trains a generative language model to induce heterogeneous structures, compacts them into higher-order forests for decoding, and further adapts those structures toward end-task demands. Across 12 benchmarks over 7 IE tasks, the work demonstrates stronger long-range dependency modeling and improved boundary identification.",
    tags: ["Universal IE", "Generative modeling", "Structure induction"],
    image: "asset/LasUIE.png",
    imageAlt: "LasUIE project illustration",
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2304.06248", primary: true },
      { label: "Project", url: "https://haofei.vip/LasUIE-page/" },
    ],
  },
  {
    venue: "ACL 2024 Findings",
    type: "Research paper",
    title: "MUIE",
    subtitle: "Grounded multimodal universal IE across arbitrary modality combinations",
    summary:
      "MUIE generalizes the unified IE idea into the multimodal regime, proposing grounded Multimodal Universal Information Extraction for recognizing and grounding structured information from all modalities at once.",
    detail:
      "The work tailors a multimodal large language model, Reamo, to extract structured information together with fine-grained multimodal grounding. It also introduces a benchmark spanning 9 modality combinations, turning Uni-IE from a text-centric formulation into a broader multimodal and grounded framework.",
    tags: ["Multimodal IE", "Grounding", "MLLM"],
    image: "asset/MUIE.png",
    imageAlt: "MUIE project illustration",
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2406.03701", primary: true },
      { label: "Project", url: "https://haofei.vip/MUIE/" },
    ],
  },
  {
    venue: "ACM MM 2024",
    type: "Research paper",
    title: "SpeechEE",
    subtitle: "Speech-native event extraction benchmark and end-to-end baseline",
    summary:
      "SpeechEE brings Uni-IE into speech by treating event extraction directly over audio speech, rather than relying only on transcript-side processing.",
    detail:
      "It introduces a large-scale benchmark converted from sentence-, document-, and dialogue-level event extraction data into realistic speech with diverse languages, domains, ambiences, and speakers. The accompanying encoder-decoder system addresses speech-specific challenges through a shrinking unit and retrieval-aided decoding.",
    tags: ["Speech IE", "Event extraction", "Benchmark"],
    image: "asset/SpeechEE.png",
    imageAlt: "SpeechEE project illustration",
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2408.09462", primary: true },
      { label: "Project", url: "https://speechee.github.io/" },
    ],
  },
  {
    venue: "ACL 2024 Demo",
    type: "System demonstration",
    title: "XNLP",
    subtitle: "Interactive universal structured NLP demonstration platform",
    summary:
      "XNLP operationalizes the unified structured parsing idea as an interactive platform, making universal structured NLP accessible through one model and one interface across diverse tasks.",
    detail:
      "The system focuses on universalness, scalability, interpretability, and interactivity. In the Uni-IE thread, it shows how unified structured extraction ideas can be surfaced as a usable community-facing system rather than remaining only at the model level.",
    tags: ["Demo system", "Universal NLP", "Interactive platform"],
    image: "asset/XNLP.png",
    imageAlt: "XNLP project illustration",
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2308.01846", primary: true },
      { label: "Project", url: "https://xnlp.haofei.vip/" },
    ],
  },
];

const workshop = {
  venue: "Workshop",
  status: "ACL 2025",
  title: "XLLM",
  subtitle: "The 1st Joint Workshop on Large Language Models and Structure Modeling",
  summary:
    "Held in Vienna, Austria on August 1, 2025, XLLM is a focused venue for discussing structure modeling in the LLM era, spanning syntax, semantics, discourse, multilingual and multimodal settings, and structure-aware applications such as information extraction.",
  tags: [
    "Vienna, Austria",
    "August 1, 2025",
    "LLM for Structure Modeling",
    "Structure Modeling for LLM",
  ],
  link: { label: "Workshop site", url: "https://xllms.github.io/" },
  visualBadge: "XLLM @ ACL 2025",
  visualTitle: "Language structure modeling in the LLM era",
  visualText:
    "A dedicated venue connecting universal structured NLP, IE, semantics, discourse, and broader multimodal structure modeling.",
};

const surveys = [
  {
    venue: "Survey paper",
    status: "Event extraction",
    title: "EE Survey",
    subtitle: "Event Extraction in Large Language Model: a holistic view of method, modality, and future",
    summary:
      "This survey positions event extraction as a structural interface layer for LLM-centered systems, covering text and multimodal EE, method evolution, datasets, evaluation, and the role of event schemas and memory structures in more reliable LLM pipelines.",
    tags: ["LLM-era EE", "Taxonomy", "Grounding and memory"],
    link: { label: "Paper", url: "https://arxiv.org/abs/2512.19537" },
    extraLink: { label: "GitHub repo", url: "https://github.com/unikcc/AwesomeEventExtraction" },
    visualBadge: "EE Survey",
    visualTitle: "Methods, modality, and future",
    visualText:
      "A higher-level synthesis of event extraction as a reliable perception and memory layer for open-world LLM systems.",
  },
  {
    venue: "Survey paper",
    status: "Semantic role labeling",
    title: "SRL Survey",
    subtitle: "Semantic Role Labeling: A Systematical Survey",
    summary:
      "This survey organizes the SRL landscape across model architectures, syntax feature modeling, application scenarios, multimodal extensions, benchmarks, metrics, and emerging LLM-era perspectives on structured semantics.",
    tags: ["SRL", "Structured semantics", "Multimodal extensions"],
    link: { label: "Paper", url: "https://arxiv.org/abs/2502.08660" },
    extraLink: { label: "GitHub repo", url: "https://github.com/DreamH1gh/Awesome-SRL" },
    visualBadge: "SRL Survey",
    visualTitle: "Systematic landscape review",
    visualText:
      "A synthesis of two decades of semantic role labeling research, from syntax-aware modeling to modern multimodal and LLM settings.",
  },
];

function createLink(link) {
  return `<a class="${link.primary ? "primary-link" : ""}" href="${link.url}" target="_blank" rel="noreferrer">${link.label}</a>`;
}

function renderResearch() {
  const root = document.getElementById("research-grid");
  if (!root) return;

  root.innerHTML = researchPapers
    .map(
      (paper) => `
        <article class="research-card">
          <div class="card-visual">
            <img src="${paper.image}" alt="${paper.imageAlt}" />
          </div>
          <div class="research-card__body">
            <div class="meta-row">
              <span>${paper.type}</span>
              <span>${paper.venue}</span>
            </div>
            <h3>${paper.title}</h3>
            <p class="research-card__subtitle">${paper.subtitle}</p>
            <p class="research-card__summary">${paper.summary}</p>
            <p class="research-card__detail">${paper.detail}</p>
            <div class="tag-row">
              ${paper.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
            <div class="link-row">
              ${paper.links.map(createLink).join("")}
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderWorkshop() {
  const root = document.getElementById("workshop-grid");
  if (!root) return;

  root.innerHTML = `
    <article class="feature-card">
      <div class="feature-card__visual">
        <div class="showcase-panel">
          <div class="showcase-ticket">
            <span>${workshop.visualBadge}</span>
            <strong>${workshop.visualTitle}</strong>
            <p>${workshop.visualText}</p>
          </div>
        </div>
      </div>
      <div class="feature-card__body">
        <div class="meta-row">
          <span>${workshop.venue}</span>
          <span>${workshop.status}</span>
        </div>
        <h3>${workshop.title}</h3>
        <p class="feature-card__subtitle">${workshop.subtitle}</p>
        <p class="feature-card__summary">${workshop.summary}</p>
        <div class="tag-row">
          ${workshop.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <div class="link-row">
          ${createLink({ ...workshop.link, primary: true })}
        </div>
      </div>
    </article>
  `;
}

function renderSurveys() {
  const root = document.getElementById("survey-grid");
  if (!root) return;

  root.innerHTML = surveys
    .map(
      (survey) => `
        <article class="survey-card">
          <div class="survey-card__visual">
            <div class="showcase-panel">
              <div class="showcase-sheet">
                <span>${survey.visualBadge}</span>
                <strong>${survey.visualTitle}</strong>
                <p>${survey.visualText}</p>
              </div>
            </div>
          </div>
          <div class="survey-card__body">
            <div class="meta-row">
              <span>${survey.venue}</span>
              <span>${survey.status}</span>
            </div>
            <h3>${survey.title}</h3>
            <p class="survey-card__subtitle">${survey.subtitle}</p>
            <p class="survey-card__summary">${survey.summary}</p>
            <div class="tag-row">
              ${survey.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
            <div class="link-row">
              ${createLink({ ...survey.link, primary: true })}
              ${createLink(survey.extraLink)}
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.16 },
  );

  items.forEach((item) => observer.observe(item));
}

function setupActiveNav() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".site-nav a")];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => {
          const active = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("is-active", active);
        });
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 },
  );

  sections.forEach((section) => observer.observe(section));
}

renderResearch();
renderWorkshop();
renderSurveys();
setupReveal();
setupActiveNav();
