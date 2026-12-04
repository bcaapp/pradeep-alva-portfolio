const publications = [
  {
    year: 2026,
    type: "journal",
    status: "Published",
    title: "Potential recyclable materials in buildings: A framework for greenhouse gas emissions assessment of residential buildings in Singapore",
    citation: "Alva, P., Talami, R., Pei, W., Sibenik, G., Mosteiro-Romero, M., Miller, C., & Stouffs, R. Resources, Conservation and Recycling, 232, 108954.",
    url: "https://doi.org/10.1016/j.resconrec.2026.108954",
  },
  {
    year: 2026,
    type: "in-progress",
    status: "Under review",
    title: "A Conceptual Architecture for the Development of Urban Digital Twins",
    citation: "Alva, P., Miller, C., & Stouffs, R.",
  },
  {
    year: 2026,
    type: "in-progress",
    status: "In progress",
    title: "Urban Digital Twins: Simulating City Futures",
    citation: "Book chapter in Algorithmic City Design — Data, Technology, and Urbanism.",
  },
  {
    year: 2025,
    type: "journal",
    status: "Published",
    title: "Improving elderly vulnerability to climate change risks using an integrated infrastructure recovery planning",
    citation: "Hafeznia, H., Alva, P., Chen, T., Tung, B., Chao, Y., Stouffs, R., & Stojadinovic, B. International Journal of Disaster Risk Reduction, 132, 105963.",
    url: "https://doi.org/10.1016/j.ijdrr.2025.105963",
  },
  {
    year: 2025,
    type: "conference",
    status: "Published",
    title: "A framework for building material recycling potential: Whole-life carbon assessment for residential buildings at city-scale",
    citation: "Alva, P., Talami, R., Pei, W., Miller, C., & Stouffs, R. CISBAT 2025. Journal of Physics: Conference Series.",
    url: "https://doi.org/10.1088/1742-6596/3140/13/132008",
  },
  {
    year: 2025,
    type: "conference",
    status: "Conference paper",
    title: "Whole-Life Carbon Assessment of Urban Building Stocks in Singapore",
    citation: "Pei, W., Alva, P., & Stouffs, R. 12th International Conference on Industrial Ecology (ISIE2025), NUS, Singapore.",
  },
  {
    year: 2024,
    type: "journal",
    status: "Published",
    title: "Mitigating operational greenhouse gas emissions in ageing residential buildings using an Urban Digital Twin dashboard",
    citation: "Alva, P., Mosteiro-Romero, M., Miller, C., & Stouffs, R. Energy and Buildings, 322, 114681.",
    url: "https://doi.org/10.1016/j.enbuild.2024.114681",
  },
  {
    year: 2024,
    type: "conference",
    status: "Award-winning paper",
    title: "Estimating Operational Greenhouse Gas Emissions in the Built Environment Using an Urban Digital Twin",
    citation: "Alva, P., Mosteiro-Romero, M., & Stouffs, R. CAADRIA 2024, pp. 365–374. Recipient of the Young CAADRIA Award.",
    url: "https://doi.org/10.52842/conf.caadria.2024.2.365",
  },
  {
    year: 2023,
    type: "conference",
    status: "Published",
    title: "A bottom-up approach for creating an Urban Digital Twin platform and use cases: A city energy system dataset visualisation and query",
    citation: "Alva, P., Mosteiro-Romero, M., Pei, W., Bartolini, A., Yuan, C., & Stouffs, R. CAADRIA 2023, pp. 605–614.",
    url: "https://doi.org/10.52842/conf.caadria.2023.1.605",
  },
  {
    year: 2022,
    type: "journal",
    status: "Published",
    title: "Use cases for district-scale urban digital twins",
    citation: "Alva, P., Biljecki, F., & Stouffs, R. ISPRS Archives, XLVIII-4/W4-2022, 5–12.",
    url: "https://doi.org/10.5194/isprs-archives-XLVIII-4-W4-2022-5-2022",
  },
  {
    year: 2022,
    type: "conference",
    status: "Published",
    title: "Digital twin-based resilience evaluation of district-scale archetypes — A COVID-19 scenario case study using a university campus pilot",
    citation: "Alva, P., Mosteiro-Romero, M., Miller, C., & Stouffs, R. CAADRIA 2022, pp. 525–534.",
    url: "https://doi.org/10.52842/conf.caadria.2022.1.525",
  },
  {
    year: 2022,
    type: "conference",
    status: "Conference paper",
    title: "Towards occupant-driven district energy system operation: A digital twin platform for energy resilience and occupant well-being",
    citation: "Mosteiro-Romero, M., Alva, P., Miller, C., & Stouffs, R. PLEA 2022: Will Cities Survive?, Santiago, Chile.",
  },
  {
    year: 2021,
    type: "journal",
    status: "Published",
    title: "Agile Automated Modelling: A Novel Geo-computational Methodology for Automating Planning Tasks",
    citation: "Chen, J., Alva, P., Stouffs, R., & Janssen, P. New Architecture Journal.",
    url: "https://doi.org/10.12069/j.na.202102016",
  },
  {
    year: 2020,
    type: "conference",
    status: "Published",
    title: "Geo-computation for District Planning — An Agile Automated Modelling Approach",
    citation: "Alva, P., Lee, H.J., Lin, Z., Mehta, P., Chen, J., & Janssen, P. CAADRIA 2020, pp. 793–802.",
    url: "https://doi.org/10.52842/conf.caadria.2020.1.793",
  },
  {
    year: 2019,
    type: "journal",
    status: "Published",
    title: "Geospatial tool-chains: Planning support systems for organisational teams",
    citation: "Alva, P., Janssen, P., & Stouffs, R. International Journal of Architectural Computing, 17(4), 336–356.",
    url: "https://doi.org/10.1177/1478077119891569",
  },
  {
    year: 2019,
    type: "conference",
    status: "Published",
    title: "A spatial decision support framework for planning: Creating tool-chains for organisational teams",
    citation: "Alva, P., Janssen, P., & Stouffs, R. CAADRIA 2019, pp. 11–20.",
    url: "https://doi.org/10.52842/conf.caadria.2019.2.011",
  },
];

const tabButtons = [...document.querySelectorAll("[data-tab]")];
const tabPanels = [...document.querySelectorAll("[data-panel]")];
const validTabs = new Set(tabButtons.map((button) => button.dataset.tab));
const initialTab = window.location.hash.slice(1);

function selectTab(name, updateHash = true) {
  if (!validTabs.has(name)) return;
  for (const button of tabButtons) {
    const active = button.dataset.tab === name;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  }
  for (const panel of tabPanels) {
    const active = panel.dataset.panel === name;
    panel.hidden = !active;
    panel.classList.toggle("is-visible", active);
  }
  if (updateHash && window.location.hash !== `#${name}`) {
    history.replaceState(null, "", `#${name}`);
  }
}

for (const button of tabButtons) {
  button.addEventListener("click", () => selectTab(button.dataset.tab));
  button.addEventListener("keydown", (event) => {
    const index = tabButtons.indexOf(button);
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabButtons.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabButtons.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      tabButtons[nextIndex].focus();
      selectTab(tabButtons[nextIndex].dataset.tab);
    }
  });
}

for (const button of document.querySelectorAll("[data-open-tab]")) {
  button.addEventListener("click", () => {
    const name = button.dataset.openTab;
    selectTab(name);
    document.querySelector(`#tab-${name}`).focus();
    document.querySelector(".workspace").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

window.addEventListener("hashchange", () => {
  selectTab(window.location.hash.slice(1), false);
});
selectTab(validTabs.has(initialTab) ? initialTab : "profile", false);

const themeButton = document.querySelector("#theme-toggle");
const storedTheme = localStorage.getItem("portfolio-theme");
if (storedTheme === "dark") document.documentElement.dataset.theme = "dark";
themeButton.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
});
if (storedTheme === "dark") themeButton.setAttribute("aria-label", "Switch to light theme");

const publicationList = document.querySelector("#publication-list");
const searchInput = document.querySelector("#publication-search");
const resultCount = document.querySelector("#publication-count");
const noResults = document.querySelector("#no-results");
let activeFilter = "all";

document.querySelector("#publication-total").textContent = publications.length;
document.querySelector("#tab-publication-total").textContent = String(publications.length);

function createPublicationCard(item) {
  const card = document.createElement("article");
  card.className = "publication-card";
  const meta = document.createElement("div");
  meta.className = "publication-meta";
  const year = document.createElement("span");
  year.className = "publication-year";
  year.textContent = item.year;
  const type = document.createElement("span");
  type.className = `publication-type type-${item.type}`;
  type.textContent = item.type === "in-progress" ? "In progress" : item.type;
  meta.append(year, type);

  const content = document.createElement("div");
  content.className = "publication-content";
  const title = document.createElement("h4");
  title.textContent = item.title;
  const citation = document.createElement("p");
  citation.textContent = item.citation;
  content.append(title, citation);

  const action = document.createElement("div");
  action.className = "publication-action";
  if (item.status) {
    const status = document.createElement("span");
    status.className = item.status === "Under review" || item.status === "In progress" ? "publication-status is-pending" : "publication-status";
    status.textContent = item.status;
    action.append(status);
  }
  if (item.url) {
    const link = document.createElement("a");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.className = "doi-link";
    link.setAttribute("aria-label", `Read ${item.title}`);
    link.textContent = "DOI ↗";
    action.append(link);
  }
  card.append(meta, content, action);
  return card;
}

function renderPublications() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = publications.filter((item) => {
    const matchesFilter = activeFilter === "all" || item.type === activeFilter;
    const matchesQuery = `${item.title} ${item.citation} ${item.year} ${item.status}`.toLowerCase().includes(query);
    return matchesFilter && matchesQuery;
  });
  publicationList.replaceChildren(...filtered.map(createPublicationCard));
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "result" : "results"}`;
  noResults.hidden = filtered.length !== 0;
}

for (const button of document.querySelectorAll("[data-filter]")) {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    for (const filterButton of document.querySelectorAll("[data-filter]")) {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-selected", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    }
    renderPublications();
  });
}
searchInput.addEventListener("input", renderPublications);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    selectTab("research");
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    renderPublications();
    searchInput.blur();
  }
});
renderPublications();
