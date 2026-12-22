const $$ = <T extends Element>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const menu = document.querySelector<HTMLButtonElement>(".bar__menu")!;
const bar = document.querySelector<HTMLElement>(".bar")!;
const setMenu = (on: boolean) => { menu.setAttribute("aria-expanded", String(on)); bar.classList.toggle("is-open", on); menu.textContent = on ? "Закрити" : "Меню"; };
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
$$<HTMLAnchorElement>(".bar__nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && bar.classList.contains("is-open")) { setMenu(false); menu.focus(); } });

const slats = $$<HTMLButtonElement>(".slat");
const cap = document.querySelector<HTMLElement>(".shield__cap")!;
slats.forEach((b) => b.addEventListener("click", () => {
  slats.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  cap.querySelector("strong")!.textContent = b.dataset.big!;
  cap.querySelector("b")!.textContent = b.dataset.name!;
  cap.querySelector("i")!.textContent = b.dataset.what!;
  cap.querySelector("a")!.setAttribute("href", b.dataset.href!);
}));

const tabs = $$<HTMLButtonElement>("[role=tab]");
const pick = (t: HTMLButtonElement, focus = false) => {
  tabs.forEach((x) => {
    const on = x === t;
    x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1;
    document.getElementById(x.getAttribute("aria-controls")!)!.toggleAttribute("data-on", on);
  });
  if (focus) t.focus();
};
tabs.forEach((t, i) => {
  t.addEventListener("click", () => pick(t));
  t.addEventListener("keydown", (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); pick(tabs[(i + step + tabs.length) % tabs.length], true); }
  });
});
