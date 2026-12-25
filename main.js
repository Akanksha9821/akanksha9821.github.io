const el = (id) => document.getElementById(id);
for (const paragraph of about) add(el("story"), "p", paragraph);
if (photo) {
  const portrait = el("portrait");
  portrait.onload = () => {
    portrait.hidden = false;
    portrait.previousElementSibling.style.display = "none";
  };
  portrait.src = photo;
}
el("bio").textContent = intro;
el("edu").textContent = education;
el("github").href = github;
document
  .querySelectorAll(".email")
  .forEach((a) => (a.href = "mailto:" + email));
el("address").textContent = email + "";
function add(parent, tag, text = "", cls = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = cls;
  parent.append(node);
  return node;
}
function show(filter) {
  el("work").replaceChildren();
  for (const [title, category, year, description, tools, url] of projects) {
    if (filter !== "All" && category !== filter) continue;
    const row = add(el("work"), "article");
    add(row, "time", year);
    const heading = add(row, "div");
    add(heading, "h3", title);
    if (url) {
      const link = add(heading, "a", "GitHub", "repo");
      link.href = url;
      link.setAttribute("aria-label", title + " on GitHub");
    }
    const body = add(row, "div");
    add(body, "p", description);
    add(body, "div", tools, "tools");
  }
  document
    .querySelectorAll(".filters button")
    .forEach((b) => b.setAttribute("aria-pressed", b.textContent === filter));
}
for (const category of new Set(["All", ...projects.map((p) => p[1])])) {
  add(document.querySelector(".filters"), "button", category).onclick = () =>
    show(category);
}
show("All");
for (const [title, role, period, description] of roles) {
  const row = add(el("jobs"), "article");
  add(row, "time", period);
  const col = add(row, "div");
  add(col, "h3", title);
  add(col, "div", role, "tools");
  add(row, "p", description);
}
// Nested squares form a tapered, architectural line pattern.
const geometry = document.querySelector(".geometry");
for (let i = 0; i < 48; i++) {
  const square = document.createElementNS(geometry.namespaceURI, "rect");
  const radius = 174 * Math.pow(.956, i);
  square.setAttribute("x", -radius);
  square.setAttribute("y", -radius);
  square.setAttribute("width", radius * 2);
  square.setAttribute("height", radius * 2);
  square.setAttribute("transform", "rotate(" + (45 + i * 3.25) + ")");
  square.setAttribute("opacity", 1 - i / 58);
  geometry.append(square);
}