const profile = window.academicProfile;
const labels = {
  en: {
    recentEducation: "Recent Education", allEducation: "View full education history",
    showDetails: "Show more details", hideDetails: "Show less", lifeNews: "Life News", travelPhotos: "Travel Photos",
    showMore: "Show more", previousPhoto: "Previous", nextPhoto: "Next", pausePhotos: "Pause", playPhotos: "Play",
    nectarUpdate: "Nectar Secretion Monitoring", nectarUpdateDate: "November 2026", growthRoom: "Plant growth room",
    nectarUpdateBody: "I completed a nectar secretion monitoring experiment at AgResearch in Palmerston North. This work provides a basis for studying how nectar secretion changes over time and what regulates it.",
    backToUpdates: "Back to Recent Updates",
    skip: "Skip to content", nav: "Main navigation", home: "Home", projects: "Projects", asia: "Asia", oceania: "Oceania", newsLink: "View research updates", mapTitle: "Google Maps: work address", aboutTitle: "About Me",
    projectNav: "Research topics", nectaryTitle: "Nectary Biology", clockTitle: "Plant Circadian Clock",
    pigmentTitle: "Photosynthetic Pigments and Ribosomal Translation", evolutionTitle: "Evolutionary Biology", bioinformaticsTitle: "Bioinformatics",
    nectaryImage: "Nectar droplets on a green nectary", clockImage: "Arabidopsis flowers",
    pigmentImage: "Chlorophyll biosynthesis and photosystem–antenna assembly diagram",
    evolutionImage: "Ferns and moss in a forest", genomeImage: "Circular map of the Idesia polycarpa genome",
    relatedPapers: "Related publications",
    speciesTitle: "Study Species", manukaName: "Mānuka", ivyName: "Ivy", arabidopsisName: "Arabidopsis",
    idesiaName: "Idesia", pineappleName: "Pineapple", eucalyptusName: "Rose gum",
    manukaImage: "Pink mānuka flowers", ivyImage: "Ivy flower clusters", arabidopsisImage: "Arabidopsis leaf rosette",
    idesiaImage: "Idesia leaves and fruit", pineappleImage: "A pineapple growing on the plant", eucalyptusImage: "Rose gum tree",
    research: "Research", researchTitle: "Research Interests", publications: "Publications",
    allPublications: "View on Google Scholar", news: "News", newsTitle: "Recent Updates",
    selected: "Selected Publications", allPapers: "View all publications", education: "Education", life: "Life",
    contact: "Contact", contactMe: "Contact Me", openMap: "View location on a map",
    emailPending: "Public contact email to be added.", cv: "CV", top: "Back to top", reference: "Design inspired by",
    present: "Present", subject: "Plant Biology", travelMap: "Travel Map", travelNotes: "Travel Notes",
    visitedRegions: "Visited Regions", mainland: "Mainland China", elsewhere: "Other destinations",
    travelEmpty: "Destinations and travel photos will appear here as they are added.",
    globeName: "Interactive travel globe", globeHelp: "Drag the globe or use the arrow keys to rotate it.",
    resetGlobe: "Reset view", globeUnavailable: "The interactive globe is unavailable.", mapCredit: "Map data from Natural Earth",
    language: "中文", languageLabel: "查看中文版", light: "Switch to light mode", dark: "Switch to dark mode",
  },
  zh: {
    recentEducation: "近期教育经历", allEducation: "查看完整教育经历",
    showDetails: "展开详情", hideDetails: "收起详情", lifeNews: "生活动态", travelPhotos: "旅行照片",
    showMore: "显示更多", previousPhoto: "上一张", nextPhoto: "下一张", pausePhotos: "暂停", playPhotos: "播放",
    nectarUpdate: "花蜜分泌监测实验", nectarUpdateDate: "2026年11月", growthRoom: "植物生长室",
    nectarUpdateBody: "在 AgResearch 北帕默斯顿完成了花蜜分泌监测实验。这项工作为研究花蜜分泌的时间变化和调控机制提供了基础。",
    backToUpdates: "返回近期动态",
    skip: "跳到正文", nav: "主要导航", home: "首页", projects: "研究项目", asia: "亚洲", oceania: "大洋洲", newsLink: "查看研究动态", mapTitle: "Google 地图：办公地址", aboutTitle: "个人简介",
    projectNav: "研究方向", nectaryTitle: "蜜腺生物学", clockTitle: "植物生物钟",
    pigmentTitle: "光合色素与核糖体翻译", evolutionTitle: "进化生物学", bioinformaticsTitle: "生物信息学",
    nectaryImage: "绿色蜜腺表面的花蜜液滴", clockImage: "拟南芥花",
    pigmentImage: "叶绿素生物合成与光系统天线组装示意图",
    evolutionImage: "林中的蕨类和苔藓", genomeImage: "山桐子基因组环形图",
    relatedPapers: "相关论文",
    speciesTitle: "研究物种", manukaName: "麦卢卡", ivyName: "常春藤", arabidopsisName: "拟南芥",
    idesiaName: "山桐子", pineappleName: "菠萝", eucalyptusName: "巨桉（桉树）",
    manukaImage: "粉色麦卢卡花", ivyImage: "常春藤花序", arabidopsisImage: "拟南芥莲座叶",
    idesiaImage: "山桐子的叶片和果实", pineappleImage: "植株上的菠萝果实", eucalyptusImage: "巨桉植株",
    research: "研究", researchTitle: "研究兴趣", publications: "发表论文",
    allPublications: "在 Google Scholar 查看", news: "动态", newsTitle: "近期动态",
    selected: "精选论文", allPapers: "查看全部论文", education: "教育背景", life: "生活",
    contact: "联系", contactMe: "联系我", openMap: "查看地图位置",
    emailPending: "公开联系邮箱待补充。", cv: "学术简历", top: "返回顶部", reference: "版式参考",
    present: "至今", subject: "植物生物学", travelMap: "旅行地图", travelNotes: "旅行手记",
    visitedRegions: "已到访地区", mainland: "中国大陆", elsewhere: "其他目的地",
    travelEmpty: "旅行目的地和照片补充后会在这里显示。",
    globeName: "可旋转的旅行地球", globeHelp: "拖动地球，或用方向键转动视角。",
    resetGlobe: "恢复初始视角", globeUnavailable: "交互地球暂时无法显示。", mapCredit: "地图数据来自 Natural Earth",
    language: "EN", languageLabel: "View in English", light: "切换到浅色", dark: "切换到深色",
  },
};
const byId = (id) => document.getElementById(id);
const currentPage = document.body.dataset.page;
const languageButton = byId("language");
const themeButton = byId("theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const authorVariants = new Set([profile.name, "Jia-Shuo Zhang"]);
const educationLogos = { pfr: "pfr.png", bioeconomy: "bioeconomy.svg", hku: "hku.svg", ucas: "ucas.png", ibcas: "ibcas.png", fafu: "fafu.png" };
const pageLinks = document.querySelectorAll('a[href^="./"][href*=".html"]');
const photoMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let photoIndex = 0;
let photosPlaying = !photoMotion.matches;
let language = new URLSearchParams(window.location.search).get("lang") === "zh" ? "zh" : "en";
let theme = loadPreference("academic-homepage-theme");

function loadPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Preferences still apply to this visit. */ }
}

function localizedPageUrl(href) {
  const url = new URL(href);
  if (language === "zh") url.searchParams.set("lang", "zh");
  else url.searchParams.delete("lang");
  return url;
}

function node(tag, content, className) {
  const item = document.createElement(tag);
  if (content !== undefined) item.textContent = content;
  if (className) item.className = className;
  return item;
}

function link(label, href, className) {
  const item = node("a", label, className);
  item.href = href;
  return item;
}

function showOptionalLink(item, href) {
  item.hidden = !href;
  if (href) item.href = href;
}

function citation(paper) {
  return [
    `@article{${paper.key},`,
    `  title = {{${paper.title}}},`,
    `  author = {${paper.authors.join(" and ")}},`,
    `  journal = {${paper.journal.replace("&", "\\&")}},`,
    `  year = {${paper.year}},`,
    `  volume = {${paper.volume}},`,
    `  number = {${paper.issue}},`,
    `  pages = {${paper.pages.replace("–", "--")}},`,
    `  doi = {${paper.doi}}`,
    "}",
  ].join("\n");
}

function renderPapers() {
  const list = byId("paper-list");
  if (!list) return;
  const entries = list.dataset.featured ? profile.papers.slice(0, 2) : profile.papers;
  const papers = entries.map((paper) => {
    const row = node("li", undefined, "paper-row");
    row.lang = "en";
    const stamp = node("div", undefined, "paper-stamp");
    const year = node("time", paper.year);
    year.dateTime = String(paper.year);
    stamp.append(node("span", paper.short), year);

    const body = node("div");
    const title = node("h3", undefined, "paper-title");
    const doi = paper.url || `https://doi.org/${paper.doi}`;
    title.append(link(paper.title, doi));
    const authors = node("p", undefined, "paper-authors");
    paper.authors.forEach((author, index) => {
      if (index) authors.append(", ");
      authors.append(authorVariants.has(author) ? node("strong", author) : author);
    });
    const venue = node("p", undefined, "paper-venue");
    venue.append(node("em", paper.journal), ` ${paper.volume}(${paper.issue}), ${paper.pages}.`);
    const links = node("div", undefined, "paper-links");
    const details = node("details");
    details.append(node("summary", "BibTeX"), node("pre", citation(paper)));
    links.append(link("DOI", doi));
    if (paper.issueUrl) links.append(link("Journal issue", paper.issueUrl));
    links.append(details);
    body.append(title, authors, venue, links);
    row.append(paper.cover ? paperFigure(paper, doi) : stamp, body);
    return row;
  });
  list.replaceChildren(...papers);
}

function paperFigure(paper, doi) {
  const figure = node("figure", undefined, "publication-figure");
  const thumbnail = link("", paper.cover.source || doi, "figure-thumbnail");
  const image = node("img");
  image.src = paper.cover.src;
  image.alt = paper.cover.alt;
  image.loading = "lazy";
  thumbnail.append(image);
  const caption = node("figcaption");
  caption.append(node("time", paper.year), " · ", link(paper.cover.label, paper.cover.source || doi));
  caption.firstElementChild.dateTime = String(paper.year);
  figure.append(thumbnail, caption);
  return figure;
}

function renderProjectPapers() {
  for (const list of document.querySelectorAll("[data-project-papers]")) {
    const keys = profile.projectPapers[list.dataset.projectPapers];
    const entries = profile.papers.filter((paper) => keys.includes(paper.key));
    list.replaceChildren(...entries.map((paper) => {
      const item = node("li");
      const surname = paper.authors[0].split(" ").pop();
      item.append(link(`${surname} et al. (${paper.year})`, paper.url || `https://doi.org/${paper.doi}`));
      return item;
    }));
  }
}

function renderNews() {
  const list = byId("news-list");
  if (!list) return;
  const items = profile[list.dataset.news].map((update) => {
    const row = node("li", undefined, "update-row");
    const dateOptions = update.date.length === 7 ? { year: "numeric", month: "long" } : { dateStyle: "medium" };
    const dateLabel = update.date.length > 4
      ? new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en-NZ", { ...dateOptions, timeZone: "UTC" }).format(new Date(update.date))
      : update.date;
    const date = node("time", dateLabel);
    date.dateTime = update.date;
    const url = update.url?.startsWith("./") ? localizedPageUrl(new URL(update.url, location.href).href) : update.url;
    const message = url ? link(update[language], url) : node("p", update[language]);
    const content = node("div", undefined, "update-content");
    content.append(message);
    if (update.photo) content.append(updatePhoto(update.photo, "update-photo", true));
    row.append(date, content);
    return row;
  });
  const visible = Number(list.dataset.visible);
  list.replaceChildren(...items.slice(0, visible));
  const more = items.slice(visible);
  byId("news-more-list").replaceChildren(...more);
  byId("news-more").hidden = !more.length;
  byId("news").hidden = !items.length;
}

function updatePhoto(photo, className, thumbnail = false) {
  const figure = node("figure", undefined, className);
  const image = node("img");
  image.loading = "lazy";
  image.alt = photo.file ? photo[language] : "";
  if (photo.file) {
    const path = `./media/life/${photo.file}`;
    image.src = `${path}${thumbnail ? "-thumb" : ""}.jpg`;
    const zoom = link("", `${path}.jpg`, "life-photo-link");
    zoom.target = "_blank";
    zoom.rel = "noopener";
    zoom.append(image);
    figure.append(zoom);
  } else {
    image.src = photo.path;
    figure.append(image);
  }
  figure.append(node("figcaption", photo[language]));
  return figure;
}

function renderTravelPhotos(animate = false) {
  const slide = byId("travel-photo-slide");
  if (!slide || !profile.travelPhotos.length) return;
  const figure = updatePhoto(profile.travelPhotos[photoIndex], "life-photo");
  slide.replaceChildren(figure);
  if (animate && !photoMotion.matches) figure.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 350, easing: "ease-out" });
  byId("travel-photo-counter").textContent = `${photoIndex + 1} / ${profile.travelPhotos.length}`;
  byId("travel-play").textContent = labels[language][photosPlaying ? "pausePhotos" : "playPhotos"];
  byId("travel-carousel-controls").hidden = profile.travelPhotos.length < 2;
  byId("travel-photos").hidden = false;
}

function setupTravelCarousel() {
  const slide = byId("travel-photo-slide");
  const count = profile.travelPhotos.length;
  if (!slide || count < 2) return;
  let inView = false;
  let timer;
  function changePhoto(step) {
    photoIndex = (photoIndex + step + count) % count;
    renderTravelPhotos(true);
  }
  function schedule() {
    window.clearInterval(timer);
    if (!inView || !photosPlaying) return;
    timer = window.setInterval(() => {
      if (!document.hidden && !slide.matches(":hover") && !slide.contains(document.activeElement)) changePhoto(1);
    }, 5200);
  }
  function stepManually(step) {
    changePhoto(step);
    schedule();
  }
  byId("travel-previous").addEventListener("click", () => stepManually(-1));
  byId("travel-next").addEventListener("click", () => stepManually(1));
  byId("travel-play").addEventListener("click", () => {
    photosPlaying = !photosPlaying;
    byId("travel-play").textContent = labels[language][photosPlaying ? "pausePhotos" : "playPhotos"];
    schedule();
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }, { threshold: .2 }).observe(slide);
}

function renderEducation(copy) {
  const timeline = byId("education-list");
  if (!timeline) return;
  const featured = timeline.hasAttribute("data-featured");
  const entries = featured ? profile.education.slice(0, 2) : profile.education;
  timeline.replaceChildren(...entries.map((record) => {
    const entry = record[language];
    const row = node("li", undefined, "education-row");
    const date = node("p", `${record.from}–${record.to || copy.present}`, "education-date");
    const content = node("div");
    const heading = node(featured ? "h3" : "h2");
    heading.append(link(entry.institution, record.url));
    content.append(heading, node("p", entry.program, "education-program"));
    if (entry.detail) content.append(node("p", entry.detail, "education-detail"));
    content.append(node("p", record.location[language], "education-detail"));
    const logos = node("div", undefined, "education-logos");
    for (const key of record.logos) {
      const logo = node("img", undefined, "institution-logo");
      logo.src = "./logos/" + educationLogos[key];
      logo.dataset.logo = key;
      logo.alt = "";
      logo.addEventListener("error", () => { logo.hidden = true; });
      logos.append(logo);
    }
    row.append(date, content, logos);
    return row;
  }));
}

function renderTrips() {
  const list = byId("trip-list");
  if (!list) return;
  byId("travel-empty").hidden = Boolean(profile.trips.length || window.visitedRegions?.length);
  list.replaceChildren(...profile.trips.map((trip, index) => {
    const location = trip[language];
    const item = node("li", undefined, "trip");
    const focus = node("button", location.city, "trip-link");
    focus.type = "button";
    focus.dataset.trip = index;
    item.append(focus, node("p", [location.country, trip.year].filter(Boolean).join(" · "), "trip-date"));
    if (trip.image) {
      const image = node("img");
      image.src = trip.image;
      image.alt = location.imageAlt || location.city;
      image.loading = "lazy";
      item.append(image);
    }
    if (location.note) item.append(node("p", location.note, "trip-note"));
    return item;
  }));
}

function renderRegions(copy) {
  const list = byId("visited-list");
  if (!list || !window.visitedRegions) return;
  const previous = new Map([...list.querySelectorAll("details")].map((group) => [group.dataset.group, group.open]));
  const active = list.querySelector('[aria-pressed="true"]')?.dataset.region;
  function regionButtons(regions) {
    const locations = node("ul", undefined, "visited-buttons");
    locations.append(...regions.map((region) => {
      const item = node("li");
      const focus = node("button", region[language]);
      focus.type = "button";
      focus.dataset.region = region.id;
      focus.setAttribute("aria-pressed", String(region.id === active));
      item.append(focus);
      return item;
    }));
    return locations;
  }

  function group(key, title, count, content, open) {
    const details = node("details", undefined, "visited-group");
    details.dataset.group = key;
    details.open = previous.get(key) ?? open;
    details.append(node("summary", title + " · " + count), content);
    return details;
  }

  const all = window.visitedRegions;
  const mainland = all.filter((region) => region.group === "mainland");
  const oceania = all.filter((region) => ["NZL", "AUS"].includes(region.id));
  const asia = all.filter((region) => region.group !== "mainland" && !oceania.includes(region));
  const asiaContent = node("div", undefined, "continent-places");
  asiaContent.append(group("mainland", copy.mainland, mainland.length, regionButtons(mainland), false), regionButtons(asia));
  list.replaceChildren(
    group("asia", copy.asia, mainland.length + asia.length, asiaContent, true),
    group("oceania", copy.oceania, oceania.length, regionButtons(oceania), true),
  );
  if (active) byId("globe-selection").textContent = window.visitedRegions.find((region) => region.id === active)[language];
}

function renderTheme() {
  const dark = theme === "dark" || (!theme && systemTheme.matches);
  if (theme) document.documentElement.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.setAttribute("aria-label", labels[language][dark ? "light" : "dark"]);
  themeButton.title = themeButton.getAttribute("aria-label");
}

function renderLanguage() {
  const copy = labels[language];
  const entry = profile[language];
  const chinese = language === "zh";
  const baseName = (chinese && profile.nameZh) || profile.name;
  const name = `${baseName} (${profile.nickname})`;
  document.documentElement.lang = chinese ? "zh-CN" : "en";
  document.title = currentPage === "home" ? `${name} · ${copy.subject}` : `${copy[currentPage]} · ${name}`;
  for (const item of pageLinks) item.href = localizedPageUrl(item.href).href;
  document.querySelector(".site-nav").setAttribute("aria-label", copy.nav);
  document.querySelectorAll("[data-copy]").forEach((item) => { item.textContent = copy[item.dataset.copy]; });
  document.querySelectorAll("[data-aria]").forEach((item) => { item.setAttribute("aria-label", copy[item.dataset.aria]); });
  document.querySelectorAll("img[data-alt]").forEach((item) => { item.alt = copy[item.dataset.alt]; });
  document.querySelectorAll("[data-project-language]").forEach((item) => { item.hidden = item.dataset.projectLanguage !== language; });
  languageButton.textContent = copy.language;
  languageButton.setAttribute("aria-label", copy.languageLabel);
  languageButton.lang = chinese ? "en" : "zh-CN";
  byId("wordmark").textContent = baseName;
  for (const id of ["name", "contact-name", "footer-name"]) {
    if (byId(id)) byId(id).textContent = name;
  }
  if (currentPage === "home") {
    byId("portrait").alt = chinese ? `${name} 的个人照片` : `Portrait of ${name}`;
    byId("bio").textContent = entry.bio;
    byId("position").textContent = entry.position;
    byId("position").hidden = !entry.position;
    byId("affiliation").textContent = profile.affiliation;
    byId("affiliation").href = profile.institutionUrl;
    byId("research-list").replaceChildren(...entry.research.map((item) => node("li", item)));
    showOptionalLink(byId("cv"), profile.cv);
  }
  const scholar = `https://scholar.google.com/citations?user=${profile.scholarId}&hl=${chinese ? "zh-CN" : "en"}`;
  document.querySelectorAll("[data-scholar]").forEach((item) => { item.href = scholar; });
  if (byId("email")) {
    byId("email").textContent = profile.email;
    showOptionalLink(byId("email"), profile.email && `mailto:${profile.email}`);
    byId("email-pending").hidden = Boolean(profile.email);
    byId("contact-position").textContent = entry.position;
    byId("institution-link").textContent = profile.affiliation;
    byId("institution-link").href = profile.institutionUrl;
    const address = byId("work-address");
    address.replaceChildren(...profile.address.flatMap((line, index) => index ? [node("br"), line] : [line]));
    const map = new URL("https://www.google.com/maps/search/");
    map.searchParams.set("api", "1");
    map.searchParams.set("query", profile.address.join(", "));
    byId("contact-map").href = map.href;
    const frame = byId("contact-map-frame");
    frame.title = copy.mapTitle;
    const embed = new URL("https://maps.google.com/maps");
    embed.search = new URLSearchParams({ q: profile.address.join(", "), output: "embed", hl: chinese ? "zh-CN" : "en" });
    if (frame.getAttribute("src") !== embed.href) frame.src = embed.href;
  }
  renderNews();
  renderTravelPhotos();
  renderEducation(copy);
  renderTrips();
  renderRegions(copy);
  renderTheme();
}

function highlightNavigation() {
  for (const item of document.querySelectorAll(".site-nav a")) {
    if (item.dataset.route === currentPage) item.setAttribute("aria-current", "page");
  }
}

languageButton.addEventListener("click", () => {
  language = language === "en" ? "zh" : "en";
  const url = localizedPageUrl(window.location.href);
  if (url.protocol === "file:") {
    window.location.replace(url.href);
    return;
  }
  window.history.replaceState(window.history.state, "", url);
  renderLanguage();
});

themeButton.addEventListener("click", () => {
  theme = themeButton.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  savePreference("academic-homepage-theme", theme);
  renderTheme();
});

systemTheme.addEventListener("change", renderTheme);
renderPapers();
renderProjectPapers();
renderLanguage();
setupTravelCarousel();
highlightNavigation();
languageButton.hidden = false;
themeButton.hidden = false;
