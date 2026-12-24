(() => {
  const at = document.querySelector("#about"); if (!at) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const maps = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const em = [["Police", "122"], ["Ambulance", "123"], ["Fire Brigade", "180"], ["Tourist Police", "126"], ["Electricity Emergency", "121"], ["Gas Emergency", "129"], ["Railway Police", "145"], ["Ministry of Health Hotline", "105"], ["Ministry of Tourism Hotline", "19654"]], sv = [["Hospitals", "hospitals near me"], ["Pharmacies", "24 hour pharmacy near me"], ["Police Stations", "police station near me"], ["Embassies", "embassies in Cairo"], ["Cinemas", "cinema near me"], ["Museums", "museums near me"], ["ATMs & Banks", "ATM near me"], ["Airports", "airport near me"]], ap = ["Cairo International Airport (CAI)", "Sphinx International Airport (SPX)", "Alexandria Borg El Arab Airport (HBE)", "Hurghada International Airport (HRG)", "Sharm El-Sheikh International Airport (SSH)", "Luxor International Airport (LXR)", "Aswan International Airport (ASW)", "Marsa Alam International Airport (RMF)", "Abu Simbel Airport (ABS)"];
  at.insertAdjacentHTML("beforebegin", `<section class="section-box" id="emergency"><div class="section-heading"><h2>Emergency Numbers</h2><p>Tap a number to call. Dial from any phone in Egypt.</p></div>
  <div class="emergency-grid">${em.map(e => `<a class="emergency-card" href="tel:${e[1]}"><span>${esc(e[0])}</span><strong>${e[1]}</strong></a>`).join("")}</div>
  <p class="price-note">Police can also be reached on 112 from a mobile phone. Numbers can change, so verify with official sources.</p></section>
  <section class="section-box" id="services"><div class="section-heading"><h2>Useful Places Near You</h2><p>Open the closest results in Google Maps.</p></div>
  <div class="service-grid">${sv.map(s => `<a class="service-card" href="${maps(s[1])}" target="_blank" rel="noopener"><strong>${esc(s[0])}</strong><span>Find nearby</span></a>`).join("")}</div>
  <h3 class="sub-title">Airports</h3><ul class="airport-list">${ap.map(a => `<li><a href="${maps(a)}" target="_blank" rel="noopener">${esc(a)}</a></li>`).join("")}</ul></section>`);
  document.querySelector('.nav-links a[href="#about"]')?.insertAdjacentHTML("beforebegin", '<a href="#emergency">Emergency</a>');
})();
