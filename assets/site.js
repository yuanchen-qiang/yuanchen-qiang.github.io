// Sample a layout for this visit, without saving a visitor preference.
if (preview) {
  for (const a of document.querySelectorAll('a[href^="/"]')) {
    if (["/", "/research/", "/leadership/"].includes(a.pathname)) a.search = "?theme=" + look;
  }
}
const rows = [...document.querySelectorAll(".ra details")];
const toggle = document.getElementById("expand");
if (toggle && rows.length) {
  const expanded = () => rows.every(row => row.open);
  const update = () => { toggle.textContent = expanded() ? "Collapse all" : "Expand all"; };
  toggle.addEventListener("click", () => {
    const shouldOpen = !expanded();
    rows.forEach(row => row.open = shouldOpen);
    update();
  });
  rows.forEach(row => row.addEventListener("toggle", update));
  toggle.hidden = false;
  update();
}
const menu = document.querySelector("#contents");
const headings = [...document.querySelectorAll(".body h2")];
const links = headings.map(h => {
  const section = h.closest("section") || h;
  if (!section.id) section.id = h.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const a = document.createElement("a");
  a.href = "#" + section.id;
  a.textContent = h.textContent;
  menu.appendChild(a);
  return a;
});
menu.hidden = links.length < 2;
function highlight() {
  let n = 0;
  headings.forEach((h,i) => { if (h.getBoundingClientRect().top <= 135) n = i; });
  if (window.scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) n = links.length - 1;
  links.forEach((a,i) => {
    if (i === n) a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  });
}
function openLinkedRole() {
  const target = document.getElementById(location.hash.slice(1));
  const detail = target?.querySelector("details");
  if (detail && target.classList.contains("ra")) detail.open = true;
  highlight();
}
window.addEventListener("hashchange", openLinkedRole);
window.addEventListener("scroll", highlight, {passive: true});
window.addEventListener("resize", highlight);
openLinkedRole();
