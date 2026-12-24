(() => {
  const P = window.PRICES, at = document.querySelector("#recommendations");
  if (!P || !at) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  at.insertAdjacentHTML("beforebegin", `<section class="section-box" id="calculator">
  <div class="section-heading"><h2>Trip Cost Calculator</h2>${P.demo ? '<p class="validation-error">Demo prices, not real quotes.</p>' : ""}</div>
  <form class="planner-form" id="calcForm">
    <div class="form-group"><label for="cHotel">Hotel</label><select id="cHotel">${P.hotels.map((h,i) => `<option value="${i}">${esc(h.name)} (${h.night} EGP/night)</option>`).join("")}</select></div>
    <div class="form-group"><label for="cDays">Days (1-365)</label><input id="cDays" type="number" min="1" max="365" value="3"></div>
    <div class="form-group"><label for="cPeople">Travellers</label><input id="cPeople" type="number" min="1" max="50" value="2"></div>
    <div class="ticket-places" style="grid-column:1/-1">${Object.entries(P.tickets).map(([n,v]) => `<label class="ticket-row"><input type="checkbox" value="${v}"><span>${esc(n)}</span><b>${v} EGP</b></label>`).join("")}</div>
  </form><div class="trip-result" id="cOut" aria-live="polite"></div></section>`);
  document.querySelector('.nav-links a[href="#planner"]')?.insertAdjacentHTML("afterend", '<a href="#calculator">Cost</a>');
  const $ = s => document.querySelector(s), form = $("#calcForm");
  function calc() {
    const d = Number($("#cDays").value), n = Number($("#cPeople").value), out = $("#cOut");
    if (!Number.isInteger(d) || d < 1 || d > 365 || !Number.isInteger(n) || n < 1 || n > 50) {
      out.innerHTML = '<p class="validation-error">Enter 1-365 days and 1-50 travellers.</p>'; return;
    }
    const rooms = Math.ceil(n / 2);
    const hotel = P.hotels[$("#cHotel").value].night * d * rooms;
    const tickets = [...form.querySelectorAll(":checked[type=checkbox]")].reduce((s,x) => s + Number(x.value), 0) * n;
    const move = P.transportPerDay * d * n;
    const f = x => x.toLocaleString("en-EG") + " EGP";
    out.innerHTML = `<div class="trip-day"><p>Hotel (${rooms} room(s), ${d} night(s)): ${f(hotel)}</p><p>Tickets: ${f(tickets)}</p><p>Transport: ${f(move)}</p><h3>Total: ${f(hotel + tickets + move)}</h3>${P.whatsapp ? `<a class="gold-button" target="_blank" rel="noopener" href="https://wa.me/${P.whatsapp}?text=${encodeURIComponent(document.documentElement.lang === "ar" ? "طلب حجز: " + P.hotels[$("#cHotel").value].name + "، عدد الأيام " + d + "، المسافرين " + n + "، التكلفة التقريبية " + f(hotel + tickets + move) : "Booking request: " + P.hotels[$("#cHotel").value].name + ", days " + d + ", travellers " + n + ", estimate " + f(hotel + tickets + move))}">Book on WhatsApp</a>` : ""}</div>`;
  }
  form.addEventListener("input", calc);
  form.addEventListener("submit", e => e.preventDefault());
  calc();
})();
