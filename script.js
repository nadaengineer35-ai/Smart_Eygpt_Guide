/* SMART EGYPT GUIDE - Complete JavaScript */

/* 1. DATA */
const place = (name, city, governorate, category, budget, coords, imageQuery, description, story, facts) =>
    ({ name, location: `${city}, Egypt`, governorate, category: category.split(" "),
       budget: budget.split(" "), coords, imageQuery, description, story, facts });

const places = [
    place("The Pyramids of Giza", "Giza", "Giza", "history culture", "low medium high", [29.9792, 31.1342], "Great Pyramid of Giza Egypt",
        "Discover the Great Pyramids, one of the most extraordinary achievements of ancient Egyptian civilization.",
        "The Pyramids of Giza have stood for thousands of years as a symbol of ancient Egypt. They continue to inspire visitors from every corner of the world.",
        ["Home to the Great Pyramid of Khufu.", "Includes one of the Seven Wonders of the Ancient World.", "A remarkable example of ancient engineering."]),
    place("Saqqara Necropolis", "Giza", "Giza", "history", "low medium", [29.8713, 31.2165], "Step Pyramid of Djoser Saqqara Egypt",
        "Explore the ancient burial ground of Saqqara and the famous Step Pyramid of Djoser.",
        "Saqqara is one of Egypt's most important archaeological sites. Its Step Pyramid is a major milestone in pyramid architecture.",
        ["Home to the Step Pyramid of Djoser.", "One of Egypt's oldest pyramid complexes.", "Contains many ancient tombs."]),
    place("Karnak Temple", "Luxor", "Luxor", "history culture", "low medium high", [25.7188, 32.6573], "Karnak Temple Luxor Egypt",
        "Walk through an impressive temple complex filled with massive columns and ancient monuments.",
        "Karnak was developed over many centuries and became one of the most important religious centers in ancient Egypt.",
        ["Famous for its Great Hypostyle Hall.", "Dedicated mainly to the god Amun.", "One of the largest temple complexes in Egypt."]),
    place("Valley of the Kings", "Luxor", "Luxor", "history", "medium high", [25.7402, 32.6014], "Valley of the Kings Luxor Egypt",
        "Discover the royal burial place of many pharaohs of ancient Egypt.",
        "Hidden among the hills of western Thebes, its decorated tombs reveal fascinating details about ancient Egyptian beliefs.",
        ["Contains the tomb of Tutankhamun.", "Used as a royal burial ground.", "Famous for its decorated tombs."]),
    place("Abu Simbel", "Aswan", "Aswan", "history culture", "medium high", [22.3372, 31.6258], "Abu Simbel temples Egypt",
        "Admire the magnificent rock-cut temples built during the reign of Ramses II.",
        "Abu Simbel is famous for its enormous statues and its relocation project, which saved the temples from rising water.",
        ["Built during the reign of Ramses II.", "Contains two impressive temples.", "Part of a UNESCO World Heritage Site."]),
    place("Philae Temple", "Aswan", "Aswan", "history culture", "low medium high", [24.025, 32.8844], "Philae Temple Aswan Egypt",
        "Visit a beautiful ancient temple surrounded by the waters of the Nile.",
        "Philae Temple is dedicated mainly to the goddess Isis. Its island location gives it a special atmosphere.",
        ["Dedicated to the goddess Isis.", "Located on Agilkia Island.", "Relocated to protect it from flooding."]),
    place("Edfu Temple", "Edfu", "Aswan", "history culture", "low medium", [24.9779, 32.8734], "Temple of Horus Edfu Egypt",
        "Explore one of the best-preserved ancient temples in Egypt.",
        "The Temple of Edfu was dedicated to Horus and tells us much about ancient Egyptian religious traditions.",
        ["Dedicated to the god Horus.", "Known for its impressive entrance pylons.", "One of the best-preserved temples in Egypt."]),
    place("Nubian Village", "Aswan", "Aswan", "culture", "low medium", [24.063, 32.878], "Nubian Village Aswan colorful houses Egypt",
        "Experience colorful houses, traditional Nubian culture and beautiful Nile views.",
        "Nubian villages are known for their distinctive architecture, welcoming traditions and rich heritage.",
        ["Known for colorful traditional houses.", "Rich Nubian cultural heritage.", "Beautiful views of the Nile."]),
    place("Citadel of Qaitbay", "Alexandria", "Alexandria", "history culture", "low medium", [31.214, 29.8856], "Citadel of Qaitbay Alexandria Egypt",
        "Discover a historic fortress overlooking the Mediterranean Sea.",
        "The citadel was built in the fifteenth century on the site associated with the ancient Lighthouse of Alexandria.",
        ["Built in the fifteenth century.", "Overlooks the Mediterranean Sea.", "Near the site of the ancient Lighthouse."]),
    place("Bibliotheca Alexandrina", "Alexandria", "Alexandria", "culture", "low medium", [31.2089, 29.9092], "Bibliotheca Alexandrina Egypt exterior",
        "Explore a modern cultural landmark inspired by the ancient Library of Alexandria.",
        "The Bibliotheca Alexandrina celebrates knowledge, science and culture through its library, museums and exhibitions.",
        ["Opened in 2002.", "Inspired by the ancient Library of Alexandria.", "Hosts cultural and scientific activities."]),
    place("Montaza Gardens", "Alexandria", "Alexandria", "culture", "low medium", [31.2885, 30.016], "Montaza Palace Gardens Alexandria Egypt",
        "Enjoy beautiful gardens, historic architecture and Mediterranean coastal scenery.",
        "Montaza Gardens are known for their green landscapes and royal palaces overlooking the Mediterranean.",
        ["Located on Alexandria's coast.", "Known for its gardens and historic palace.", "A popular recreational destination."]),
    place("Siwa Oasis", "Matrouh", "Matrouh", "culture", "medium high", [29.2032, 25.5195], "Siwa Oasis Egypt",
        "Discover a peaceful desert oasis known for its natural beauty and distinctive local culture.",
        "Siwa is famous for its palm groves, salt lakes, traditional architecture and unique heritage.",
        ["Famous for its salt lakes.", "Known for palm trees and natural springs.", "Home to a distinctive local culture."]),
    place("Wadi Al-Hitan (Whale Valley)", "Fayoum", "Fayoum", "nature history", "low medium", [29.27, 30.04], "Wadi Al-Hitan Whale Valley Egypt",
        "Walk through a desert valley filled with fossils of ancient whales.",
        "Wadi Al-Hitan preserves fossils that show how whales evolved from land animals into sea creatures, in the middle of the desert.",
        ["A UNESCO World Heritage Site.", "Famous for ancient whale fossils.", "Part of a protected area in Fayoum."]),
    place("White Desert", "Farafra, New Valley", "New Valley", "nature", "medium high", [27.33, 28.13], "White Desert National Park Egypt",
        "See white chalk rock formations shaped by wind, and camp under the stars.",
        "The White Desert near Farafra Oasis looks like another planet, with chalk rocks that glow at sunrise and sunset.",
        ["Famous for its chalk rock formations.", "Popular for overnight desert camping.", "A protected natural area."]),
    place("Hot Air Balloons in Luxor", "Luxor", "Luxor", "adventure culture", "medium high", [25.72, 32.6], "Hot air balloon Luxor Egypt",
        "Float over temples, farmland and the Nile at sunrise.",
        "Balloon flights over Luxor's west bank start early in the morning and give a unique view of the ancient monuments.",
        ["Flights usually take place at sunrise.", "Great views of the Nile and the west bank.", "Weather can cancel flights, so keep your plans flexible."])
];

/* 2. HELPERS */
const $ = id => document.getElementById(id);
const usedImageUrls = new Set();
let egyptMapInstance = null;
const mapPlaceMarkers = {};

function showImageFallback(img) {
    const box = document.createElement("div");
    box.className = "image-unavailable";
    box.textContent = "Image temporarily unavailable";
    img.replaceWith(box);
}

function imageHTML(item, url, className = "") {
    return url
        ? `<img class="${className}" src="${url}" alt="${item.name}" onerror="showImageFallback(this)">`
        : `<div class="image-unavailable">Image temporarily unavailable</div>`;
}

/* 3. IMAGES */
async function searchCommons(query) {
    const params = new URLSearchParams({
        action: "query", generator: "search", gsrsearch: query,
        gsrnamespace: "6", gsrlimit: "30", prop: "imageinfo",
        iiprop: "url|mime", iiurlwidth: "900", format: "json", origin: "*"
    });
    const response = await fetch("https://commons.wikimedia.org/w/api.php?" + params);
    if (!response.ok) throw new Error("Image request failed");
    const data = await response.json();
    return Object.values(data.query?.pages || {})
        .sort((x, y) => x.index - y.index)
        .map(page => page.imageinfo?.[0])
        .filter(info => info?.mime === "image/jpeg")
        .map(info => info.thumburl || info.url);
}

async function searchCommons(query) {
    const params = new URLSearchParams({
        action: "query", generator: "search", gsrsearch: query,
        gsrnamespace: "6", gsrlimit: "24", prop: "imageinfo",
        iiprop: "url|mime", iiurlwidth: "900", format: "json", origin: "*"
    });
    const response = await fetch("https://commons.wikimedia.org/w/api.php?" + params);
    if (!response.ok) throw new Error("Image request failed");
    const data = await response.json();
    return Object.values(data.query?.pages || {})
        .sort((x, y) => x.index - y.index)
        .map(page => page.imageinfo?.[0])
        .filter(info => info?.mime === "image/jpeg")
        .map(info => info.thumburl || info.url);
}

async function loadImagesForPlace(item) {
    const words = item.imageQuery.split(" ");
    const queries = [item.imageQuery, words.slice(0, 3).join(" "), words.slice(0, 2).join(" ")];
    const images = [];
    for (const query of queries) {
        try {
            for (const url of await searchCommons(query)) {
                if (!images.includes(url)) images.push(url);
            }
        } catch (error) {
            console.error("Image loading error:", query, error);
        }
        if (images.length >= 6) break;
    }
    item.images = images.slice(0, 6);
}

/* 4. CARDS AND FILTER */
function getFilteredPlaces() {
    const text = $("searchInput")?.value.toLowerCase().trim() || "";
    const governorate = $("governorateFilter")?.value || "all";
    return places.filter(p =>
        `${p.name} ${p.location} ${p.description}`.toLowerCase().includes(text) &&
        (governorate === "all" || p.governorate === governorate));
}

function cardHTML(p, cardClass, extra = "") {
    return `<article class="${cardClass}">
        ${imageHTML(p, p.images?.[0], "place-image")}
        <div class="place-info">
            <h3>${p.name}</h3><p>${p.location}</p><p>${p.description}</p>${extra}
            <button type="button" class="details-btn" onclick="openDetailsByIndex(${places.indexOf(p)})">View Details</button>
        </div>
    </article>`;
}

function displayPlaces() {
    const container = $("placesContainer");
    if (!container) return;
    const list = getFilteredPlaces();
    container.innerHTML = list.length
        ? list.map(p => cardHTML(p, "place-card")).join("")
        : "<p>No destinations found.</p>";
}

/* 5. DETAILS */
function ensureModal() {
    let modal = $("placeDetailsModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "placeDetailsModal";
        modal.innerHTML = `<div class="details-modal-content">
            <button type="button" class="close-modal">&times;</button>
            <div id="detailsContent"></div></div>`;
        document.body.appendChild(modal);
    }
    modal.classList.add("details-modal");
    return modal;
}

function openDetailsByIndex(index) {
    const p = places[index];
    if (!p) return;
    const modal = ensureModal();
    const images = p.images || [];
    $("detailsContent").innerHTML = `
        <h2>${p.name}</h2><p>${p.location}</p>
        ${imageHTML(p, images[0], "details-main-image")}
        <h3>Discover the Story</h3><p>${p.story}</p>
        <h3>Photo Gallery</h3>
        <div class="details-gallery">${images.map(url => imageHTML(p, url)).join("")}</div>
        <h3>Interesting Facts</h3>
        <ul>${p.facts.map(f => `<li>${f}</li>`).join("")}</ul>`;
    modal.style.display = "block";
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeDetails() {
    const modal = $("placeDetailsModal");
    if (!modal) return;
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

/* 6. TRIP PLANNER */
function createTrip() {
    const governorate = $("tripGovernorate").value || "all";
    const type = $("tripType").value || "all";
    const days = Number($("tripDays").value);
    const result = $("tripResult");
    const error = message => result.innerHTML = `<p class="validation-error">${message}</p>`;

    if (!Number.isInteger(days) || days < 1 || days > 10) return error("Please choose from 1 to 10 days.");
    if (governorate === "all" && type === "all") return error("Please select a governorate or an experience.");

    const selected = places.filter(p =>
        (governorate === "all" || p.governorate === governorate) &&
        (type === "all" || p.category.includes(type)));
    if (!selected.length) return error("No destinations match your selections.");

    let plan;
    if (governorate === "all") {
        const names = [...new Set(selected.map(p => p.governorate))];
        plan = names.slice(0, days).map(name => ({ title: name, list: selected.filter(p => p.governorate === name) }));
    } else {
        const count = Math.min(days, selected.length);
        plan = Array.from({ length: count }, (_, day) => ({ title: governorate, list: selected.filter((_, i) => i % count === day) }));
    }

    const note = plan.length < days
        ? `<p>We have enough destinations for ${plan.length} day(s). The rest of your trip is free time.</p>` : "";

    result.innerHTML = "<h3>Your Suggested Trip</h3>" + note + plan.map((d, i) =>
        `<div class="trip-day"><h3>Day ${i + 1} - ${d.title}</h3>
         <ul>${d.list.map(p => `<li>${p.name}</li>`).join("")}</ul></div>`).join("");
}

/* 7. RECOMMENDATIONS */
function getRecommendations() {
    const governorate = $("recommendGovernorate").value || "all";
    const category = $("recommendCategory").value || "all";
    const budget = $("recommendBudget").value || "all";

    const matches = places.filter(p =>
        (governorate === "all" || p.governorate === governorate) &&
        (category === "all" || p.category.includes(category)) &&
        (budget === "all" || p.budget.includes(budget))).slice(0, 3);

    $("recommendationResult").innerHTML = matches.length
        ? `<h3>Recommended For You</h3><div class="recommendation-list">${matches.map(p => cardHTML(p, "recommendation-card")).join("")}</div>`
        : `<p class="validation-error">No matches. Try changing one of your choices.</p>`;
}

/* 8. MAP (Leaflet) */
function initMap() {
    if (!$("egyptMap") || typeof L === "undefined" || egyptMapInstance) return;
    egyptMapInstance = L.map("egyptMap").setView([27, 30.5], 6);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors"
    }).addTo(egyptMapInstance);

    places.forEach((p, index) => {
        mapPlaceMarkers[p.name] = L.marker(p.coords).addTo(egyptMapInstance).bindPopup(
            `<div class="map-popup"><h3>${p.name}</h3><p>${p.location}</p>
             <button type="button" onclick="openDetailsByIndex(${index})">View Details</button></div>`);
    });
}

function searchMap() {
    const text = document.querySelector(".map-search input")?.value.toLowerCase().trim();
    const message = document.querySelector(".map-search-message");
    const found = text && places.find(p => `${p.name} ${p.governorate} ${p.location}`.toLowerCase().includes(text));
    if (message) message.textContent = found ? "" : "Place not found.";
    if (found && egyptMapInstance) {
        egyptMapInstance.setView(found.coords, 11);
        mapPlaceMarkers[found.name].openPopup();
    }
}

/* 9. START */
function startApp() {
    displayPlaces();
    initMap();

    $("searchInput")?.addEventListener("input", displayPlaces);
    $("governorateFilter")?.addEventListener("change", displayPlaces);
    $("createTripBtn")?.addEventListener("click", createTrip);
    $("recommendBtn")?.addEventListener("click", getRecommendations);
    document.querySelector(".map-search button")?.addEventListener("click", event => {
        event.preventDefault();
        searchMap();
    });
    document.querySelector(".map-search input")?.addEventListener("keydown", event => {
        if (event.key === "Enter") { event.preventDefault(); searchMap(); }
    });
    document.addEventListener("click", event => {
        if (event.target.closest(".close-modal") || event.target.id === "placeDetailsModal") closeDetails();
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeDetails();
    });

    places.forEach(async p => {
        await loadImagesForPlace(p);
        displayPlaces();
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startApp);
} else {
    startApp();
}

/* Smart Egypt Guide - app features (load after script.js) */
const FAV_KEY = "egypt-favorites";
let favorites = [];
try { favorites = JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) {}

const favLabel = name => favorites.includes(name) ? "♥ Saved" : "♡ Save";

const baseCard = cardHTML;
cardHTML = (p, cardClass, extra = "") => baseCard(p, cardClass, extra + `
    <div class="card-actions">
        <button type="button" data-fav="${p.imageQuery}">${favLabel(p.imageQuery)}</button>
        <a href="https://www.google.com/maps/dir/?api=1&destination=${p.coords.join(",")}"
           target="_blank" rel="noopener">Directions</a>
    </div>`);

document.head.insertAdjacentHTML("beforeend", `
<style>
.card-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.card-actions > * { border: 1px solid var(--gold); border-radius: 8px; background: none;
    color: var(--gold); padding: 8px 14px; font: 600 14px Cairo, sans-serif;
    text-decoration: none; cursor: pointer; }
.sos { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 22px; }
.sos a { background: var(--bg); border: 1px solid var(--line); border-radius: 10px;
    padding: 14px; color: var(--text); text-align: center; text-decoration: none; }
.sos b { display: block; color: var(--gold); font-size: 24px; }
.phrases li { list-style: none; padding: 8px 0; border-bottom: 1px solid var(--line); }
</style>`);

const phrases = [
    ["Hello", "السلام عليكم", "es-salamu aleikum"],
    ["Thank you", "شكرا", "shokran"],
    ["How much is this?", "بكام ده؟", "bekam da?"],
    ["No, thank you", "لا شكرا", "la, shokran"],
    ["Where is...?", "فين...؟", "fein...?"]
];

document.querySelector("main").insertAdjacentHTML("beforeend", `
<section class="section-box" id="favorites">
    <div class="section-heading"><h2>My Favorites</h2></div>
    <div class="places-container" id="favoritesList"></div>
</section>
<section class="section-box" id="help">
    <div class="section-heading"><h2>Travel Help</h2><p>Tap a number to call.</p></div>
    <div class="sos">
        <a href="tel:126"><b>126</b>Tourist Police</a>
        <a href="tel:122"><b>122</b>Police</a>
        <a href="tel:123"><b>123</b>Ambulance</a>
        <a href="tel:180"><b>180</b>Fire</a>
    </div>
    <h3>Useful Arabic phrases</h3>
    <ul class="phrases">${phrases.map(([en, ar, say]) =>
        `<li>${en}: <b lang="ar">${ar}</b> (${say})</li>`).join("")}</ul>
</section>`);

document.querySelector(".nav-links")?.insertAdjacentHTML("beforeend",
    `<a href="#favorites">Favorites</a><a href="#help">Help</a>`);

function displayFavorites() {
    const saved = places.filter(p => favorites.includes(p.imageQuery));
    document.getElementById("favoritesList").innerHTML = saved.length
        ? saved.map(p => cardHTML(p, "place-card")).join("")
        : "<p>Tap ♡ Save on any place to add it here.</p>";
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-fav]");
    if (!button) return;
    const name = button.dataset.fav;
    favorites = favorites.includes(name) ? favorites.filter(n => n !== name) : [...favorites, name];
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favorites)); } catch (e) {}
    document.querySelectorAll("[data-fav]").forEach(b => b.textContent = favLabel(b.dataset.fav));
    displayFavorites();
});

// Refresh saved cards as their photos arrive
const baseDisplay = displayPlaces;
displayPlaces = () => { baseDisplay(); displayFavorites(); };
displayPlaces();


/* ===== Language: English / Arabic ===== */
let lang = "en";
try { lang = localStorage.getItem("egypt-lang") || "en"; } catch (e) {}

const morePhrases = [
    ["Hello","السلام عليكم","es-salamu aleikum"], ["Good morning","صباح الخير","sabah el-kheir"],
    ["Thank you","شكرا","shokran"], ["Please","لو سمحت","law samaht"], ["Yes / No","أيوه / لا","aywa / la"],
    ["How much is this?","بكام ده؟","bekam da?"], ["That is expensive","ده غالي","da ghali"],
    ["Where is...?","فين...؟","fein...?"], ["I want to go to...","عايز أروح...","ayez aroh..."],
    ["Stop here, please","هنا لو سمحت","hena law samaht"], ["Water","مياه","mayya"],
    ["Where is the bathroom?","فين الحمام؟","fein el-hammam?"], ["I need help","محتاج مساعدة","mehtag mosaada"],
    ["I don't understand","مش فاهم","mesh fahem"], ["Goodbye","مع السلامة","maa es-salama"]
];
document.querySelector(".phrases").innerHTML = morePhrases.map(([en, ar, say]) =>
    `<li><span class="en">${en}: </span><b lang="ar">${ar}</b><span class="en"> (${say})</span></li>`).join("");

document.querySelector(".navbar").insertAdjacentHTML("beforeend",
    `<button type="button" id="langBtn" class="gold-button">${lang === "ar" ? "English" : "العربية"}</button>`);
document.getElementById("langBtn").addEventListener("click", () => {
    try { localStorage.setItem("egypt-lang", lang === "ar" ? "en" : "ar"); } catch (e) {}
    location.reload();
});

if (lang === "ar") {
    const gov = { Giza:"الجيزة", Luxor:"الأقصر", Aswan:"أسوان", Alexandria:"الإسكندرية", Matrouh:"مطروح", Fayoum:"الفيوم", "New Valley":"الوادي الجديد" };
    const ar = [
        ["أهرامات الجيزة","اكتشف الأهرامات العظيمة، من أروع إنجازات الحضارة المصرية القديمة.","تقف أهرامات الجيزة منذ آلاف السنين رمزًا لمصر القديمة وتلهم الزوار من كل العالم.",["تضم هرم خوفو الأكبر.","منها إحدى عجائب الدنيا السبع القديمة.","مثال مذهل للهندسة القديمة."]],
        ["منطقة سقارة","استكشف جبانة سقارة وهرم زوسر المدرج الشهير.","سقارة من أهم المواقع الأثرية، وهرمها المدرج علامة فارقة في بناء الأهرامات.",["تضم هرم زوسر المدرج.","من أقدم المجموعات الهرمية.","بها مقابر قديمة كثيرة."]],
        ["معبد الكرنك","تجول في مجمع معابد مهيب بأعمدته الضخمة.","تطور الكرنك عبر قرون وصار من أهم المراكز الدينية في مصر القديمة.",["مشهور ببهو الأعمدة الكبير.","مكرس أساسًا للإله آمون.","من أكبر مجمعات المعابد في مصر."]],
        ["وادي الملوك","اكتشف مقابر ملوك مصر القديمة.","وسط تلال طيبة الغربية مقابر مزخرفة تكشف معتقدات المصريين القدماء.",["به مقبرة توت عنخ آمون.","كان جبانة ملكية.","مشهور بمقابره المزخرفة."]],
        ["أبو سمبل","شاهد المعابد المنحوتة في الصخر من عهد رمسيس الثاني.","يشتهر بتماثيله الضخمة وبمشروع نقله لحمايته من ارتفاع المياه.",["بني في عهد رمسيس الثاني.","يضم معبدين.","ضمن موقع تراث عالمي لليونسكو."]],
        ["معبد فيلة","زر معبدًا جميلًا تحيط به مياه النيل.","معبد مكرس أساسًا للإلهة إيزيس، وموقعه على جزيرة يمنحه سحرًا خاصًا.",["مكرس للإلهة إيزيس.","يقع على جزيرة أجيليكا.","نقل لحمايته من الغرق."]],
        ["معبد إدفو","استكشف واحدًا من أفضل المعابد المحفوظة في مصر.","كرس للإله حورس ويحكي الكثير عن العقائد المصرية القديمة.",["مكرس للإله حورس.","مشهور ببوابته الضخمة.","من أفضل المعابد حفظًا."]],
        ["القرية النوبية","عش البيوت الملونة والثقافة النوبية وإطلالات النيل.","تتميز القرى النوبية بعمارتها وكرم أهلها وتراثها الغني.",["بيوت ملونة تقليدية.","تراث نوبي غني.","مناظر جميلة للنيل."]],
        ["قلعة قايتباي","اكتشف حصنًا تاريخيًا يطل على البحر المتوسط.","بنيت في القرن الخامس عشر بموقع مرتبط بفنار الإسكندرية القديم.",["بنيت في القرن الخامس عشر.","تطل على البحر المتوسط.","قرب موقع الفنار القديم."]],
        ["مكتبة الإسكندرية","استكشف صرحًا ثقافيًا مستوحى من المكتبة القديمة.","تحتفي بالمعرفة والعلم والثقافة من خلال مكتبتها ومتاحفها ومعارضها.",["افتتحت عام 2002.","مستوحاة من المكتبة القديمة.","تستضيف أنشطة ثقافية وعلمية."]],
        ["حدائق المنتزه","استمتع بالحدائق والعمارة التاريخية وساحل المتوسط.","تشتهر بمساحاتها الخضراء وقصورها الملكية المطلة على البحر.",["تقع على ساحل الإسكندرية.","مشهورة بحدائقها وقصرها.","مكان ترفيهي محبوب."]],
        ["واحة سيوة","اكتشف واحة هادئة بجمالها الطبيعي وثقافتها المميزة.","تشتهر ببساتين النخيل وبحيرات الملح وعمارتها وتراثها.",["مشهورة ببحيرات الملح.","بها نخيل وعيون طبيعية.","لها ثقافة محلية مميزة."]],
        ["وادي الحيتان","تجول في وادٍ صحراوي مليء بحفريات الحيتان القديمة.","يحتفظ بحفريات توضح كيف تطورت الحيتان من حيوانات برية إلى بحرية، وسط الصحراء.",["موقع تراث عالمي لليونسكو.","مشهور بحفريات الحيتان القديمة.","جزء من محمية طبيعية بالفيوم."]],
        ["الصحراء البيضاء","شاهد تكوينات صخور طباشيرية صنعتها الرياح، وبت تحت النجوم.","تشبه الصحراء البيضاء قرب واحة الفرافرة كوكبًا آخر، وتتوهج صخورها عند الشروق والغروب.",["مشهورة بتكويناتها الطباشيرية.","محبوبة للتخييم الليلي.","منطقة محمية طبيعية."]],
        ["رحلات المناطيد في الأقصر","حلق فوق المعابد والمزارع والنيل وقت الشروق.","تبدأ رحلات المناطيد فوق البر الغربي في الأقصر مبكرًا وتمنحك منظرًا فريدًا للآثار.",["الرحلات غالبًا وقت الشروق.","مناظر رائعة للنيل والبر الغربي.","الطقس قد يلغي الرحلة، فخلّ خطتك مرنة."]]
    ];
    places.forEach((p, i) => {
        const [name, description, story, facts] = ar[i];
        Object.assign(p, { name, description, story, facts, location: `${gov[p.governorate]}، مصر` });
    });

    const dict = Object.assign({}, gov, Object.fromEntries(`Home=الرئيسية|Explore=استكشف|Map=الخريطة|Trip Planner=مخطط الرحلة|Recommendations=الترشيحات|About=عن التطبيق|Favorites=المفضلة|Help=مساعدة|EGYPT=مصر|Discover Egypt=اكتشف مصر|Explore the beauty, history and magic of Egypt. Discover unforgettable destinations and hidden treasures.=استكشف جمال مصر وتاريخها وسحرها.|Explore Places=استكشف الأماكن|Explore Historical Places=استكشف الأماكن التاريخية|Discover Egypt's most remarkable destinations.=اكتشف أروع الأماكن في مصر.|All Governorates=كل المحافظات|Explore Egypt on the Map=استكشف مصر على الخريطة|Search for a destination or governorate and discover its location.=ابحث عن مكان أو محافظة لتعرف موقعه.|Search=بحث|Select any marker to discover a destination.=اضغط على أي علامة لتكتشف المكان.|Plan Your Egyptian Adventure=خطط مغامرتك في مصر|Create a trip that matches your interests.=اعمل رحلة تناسب اهتماماتك.|Choose Governorate=اختر المحافظة|Select a Governorate=اختر محافظة|Choose Experience=اختر نوع التجربة|Select an Experience=اختر تجربة|History=تاريخ|Culture=ثقافة|Number of Days=عدد الأيام|Create My Trip=اعمل رحلتي|Find Your Perfect Destination=اعثر على وجهتك المثالية|Tell us what you like and discover places that match your interests.=قل لنا ما تحب لنرشح لك أماكن.|Preferred Governorate=المحافظة المفضلة|Any Governorate=أي محافظة|What Interests You?=ما الذي يهمك؟|All Categories=كل الأنواع|Your Budget=ميزانيتك|Any Budget=أي ميزانية|Low=قليلة|Medium=متوسطة|High=عالية|Find Destinations=رشح لي أماكن|About Smart Egypt Guide=عن دليل مصر الذكي|Smart Egypt Guide is designed to help travelers discover the beauty, history and cultural heritage of Egypt. Explore destinations, plan your journey and find remarkable places across the country.=دليل مصر الذكي يساعد المسافرين على اكتشاف جمال مصر وتاريخها وتراثها وتخطيط رحلاتهم.|Smart Egypt Guide © 2026=دليل مصر الذكي © 2026|Discover Egypt. Experience History.=اكتشف مصر وعش التاريخ.|View Details=عرض التفاصيل|♡ Save=♡ حفظ|♥ Saved=♥ محفوظ|Directions=الاتجاهات|My Favorites=أماكني المفضلة|Tap ♡ Save on any place to add it here.=اضغط ♡ حفظ على أي مكان ليظهر هنا.|Travel Help=مساعدة السائح|Tap a number to call.=اضغط على الرقم للاتصال.|Tourist Police=شرطة السياحة|Police=الشرطة|Ambulance=الإسعاف|Fire=المطافي|Useful Arabic phrases=عبارات مفيدة|Discover the Story=اعرف الحكاية|Photo Gallery=الصور|Interesting Facts=معلومات مهمة|Your Suggested Trip=رحلتك المقترحة|Recommended For You=مرشح لك|No destinations found.=لا توجد أماكن.|Place not found.=المكان غير موجود.|Image temporarily unavailable=الصورة غير متاحة|Please choose from 1 to 10 days.=اختر من يوم إلى 10 أيام.|Please select a governorate or an experience.=اختر محافظة أو تجربة.|No destinations match your selections.=لا توجد أماكن تطابق اختياراتك.|No matches. Try changing one of your choices.=لا توجد نتائج، غير أحد الاختيارات.|Search for a destination...=ابحث عن مكان...|Search for a place or governorate...=ابحث عن مكان أو محافظة...|Enter number of days=اكتب عدد الأيام|Nature=طبيعة|Adventure=مغامرة`.split("|").map(x => x.split("="))));

    const tr = text => {
        const key = text.replace(/\s+/g, " ").trim();
        if (dict[key]) return dict[key];
        return key.replace(/^Day (\d+) - (\w+)$/, (m, d, g) => `اليوم ${d} - ${gov[g] || g}`)
            .replace(/^We have enough destinations for (\d+).*$/, "الأماكن المتاحة تكفي $1 يوم، والباقي وقت حر.");
    };
    const translate = () => {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (node.parentElement.closest("script, style")) continue;
            const next = tr(node.nodeValue);
            if (next !== node.nodeValue.replace(/\s+/g, " ").trim()) node.nodeValue = next;
        }
        document.querySelectorAll("[placeholder]").forEach(el => {
            if (dict[el.placeholder]) el.placeholder = dict[el.placeholder];
        });
    };
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    displayPlaces();
    translate();
    new MutationObserver(translate).observe(document.body, { childList: true, subtree: true });
}

/* ===== Photo viewer ===== */
document.body.insertAdjacentHTML("beforeend", `<div id="lightbox">
    <button type="button" class="lb-close">&times;</button>
    <button type="button" class="lb-prev">&#10094;</button>
    <img alt="">
    <button type="button" class="lb-next">&#10095;</button></div>`);
const lightbox = document.getElementById("lightbox");
let shots = [], shot = 0;
function showShot(i) {
    shot = (i + shots.length) % shots.length;
    lightbox.querySelector("img").src = shots[shot];
    lightbox.style.display = "flex";
}
document.addEventListener("click", event => {
    const img = event.target.closest("#detailsContent img");
    if (img) {
        const all = [...document.querySelectorAll(".details-gallery img")];
        shots = all.map(x => x.src);
        showShot(Math.max(0, shots.indexOf(img.src)));
    } else if (event.target.closest(".lb-prev")) showShot(shot - 1);
    else if (event.target.closest(".lb-next")) showShot(shot + 1);
    else if (event.target === lightbox || event.target.closest(".lb-close")) lightbox.style.display = "none";
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") lightbox.style.display = "none";
});

/* No translation block in Arabic */
if (lang === "ar") {
    const list = document.querySelector(".phrases");
    list.previousElementSibling.remove();
    list.remove();
}

/* ===== Ticket prices and cost calculator ===== */
// Foreign visitor prices in EGP: [adult, student, note EN, note AR]. Collected 13 Dec 2026.
const PRICES_DATE = "13 Dec 2026";
const ticketPrices = {
    "Great Pyramid of Giza Egypt": [700, 350, "Giza Plateau entry. Entering the Great Pyramid costs extra.", "دخول هضبة الجيزة. دخول الهرم الأكبر من الداخل بتذكرة إضافية."],
    "Step Pyramid of Djoser Saqqara Egypt": [600, 300, "General Saqqara ticket. Some tombs cost extra.", "تذكرة سقارة العامة. بعض المقابر بتذكرة إضافية."],
    "Karnak Temple Luxor Egypt": [600, 300, "", ""],
    "Valley of the Kings Luxor Egypt": [750, 375, "Includes 3 tombs. Some tombs cost extra.", "تشمل 3 مقابر. بعض المقابر بتذكرة إضافية."],
    "Abu Simbel temples Egypt": [822, 445.5, "Sources differ (750 to 822). Higher price during the Sun Festival.", "المصادر مختلفة (750 إلى 822). السعر أعلى في مهرجان تعامد الشمس."],
    "Philae Temple Aswan Egypt": [550, 275, "The boat to the island is paid separately.", "المركب للجزيرة بيتدفع منفصل."],
    "Temple of Horus Edfu Egypt": [550, 275, "", ""],
    "Citadel of Qaitbay Alexandria Egypt": [200, 100, "", ""]
};

const AR = lang === "ar";
const TX = AR ? {
    title: "تكلفة التذاكر", sub: "اختر الأماكن وعدد الزوار لتعرف تكلفة التذاكر.",
    adults: "عدد البالغين", students: "عدد الطلاب", total: "إجمالي التذاكر", egp: "جنيه",
    adult: "بالغ", student: "طالب", tickets: "التذاكر", none: "السعر غير متوفر، راجع الموقع الرسمي.",
    pick: "اختر مكانًا واحدًا على الأقل.", nav: "التذاكر",
    note: `الأسعار تقريبية للزوار الأجانب بالجنيه المصري، جُمعت من مصادر عامة بتاريخ ${PRICES_DATE}، وقد تتغير في أي وقت. هذا الموقع لا يبيع تذاكر ولا يتحمل مسؤولية أي فرق في الأسعار. تأكد دائمًا من المصدر الرسمي:`
} : {
    title: "Ticket Cost Calculator", sub: "Choose places and visitors to estimate your ticket cost.",
    adults: "Adults", students: "Students", total: "Total tickets", egp: "EGP",
    adult: "Adult", student: "Student", tickets: "Tickets", none: "Price not listed. Check the official site.",
    pick: "Choose at least one place.", nav: "Tickets",
    note: `Prices are estimates for foreign visitors in Egyptian pounds, collected from public sources on ${PRICES_DATE}. They can change at any time. This site does not sell tickets and is not responsible for price differences. Always confirm with the official source:`
};
const officialLink = `<a href="https://egymonuments.gov.eg" target="_blank" rel="noopener">egymonuments.gov.eg</a>`;
const money = n => n.toLocaleString(AR ? "ar-EG" : "en-US") + " " + TX.egp;

document.getElementById("about").insertAdjacentHTML("beforebegin", `
<section class="section-box" id="tickets">
    <div class="section-heading"><h2>${TX.title}</h2><p>${TX.sub}</p></div>
    <div class="planner-form">
        <div id="ticketPlaces" class="ticket-places">${places.map((p, i) => {
            const t = ticketPrices[p.imageQuery];
            return t ? `<label class="ticket-row"><input type="checkbox" data-i="${i}">
                <span>${p.name}</span><b>${money(t[0])}</b></label>` : "";
        }).join("")}</div>
        <div class="form-group"><label for="adultsNum">${TX.adults}</label>
            <input type="number" id="adultsNum" min="0" max="99" value="1"></div>
        <div class="form-group"><label for="studentsNum">${TX.students}</label>
            <input type="number" id="studentsNum" min="0" max="99" value="0"></div>
    </div>
    <div id="ticketTotal" class="trip-result" aria-live="polite"></div>
    <p class="price-note">${TX.note} ${officialLink}</p>
</section>`);
document.querySelector(".nav-links").insertAdjacentHTML("beforeend", `<a href="#tickets">${TX.nav}</a>`);

function updateTicketTotal() {
    const adults = Math.max(0, Math.floor(Number($("adultsNum").value)) || 0);
    const students = Math.max(0, Math.floor(Number($("studentsNum").value)) || 0);
    const chosen = [...document.querySelectorAll("#ticketPlaces input:checked")].map(x => places[x.dataset.i]);
    $("ticketTotal").innerHTML = chosen.length
        ? `<div class="trip-day"><h3>${TX.total}: ${money(chosen.reduce((sum, p) => {
              const t = ticketPrices[p.imageQuery];
              return sum + t[0] * adults + t[1] * students;
          }, 0))}</h3></div>`
        : `<p>${TX.pick}</p>`;
}
document.getElementById("tickets").addEventListener("input", updateTicketTotal);
updateTicketTotal();

// Show ticket prices inside the details window
const baseOpen = openDetailsByIndex;
openDetailsByIndex = index => {
    baseOpen(index);
    const p = places[index], t = ticketPrices[p.imageQuery];
    $("detailsContent").insertAdjacentHTML("beforeend", `<h3>${TX.tickets}</h3>` + (t
        ? `<p>${TX.adult}: <b>${money(t[0])}</b> &nbsp; ${TX.student}: <b>${money(t[1])}</b></p>
           ${t[AR ? 3 : 2] ? `<p>${t[AR ? 3 : 2]}</p>` : ""}
           <p class="price-note">${TX.note} ${officialLink}</p>`
        : `<p>${TX.none}</p>`));
};

/* ===== New governorates and experiences in the menus ===== */
["governorateFilter", "tripGovernorate", "recommendGovernorate"].forEach(id => {
    const menu = $(id);
    if (!menu) return;
    ["Fayoum", "New Valley"].forEach(g => menu.insertAdjacentHTML("beforeend", `<option value="${g}">${g}</option>`));
});
["tripType", "recommendCategory"].forEach(id => {
    const menu = $(id);
    if (!menu) return;
    ["nature", "adventure"].forEach(c => menu.insertAdjacentHTML("beforeend",
        `<option value="${c}">${c[0].toUpperCase() + c.slice(1)}</option>`));
});
