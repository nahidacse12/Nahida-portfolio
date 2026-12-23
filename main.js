const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- Light / dark theme ---------- */
const root = document.documentElement;
const themeBtn = $("#theme");
function setTheme(mode) {
  root.dataset.theme = mode;
  themeBtn.textContent = mode === "dark" ? "Light mode" : "Dark mode";
  try { localStorage.setItem("theme", mode); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

/* ---------- Mobile menu ---------- */
const menuBtn = $("#menu"), nav = $("#nav");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Close" : "Menu";
}
menuBtn.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.matches("a")) toggleMenu(false); });

/* ---------- Highlight the current section in the menu ---------- */
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  $$("#nav a").forEach(a => a.getAttribute("href") === "#" + en.target.id
    ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}), { rootMargin: "-40% 0px -55% 0px" });
$$("section[id]").forEach(s => spy.observe(s));

/* ---------- Hero: three versions of the bio, like an ad test ---------- */
const BIOS = {
  A: "I'm a Social Media Executive who plans, writes and optimizes Meta ad campaigns for online stores and service businesses.",
  B: "Ads get better when you test them. I try new copy and creatives, read the numbers, and keep what works.",
  C: "Need more sales, leads or website visitors? I build the Facebook and Instagram campaigns that go after them."
};
$$(".versions button").forEach(b => b.addEventListener("click", () => {
  $$(".versions button").forEach(x => x.setAttribute("aria-pressed", x === b));
  $("#bio").textContent = BIOS[b.dataset.v];
}));

/* ---------- Profile photo: falls back to initials until you add one ---------- */
const photo = $("#photo");
const noPhoto = () => $(".ad-image").classList.add("empty");
photo.addEventListener("error", noPhoto);
if (photo.complete && !photo.naturalWidth) noPhoto();

/* ---------- Skills bars grow when they come into view ---------- */
const grow = new IntersectionObserver((en, o) => en.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); o.disconnect(); }
}), { threshold: .25 });
grow.observe($(".funnel"));

/* ---------- Experience, education and training ---------- */
const filled = items => items.filter(x => x.title);
const education = filled(EDUCATION), training = filled(TRAINING);
[...filled(EXPERIENCE), ...education, ...training].forEach(x => {
  const row = document.createElement("article");
  row.innerHTML = '<p class="when"></p><div><h3></h3><p class="place"></p><p class="more"></p></div>';
  $(".when", row).textContent = x.years;
  $("h3", row).textContent = x.title;
  $(".place", row).textContent = x.place;
  if (x.text) $(".more", row).textContent = x.text; else $(".more", row).remove();
  $("#entries").append(row);
});
if (education.length) {
  $("#exp-title").textContent = "Experience and education";
  $("#about-education p").textContent = `${education[0].title}, ${education[0].place}`;
  $("#about-education").hidden = false;
}

/* ---------- Projects and filter ---------- */
const list = $("#project-list");
function make(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  return el;
}
function link(href, text) {
  const a = make("a", "", text);
  a.href = href; a.target = "_blank"; a.rel = "noopener";
  return a;
}
PROJECTS.forEach(p => {
  const row = make("article", "project");
  row.dataset.type = p.type;
  const main = make("div", "project-main");
  main.append(make("h3", "", p.title), make("p", "", p.text));
  const links = make("p", "project-links");
  if (p.github) links.append(link(p.github, "GitHub code"));
  if (p.live) links.append(link(p.live, "Live website"));
  if (links.childNodes.length) main.append(links);
  const side = make("div", "project-side");
  if (p.results.length) {
    const r = make("ul", "results");
    p.results.forEach(t => r.append(make("li", "", t)));
    side.append(r);
  }
  side.append(make("p", "stack", "Made with " + p.stack.join(", ")));
  row.append(main, side);
  list.append(row);
});
const filters = $("#filters");
["All", ...new Set(PROJECTS.map(p => p.type))].forEach((t, i) => {
  const b = make("button", "", t);
  b.type = "button";
  b.setAttribute("aria-pressed", i === 0);
  b.addEventListener("click", () => {
    $$("button", filters).forEach(x => x.setAttribute("aria-pressed", x === b));
    $$(".project").forEach(p => p.hidden = t !== "All" && p.dataset.type !== t);
  });
  filters.append(b);
});

/* ---------- Contact links and CV ---------- */
const contact = $("#contact-links");
[["Email", SITE.email, SITE.email && "mailto:" + SITE.email],
 ["LinkedIn", SITE.linkedin, SITE.linkedin],
 ["GitHub", SITE.github, SITE.github],
 ["Facebook", SITE.facebook, SITE.facebook]].forEach(([name, value, href]) => {
  if (!value) return;
  const li = make("li");
  li.append(make("span", "", name));
  li.append(link(href, value.replace(/^https?:\/\/(www\.)?/, "")));
  contact.append(li);
});
if (SITE.cv) { $("#cv").href = SITE.cv; $("#cv").hidden = false; }

/* ---------- Contact form: opens the visitor's email app ---------- */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, note = $("#form-note");
  const bad = [...f.elements].find(x => x.willValidate && !x.checkValidity());
  if (bad) {
    note.textContent = bad.type === "email" ? "Enter an email address like name@example.com." : `Fill in the ${bad.name} field.`;
    bad.focus();
    return;
  }
  if (!SITE.email) { note.textContent = "This form needs an email address in js/config.js before it can send."; return; }
  const body = `${f.message.value}\n\n${f.name.value}\n${f.email.value}`;
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Message from " + f.name.value)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Your email app should open with the message ready to send.";
});
