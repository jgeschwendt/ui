/* theme.js — the theme toggle every gigantic.dev docs page shares, loaded in
   <head> with no defer so a stored choice is on <html> before first paint
   rather than flashing in at the end of <body>:
     <script src="https://gigantic.dev/ui/theme.js"></script>
   An explicit choice writes data-theme; "auto" removes it and lets
   prefers-color-scheme decide. A page with an .appbar gets the control drawn
   into it; one that writes its own [data-theme-set] buttons there keeps them. */

/* The same key on every page, deliberately: they are one site under the
   server, and a theme chosen on one is the theme the others open in. */
const THEME_KEY = "ui-theme";

/* mode, title, glyph — in the control's order. The glyphs are Phosphor regular,
   the paths of icons/svg/{sun,circle-half,moon}.svg (the suite holds them
   equal), inline so a page needs no sprite symbol for its toggle. */
const THEME_MODES = [
  ["light", "light", "M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"],
  ["auto", "follow the system", "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,16.37a86.4,86.4,0,0,1,16,3V212.67a86.4,86.4,0,0,1-16,3Zm32,9.26a87.81,87.81,0,0,1,16,10.54V195.83a87.81,87.81,0,0,1-16,10.54ZM40,128a88.11,88.11,0,0,1,80-87.63V215.63A88.11,88.11,0,0,1,40,128Zm160,50.54V77.46a87.82,87.82,0,0,1,0,101.08Z"],
  ["dark", "dark", "M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"],
];

/* Blocked site data makes localStorage throw on touch; the choice then lasts
   only as long as the page, and nothing after this line notices. */
function stored(op, mode) {
  try {
    return localStorage[op](THEME_KEY, mode);
  } catch {}
}

function applyTheme(mode) {
  const root = document.documentElement;
  if (mode === "auto") root.removeAttribute("data-theme");
  else root.dataset.theme = mode;
  stored(mode === "auto" ? "removeItem" : "setItem", mode);
  for (const b of document.querySelectorAll("[data-theme-set]")) {
    b.setAttribute("aria-pressed", b.dataset.themeSet === mode);
  }
}

applyTheme(stored("getItem") || "auto");
// The buttons are not parsed yet: delegate their clicks, and press them once they exist.
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-theme-set]");
  if (b) applyTheme(b.dataset.themeSet);
});
document.addEventListener("DOMContentLoaded", () => {
  // The control goes last in the appbar, pushed right by the page's spacer or its own.
  const bar = document.querySelector(".appbar");
  if (bar && !bar.querySelector("[data-theme-set]")) {
    bar.insertAdjacentHTML(
      "beforeend",
      `${bar.querySelector(".spacer") ? "" : '<span class="spacer"></span>'}<div class="segmented" role="group" aria-label="theme">${THEME_MODES.map(([mode, title, d]) => `<button type="button" data-theme-set="${mode}" aria-pressed="false" title="${title}"><svg class="icon icon-sm" aria-hidden="true" viewBox="0 0 256 256"><path d="${d}"/></svg>${mode}</button>`).join("")}</div>`,
    );
  }
  applyTheme(document.documentElement.dataset.theme || "auto");
});
