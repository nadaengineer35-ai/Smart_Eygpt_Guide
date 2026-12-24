(() => {
  document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="eg-eye" viewBox="0 0 64 44"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 24Q32 4 58 24Q32 38 6 24Z"/><path d="M8 13Q32 -1 56 12"/><path d="M44 31l7 10M32 32v9"/><path d="M26 33Q18 42 12 36"/></g><circle cx="32" cy="23" r="6.5" fill="currentColor"/></symbol>
  <symbol id="eg-ankh" viewBox="0 0 28 44"><g fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><ellipse cx="14" cy="11" rx="6.5" ry="8.5"/><path d="M14 20v22M4 26h20"/></g></symbol>
  <symbol id="eg-lotus" viewBox="0 0 40 40"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M20 4Q28 16 20 30Q12 16 20 4Z"/><path d="M20 30Q4 28 3 12Q16 14 20 30Z"/><path d="M20 30Q36 28 37 12Q24 14 20 30Z"/><path d="M8 35H32"/></g></symbol>
  <symbol id="eg-sun" viewBox="0 0 48 40"><g fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"><circle cx="24" cy="12" r="7"/><path d="M4 37L24 22L44 37Z"/></g></symbol></defs></svg>`);
  const u = (id, c) => `<svg class="eg ${c || ""}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const row = `<div class="eg-divider" aria-hidden="true">${u("eg-lotus")}${u("eg-ankh")}${u("eg-eye", "big")}${u("eg-ankh")}${u("eg-lotus")}</div>`;
  document.querySelectorAll(".section-heading h2").forEach(h => h.insertAdjacentHTML("afterend", row));
  document.querySelector(".hero h1")?.insertAdjacentHTML("beforebegin", `<div class="hero-emblem" aria-hidden="true">${u("eg-sun")}${u("eg-eye", "huge")}${u("eg-sun")}</div>`);
  document.querySelectorAll(".site-footer").forEach(f => f.insertAdjacentHTML("afterbegin", row));
})();
