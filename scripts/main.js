// Renders the content in data.js into the page.

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function renderText() {
  document.querySelectorAll("[data-fill]").forEach((node) => {
    const value = SITE[node.dataset.fill];
    if (value) node.textContent = value;
  });
  document.title = `${SITE.name} — Portfolio`;
  document.getElementById("year").textContent = new Date().getFullYear();
}

function renderAbout() {
  const box = document.getElementById("about-text");
  SITE.about.forEach((para) => box.appendChild(el("p", "", para)));
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  SITE.projects.forEach((p) => {
    const card = el("article", "card");

    if (p.image) {
      const img = el("img", "card-image");
      img.src = p.image;
      img.alt = p.title;
      img.loading = "lazy";
      card.appendChild(img);
    }

    const body = el("div", "card-body");
    body.appendChild(el("h3", "", p.title));
    body.appendChild(el("p", "", p.description));

    const tags = el("ul", "tags");
    (p.tags || []).forEach((t) => tags.appendChild(el("li", "", t)));
    body.appendChild(tags);

    if (p.link) {
      const a = el("a", "card-link", "View project →");
      a.href = p.link;
      a.target = "_blank";
      a.rel = "noopener";
      body.appendChild(a);
    }

    card.appendChild(body);
    grid.appendChild(card);
  });
}

function renderHighlights() {
  const list = document.getElementById("highlight-list");
  (SITE.highlights || []).forEach((h) => {
    const li = el("li");
    li.appendChild(el("span", "", h));
    list.appendChild(li);
  });
}

function renderSkills() {
  const box = document.getElementById("skill-groups");
  SITE.skills.forEach((s) => {
    const group = el("div", "skill-group");
    group.appendChild(el("h3", "", s.group));
    const list = el("ul", "tags");
    s.items.forEach((i) => list.appendChild(el("li", "", i)));
    group.appendChild(list);
    box.appendChild(group);
  });
}

function renderContact() {
  const list = document.getElementById("contact-links");
  SITE.contact.forEach((c) => {
    const li = el("li");
    const a = el("a", "btn", c.label);
    a.href = c.href;
    if (!c.href.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    li.appendChild(a);
    list.appendChild(li);
  });
}

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
}

// Hide any section (and its nav link / hero button) that has no content yet.
function hideEmptySections() {
  ["about", "projects", "highlights", "skills", "contact"].forEach((id) => {
    if (SITE[id] && SITE[id].length) return;
    document.getElementById(id).hidden = true;
    document.querySelectorAll(`a[href="#${id}"]`).forEach((a) => {
      (a.closest("li") || a).hidden = true;
    });
  });
}

renderText();
hideEmptySections();
renderAbout();
renderProjects();
renderHighlights();
renderSkills();
renderContact();
setupNav();
