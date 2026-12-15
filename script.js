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
        "The Temple of Edfu is dedicated to Horus. Construction started in 237 BC under Ptolemy III and was finished in 57 BC under Ptolemy XII.",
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
        ["Flights usually take place at sunrise.", "Great views of the Nile and the west bank.", "Weather can cancel flights, so keep your plans flexible."]),
    place("Luxor Temple", "Luxor", "Luxor", "history culture", "low medium high", [25.6995, 32.6391], "Luxor Temple Egypt",
        "Visit a grand temple on the Nile that is beautifully lit at night.",
        "Luxor Temple was begun around 1400 BC. Its core was built by Amenhotep III, and Ramses II added the Great Court. It was used for the yearly Opet Festival and linked to Karnak by a processional way lined with sphinxes.",
        ["Built mainly by Amenhotep III and Ramses II.", "Linked to Karnak by the Avenue of Sphinxes.", "Lit up beautifully at night."]),
    place("Temple of Hatshepsut", "Luxor", "Luxor", "history culture", "low medium high", [25.738, 32.6065], "Temple of Hatshepsut Deir el-Bahari",
        "See a terraced temple built into the cliffs for a female pharaoh.",
        "Built for Queen Hatshepsut, who ruled about 1479 to 1458 BC (sources differ slightly), at Deir el-Bahari. It was designed by Senenmut, and its ancient name, Djeser-djeseru, means 'the Holy of Holies'. Its colonnaded terraces rise against the cliffs behind it.",
        ["Built for Queen Hatshepsut.", "Designed in terraces with long colonnades.", "Reliefs show an expedition to the land of Punt."]),
    place("Colossi of Memnon", "Luxor", "Luxor", "history", "low medium", [25.7208, 32.6103], "Colossi of Memnon Luxor",
        "Stand beside two giant statues that once guarded a vast temple.",
        "These two statues show Amenhotep III and were made around 1350 BC. They guarded the entrance to his huge mortuary temple. The Greeks named them Memnon, after a hero of the Trojan War.",
        ["Statues of Amenhotep III.", "Each is roughly 18 to 20 meters tall (sources differ).", "Named by Greeks after the hero Memnon."]),
    place("Dendera Temple", "Dendera", "Qena", "history culture", "low medium", [26.1417, 32.67], "Dendera Temple Egypt",
        "Look up at a famous temple ceiling painted with the sky and the zodiac.",
        "The temple is dedicated to the goddess Hathor. The present building was begun in 54 BC under Ptolemy XII and completed under the Roman emperor Tiberius, on an older sacred site.",
        ["Dedicated to the goddess Hathor.", "Famous for its painted astronomical ceilings.", "Very well preserved."]),
    place("Kom Ombo Temple", "Kom Ombo", "Aswan", "history culture", "low medium", [24.4519, 32.9285], "Kom Ombo Temple Egypt",
        "Explore a rare double temple on the bank of the Nile.",
        "Built mostly in the Ptolemaic period, starting under Ptolemy VI Philometor in the early 2nd century BC, for two gods: Sobek, the crocodile god, and Horus the Elder. The temple is symmetrical, with two entrances and two sanctuaries.",
        ["A double temple for Sobek and Horus.", "Sobek was the crocodile god and Haroeris the falcon-headed sky god.", "Sits right on the Nile."]),
    place("Grand Egyptian Museum", "Giza", "Giza", "history culture", "medium high", [29.9947, 31.119], "Grand Egyptian Museum Giza",
        "Visit the world's largest museum for a single civilization, near the pyramids.",
        "The museum was built a short distance from the Giza Pyramids and held its official opening ceremony on 1 November 2025, after a partial opening in October 2024. It displays the full Tutankhamun collection.",
        ["Houses Tutankhamun's treasures.", "Next to the Giza Pyramids.", "Opened officially on 1 November 2025."]),
    place("Dahshur Pyramids", "Dahshur", "Giza", "history", "low medium", [29.7905, 31.209], "Dahshur Pyramids Egypt",
        "See the Bent Pyramid and the Red Pyramid in a quiet desert site.",
        "Built by King Sneferu, around 2600 BC. The Bent Pyramid changed its angle while being built, and the Red Pyramid is considered the first true smooth-sided pyramid.",
        ["Built by King Sneferu.", "The Bent Pyramid has two different slopes.", "Much quieter than Giza."]),
    place("Citadel of Salah El-Din", "Cairo", "Cairo", "history culture", "low medium", [30.0287, 31.2611], "Cairo Citadel Egypt",
        "Climb a medieval fortress with the Muhammad Ali Mosque and views of Cairo.",
        "Salah El-Din (Saladin) began it in 1176 to defend Cairo against the Crusaders. Muhammad Ali Pasha built the Alabaster Mosque on it between 1830 and 1848.",
        ["Started by Saladin in 1176.", "Home to the Muhammad Ali Mosque.", "Great views over Cairo."]),
    place("Hurghada", "Hurghada", "Red Sea", "beach nature", "medium high", [27.2579, 33.8116], "Hurghada Red Sea Egypt",
        "Enjoy Red Sea beaches, snorkeling and boat trips to Giftun Island.",
        "Hurghada grew from a small fishing village into one of Egypt's biggest Red Sea resort cities, known for coral reefs and diving.",
        ["Popular for diving and snorkeling.", "Boat trips to Giftun Island.", "Many resorts along the coast."]),
    place("Sharm El-Sheikh", "Sharm El-Sheikh", "South Sinai", "beach nature", "medium high", [27.9158, 34.33], "Sharm El Sheikh Egypt",
        "Dive among coral reefs and relax in a famous Red Sea resort city.",
        "Sharm El-Sheikh sits at the southern tip of the Sinai Peninsula, between desert mountains and the Red Sea, and is known for its coral reefs.",
        ["Famous coral reefs.", "Naama Bay is a popular area.", "A base for trips to Ras Mohammed."]),
    place("Dahab", "Dahab", "South Sinai", "beach adventure", "low medium", [28.496, 34.5133], "Dahab Sinai Egypt",
        "Relax in a laid-back seaside town loved by divers and windsurfers.",
        "Dahab is a calm coastal town on the Gulf of Aqaba, known for diving, snorkeling and windsurfing. The Blue Hole is a famous dive site, but it is dangerous and only for experienced divers.",
        ["Popular for diving and windsurfing.", "Relaxed town atmosphere.", "The Blue Hole is for experienced divers only."]),
    place("Marsa Alam", "Marsa Alam", "Red Sea", "beach nature", "medium high", [25.0676, 34.8789], "Marsa Alam Red Sea Egypt",
        "Snorkel in quiet reefs and see sea life in the southern Red Sea.",
        "Marsa Alam is a quieter coastal area in the south, known for healthy reefs and places like Abu Dabbab, where dugongs and sea turtles are often seen.",
        ["Quieter than northern resorts.", "Known for reefs and sea turtles.", "Abu Dabbab is famous for dugongs."]),
    place("Ras Mohammed National Park", "Sharm El-Sheikh", "South Sinai", "nature beach", "medium high", [27.7333, 34.25], "Ras Mohammed National Park",
        "Dive in one of the richest marine parks in the Red Sea.",
        "Ras Mohammed was declared a national park in 1983, the first in Egypt, to protect its coral reefs and marine life at the tip of Sinai.",
        ["Egypt's first national park, from 1983.", "Rich coral reefs.", "Short trip from Sharm El-Sheikh."]),
    place("Marsa Matrouh Beaches", "Marsa Matrouh", "Matrouh", "beach", "low medium", [31.3543, 27.2373], "Marsa Matrouh beach Egypt",
        "Swim in calm turquoise water on the Mediterranean coast.",
        "Marsa Matrouh is a Mediterranean city known for calm, clear bays such as Cleopatra Beach and Agiba Beach. It is a popular summer destination.",
        ["Calm turquoise bays.", "Cleopatra and Agiba beaches.", "Busiest in summer."]),
    place("Saint Catherine's Monastery", "Saint Catherine", "South Sinai", "history nature", "low medium", [28.5558, 33.976], "Saint Catherine's Monastery Sinai",
        "Visit one of the world's oldest working monasteries at the foot of Mount Sinai.",
        "The monastery was built between 548 and 565 AD under Emperor Justinian I, around the place traditionally linked with Moses and the burning bush. It became a UNESCO World Heritage Site in 2002.",
        ["Built between 548 and 565 AD.", "A UNESCO World Heritage Site since 2002.", "One of the oldest continuously inhabited Christian monasteries."]),
    place("Temple of Seti I at Abydos", "Abydos", "Sohag", "history culture", "low medium", [26.185, 31.919], "Temple of Seti I Abydos",
        "Read the names of 76 ancient kings carved on a temple wall.",
        "Seti I, who ruled about 1290 to 1279 BC, started this temple, and his son Ramses II completed it. A hallway holds the Abydos King List, which names 76 kings of ancient Egypt.",
        ["Started by Seti I and completed by Ramses II.", "Home to the Abydos King List with 76 kings.", "Built on ground linked to the god Osiris."]),
    place("Medinet Habu", "Luxor", "Luxor", "history culture", "low medium", [25.7197, 32.6003], "Medinet Habu Luxor",
        "Walk through the great temple of Ramses III on Luxor's west bank.",
        "Medinet Habu is the mortuary temple of Ramses III, built in the mid-12th century BC. Its entrance gateway and walls are covered with hieroglyphs and reliefs.",
        ["Mortuary temple of Ramses III.", "Built in the mid-12th century BC.", "Walls covered with reliefs and hieroglyphs."])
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
async function commonsRequest(extra, attempt = 1) {
    const params = new URLSearchParams({
        action: "query", gsrnamespace: "6", prop: "imageinfo",
        iiprop: "url|mime", iiurlwidth: "900", format: "json", origin: "*", ...extra
    });
    try {
        const response = await fetch("https://commons.wikimedia.org/w/api.php?" + params);
        if (!response.ok) throw new Error("Status " + response.status);
        const data = await response.json();
        return Object.values(data.query?.pages || {})
            .map(page => page.imageinfo?.[0])
            .filter(info => info?.mime === "image/jpeg")
            .map(info => info.thumburl || info.url);
    } catch (error) {
        if (attempt < 2) {
            await new Promise(done => setTimeout(done, 1500));
            return commonsRequest(extra, attempt + 1);
        }
        console.error("Image loading error:", error);
        return [];
    }
}

async function loadImagesForPlace(item) {
    const words = item.imageQuery.split(" ");
    const requests = [
        { generator: "search", gsrsearch: item.imageQuery, gsrlimit: "24" },
        { generator: "search", gsrsearch: words.slice(0, 3).join(" "), gsrlimit: "24" },
        { generator: "categorymembers", gcmtitle: "Category:" + words.slice(0, 2).join(" "), gcmtype: "file", gcmlimit: "30" }
    ];
    const images = [];
    for (const request of requests) {
        for (const url of await commonsRequest(request)) {
            if (!images.includes(url)) images.push(url);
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

    (async () => {
        for (const p of places) {
            await loadImagesForPlace(p);
            displayPlaces();
        }
    })();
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
    const gov = { Giza:"الجيزة", Luxor:"الأقصر", Aswan:"أسوان", Alexandria:"الإسكندرية", Matrouh:"مطروح", Fayoum:"الفيوم", "New Valley":"الوادي الجديد", Ismailia:"الإسماعيلية", Qena:"قنا", Sohag:"سوهاج", Cairo:"القاهرة", "Red Sea":"البحر الأحمر", "South Sinai":"جنوب سيناء" };
    const ar = [
        ["أهرامات الجيزة","اكتشف الأهرامات العظيمة، من أروع إنجازات الحضارة المصرية القديمة.","تقف أهرامات الجيزة منذ آلاف السنين رمزًا لمصر القديمة وتلهم الزوار من كل العالم.",["تضم هرم خوفو الأكبر.","منها إحدى عجائب الدنيا السبع القديمة.","مثال مذهل للهندسة القديمة."]],
        ["منطقة سقارة","استكشف جبانة سقارة وهرم زوسر المدرج الشهير.","سقارة من أهم المواقع الأثرية، وهرمها المدرج علامة فارقة في بناء الأهرامات.",["تضم هرم زوسر المدرج.","من أقدم المجموعات الهرمية.","بها مقابر قديمة كثيرة."]],
        ["معبد الكرنك","تجول في مجمع معابد مهيب بأعمدته الضخمة.","تطور الكرنك عبر قرون وصار من أهم المراكز الدينية في مصر القديمة.",["مشهور ببهو الأعمدة الكبير.","مكرس أساسًا للإله آمون.","من أكبر مجمعات المعابد في مصر."]],
        ["وادي الملوك","اكتشف مقابر ملوك مصر القديمة.","وسط تلال طيبة الغربية مقابر مزخرفة تكشف معتقدات المصريين القدماء.",["به مقبرة توت عنخ آمون.","كان جبانة ملكية.","مشهور بمقابره المزخرفة."]],
        ["أبو سمبل","شاهد المعابد المنحوتة في الصخر من عهد رمسيس الثاني.","يشتهر بتماثيله الضخمة وبمشروع نقله لحمايته من ارتفاع المياه.",["بني في عهد رمسيس الثاني.","يضم معبدين.","ضمن موقع تراث عالمي لليونسكو."]],
        ["معبد فيلة","زر معبدًا جميلًا تحيط به مياه النيل.","معبد مكرس أساسًا للإلهة إيزيس، وموقعه على جزيرة يمنحه سحرًا خاصًا.",["مكرس للإلهة إيزيس.","يقع على جزيرة أجيليكا.","نقل لحمايته من الغرق."]],
        ["معبد إدفو","استكشف واحدًا من أفضل المعابد المحفوظة في مصر.","مكرس للإله حورس. بدأ بناؤه عام 237 ق.م في عهد بطليموس الثالث وانتهى عام 57 ق.م في عهد بطليموس الثاني عشر.",["مكرس للإله حورس.","مشهور ببوابته الضخمة.","من أفضل المعابد حفظًا."]],
        ["القرية النوبية","عش البيوت الملونة والثقافة النوبية وإطلالات النيل.","تتميز القرى النوبية بعمارتها وكرم أهلها وتراثها الغني.",["بيوت ملونة تقليدية.","تراث نوبي غني.","مناظر جميلة للنيل."]],
        ["قلعة قايتباي","اكتشف حصنًا تاريخيًا يطل على البحر المتوسط.","بنيت في القرن الخامس عشر بموقع مرتبط بفنار الإسكندرية القديم.",["بنيت في القرن الخامس عشر.","تطل على البحر المتوسط.","قرب موقع الفنار القديم."]],
        ["مكتبة الإسكندرية","استكشف صرحًا ثقافيًا مستوحى من المكتبة القديمة.","تحتفي بالمعرفة والعلم والثقافة من خلال مكتبتها ومتاحفها ومعارضها.",["افتتحت عام 2002.","مستوحاة من المكتبة القديمة.","تستضيف أنشطة ثقافية وعلمية."]],
        ["حدائق المنتزه","استمتع بالحدائق والعمارة التاريخية وساحل المتوسط.","تشتهر بمساحاتها الخضراء وقصورها الملكية المطلة على البحر.",["تقع على ساحل الإسكندرية.","مشهورة بحدائقها وقصرها.","مكان ترفيهي محبوب."]],
        ["واحة سيوة","اكتشف واحة هادئة بجمالها الطبيعي وثقافتها المميزة.","تشتهر ببساتين النخيل وبحيرات الملح وعمارتها وتراثها.",["مشهورة ببحيرات الملح.","بها نخيل وعيون طبيعية.","لها ثقافة محلية مميزة."]],
        ["وادي الحيتان","تجول في وادٍ صحراوي مليء بحفريات الحيتان القديمة.","يحتفظ بحفريات توضح كيف تطورت الحيتان من حيوانات برية إلى بحرية، وسط الصحراء.",["موقع تراث عالمي لليونسكو.","مشهور بحفريات الحيتان القديمة.","جزء من محمية طبيعية بالفيوم."]],
        ["الصحراء البيضاء","شاهد تكوينات صخور طباشيرية صنعتها الرياح، وبت تحت النجوم.","تشبه الصحراء البيضاء قرب واحة الفرافرة كوكبًا آخر، وتتوهج صخورها عند الشروق والغروب.",["مشهورة بتكويناتها الطباشيرية.","محبوبة للتخييم الليلي.","منطقة محمية طبيعية."]],
        ["رحلات المناطيد في الأقصر","حلق فوق المعابد والمزارع والنيل وقت الشروق.","تبدأ رحلات المناطيد فوق البر الغربي في الأقصر مبكرًا وتمنحك منظرًا فريدًا للآثار.",["الرحلات غالبًا وقت الشروق.","مناظر رائعة للنيل والبر الغربي.","الطقس قد يلغي الرحلة، فخلّ خطتك مرنة."]],
        ["معبد الأقصر","زر معبدًا ضخمًا على النيل يضيء بجمال ليلًا.","بدأ بناؤه نحو 1400 ق.م. وبنى أمنحتب الثالث نواته وأضاف رمسيس الثاني الفناء الكبير. وكان يُستخدم في عيد الأوبت السنوي ويربطه بالكرنك طريق مصفوف بالكباش.",["بناه أمنحتب الثالث ورمسيس الثاني.","يتصل بالكرنك بطريق الكباش.","يضاء بشكل جميل ليلًا."]],
        ["معبد حتشبسوت","شاهد معبدًا مدرجًا منحوتًا في الجبل لفرعونة امرأة.","بُني للملكة حتشبسوت التي حكمت نحو 1479 إلى 1458 ق.م (والمصادر تختلف قليلًا) في الدير البحري. صممه سننموت، واسمه القديم جسر جسرو ومعناه قدس الأقداس. وتتدرج أعمدته في مدرجات أمام الجبل.",["بُني للملكة حتشبسوت.","مصمم في مدرجات وأعمدة طويلة.","نقوش تصور رحلة إلى بلاد بونت."]],
        ["تمثالا ممنون","قف بجوار تمثالين عملاقين كانا يحرسان معبدًا ضخمًا.","التمثالان لأمنحتب الثالث ونُحتا نحو 1350 ق.م، وكانا يحرسان مدخل معبده الجنائزي الضخم. وسماهما الإغريق ممنون نسبة إلى بطل من حرب طروادة.",["تمثالان لأمنحتب الثالث.","ارتفاع كل منهما نحو 18 إلى 20 مترًا (والمصادر تختلف).","سماهما الإغريق نسبة إلى البطل ممنون."]],
        ["معبد دندرة","انظر إلى سقف معبد شهير مرسوم عليه السماء والأبراج.","المعبد مكرس للإلهة حتحور. بدأ بناء المبنى الحالي عام 54 ق.م في عهد بطليموس الثاني عشر، وأتمه الإمبراطور الروماني تيبريوس، على موقع مقدس أقدم.",["مكرس للإلهة حتحور.","مشهور بسقوفه الفلكية المرسومة.","محفوظ بشكل ممتاز."]],
        ["معبد كوم أمبو","استكشف معبدًا مزدوجًا نادرًا على ضفة النيل.","بُني معظمه في العصر البطلمي نحو القرن الثاني ق.م لإلهين هما سوبك إله التمساح وحورس الأكبر. والمعبد متماثل بمدخلين وقدسين.",["معبد مزدوج لسوبك وحورس.","سوبك إله برأس تمساح، وحورس الأكبر إله السماء برأس صقر.","يقع مباشرة على النيل."]],
        ["المتحف المصري الكبير","زر أكبر متحف في العالم لحضارة واحدة بجوار الأهرامات.","بُني المتحف على مسافة قصيرة من أهرامات الجيزة وأُقيم حفل افتتاحه الرسمي في 1 نوفمبر 2025، بعد افتتاح جزئي في أكتوبر 2024. ويعرض مجموعة توت عنخ آمون كاملة.",["يضم كنوز توت عنخ آمون.","بجوار أهرامات الجيزة.","افتُتح رسميًا في 1 نوفمبر 2025."]],
        ["أهرامات دهشور","شاهد الهرم المنحني والهرم الأحمر في موقع صحراوي هادئ.","بناها الملك سنفرو نحو 2600 ق.م. غيّر الهرم المنحني زاويته أثناء البناء، ويُعد الهرم الأحمر أول هرم حقيقي بجوانب ملساء.",["بناها الملك سنفرو.","الهرم المنحني له ميلان مختلفان.","أهدأ بكثير من الجيزة."]],
        ["قلعة صلاح الدين","اصعد إلى قلعة من العصور الوسطى بها مسجد محمد علي وإطلالة على القاهرة.","بدأ بناءها صلاح الدين عام 1176 للدفاع عن القاهرة ضد الصليبيين. وبنى محمد علي باشا فيها المسجد بين 1830 و1848.",["بدأها صلاح الدين عام 1176.","تضم مسجد محمد علي.","إطلالة رائعة على القاهرة."]],
        ["الغردقة","استمتع بشواطئ البحر الأحمر والغطس ورحلات جزيرة الجفتون.","نمت الغردقة من قرية صيد صغيرة إلى واحدة من أكبر مدن المنتجعات على البحر الأحمر، وتشتهر بالشعاب المرجانية والغوص.",["مشهورة بالغطس والسنوركل.","رحلات بحرية إلى جزيرة الجفتون.","منتجعات كثيرة على الساحل."]],
        ["شرم الشيخ","اغطس بين الشعاب المرجانية واسترح في مدينة سياحية شهيرة.","تقع شرم الشيخ جنوب شبه جزيرة سيناء بين جبال الصحراء والبحر الأحمر، وتشتهر بشعابها المرجانية.",["شعاب مرجانية مشهورة.","خليج نعمة منطقة شهيرة.","نقطة انطلاق لرحلات رأس محمد."]],
        ["دهب","استرح في بلدة ساحلية هادئة يحبها الغواصون وراكبو الأمواج.","دهب بلدة هادئة على خليج العقبة تشتهر بالغوص والسنوركل وركوب الأمواج بالرياح. والبلو هول موقع غوص شهير لكنه خطير ومخصص للغواصين المحترفين فقط.",["مشهورة بالغوص وركوب الأمواج.","أجواء هادئة.","البلو هول للغواصين المحترفين فقط."]],
        ["مرسى علم","استمتع بالسنوركل في شعاب هادئة وشاهد الحياة البحرية في جنوب البحر الأحمر.","مرسى علم منطقة ساحلية أهدأ في الجنوب، تشتهر بشعاب صحية ومواقع مثل أبو دباب حيث يُشاهد أحيانًا الأطوم والسلاحف البحرية.",["أهدأ من منتجعات الشمال.","مشهورة بالشعاب والسلاحف.","أبو دباب مشهور بالأطوم."]],
        ["محمية رأس محمد","اغطس في واحدة من أغنى المحميات البحرية في البحر الأحمر.","أُعلن رأس محمد محمية طبيعية عام 1983، وهي الأولى في مصر، لحماية شعابه المرجانية وحياته البحرية عند طرف سيناء.",["أول محمية طبيعية في مصر، منذ 1983.","شعاب مرجانية غنية.","رحلة قصيرة من شرم الشيخ."]],
        ["شواطئ مرسى مطروح","اسبح في مياه فيروزية هادئة على ساحل المتوسط.","مرسى مطروح مدينة على المتوسط تشتهر بخلجان هادئة صافية مثل شاطئ كليوباترا وشاطئ عجيبة، وهي وجهة صيفية شهيرة.",["خلجان فيروزية هادئة.","شاطئا كليوباترا وعجيبة.","أكثر ازدحامًا في الصيف."]],
        ["دير سانت كاترين","زر واحدًا من أقدم الأديرة العاملة في العالم عند سفح جبل سيناء.","بُني الدير بين عامي 548 و565م في عهد الإمبراطور جستنيان الأول، حول المكان المرتبط في التقليد بموسى والعليقة المشتعلة. وأُدرج في قائمة التراث العالمي لليونسكو عام 2002.",["بُني بين 548 و565م.","موقع تراث عالمي لليونسكو منذ 2002.","من أقدم الأديرة المسيحية المأهولة باستمرار."]],
        ["معبد سيتي الأول في أبيدوس","اقرأ أسماء 76 ملكًا قديمًا منقوشة على جدار معبد.","بدأ سيتي الأول، الذي حكم نحو 1290 إلى 1279 ق.م، بناء هذا المعبد وأتمه ابنه رمسيس الثاني. وفي ممر منه قائمة أبيدوس للملوك التي تذكر 76 ملكًا من مصر القديمة.",["بدأه سيتي الأول وأتمه رمسيس الثاني.","يضم قائمة أبيدوس بأسماء 76 ملكًا.","مبني على أرض مرتبطة بالإله أوزيريس."]],
        ["مدينة هابو","تجول في معبد رمسيس الثالث الكبير على البر الغربي للأقصر.","مدينة هابو هو المعبد الجنائزي لرمسيس الثالث، بُني في منتصف القرن الثاني عشر ق.م، وتغطي بوابته وجدرانه كتابات هيروغليفية ونقوش بارزة.",["المعبد الجنائزي لرمسيس الثالث.","بُني في منتصف القرن الثاني عشر ق.م.","جدران مغطاة بالنقوش والهيروغليفية."]]
    ];
    places.forEach((p, i) => {
        const [name, description, story, facts] = ar[i];
        Object.assign(p, { name, description, story, facts, location: `${gov[p.governorate]}، مصر` });
    });

    const dict = Object.assign({}, gov, Object.fromEntries(`Home=الرئيسية|Explore=استكشف|Map=الخريطة|Trip Planner=مخطط الرحلة|Recommendations=الترشيحات|About=عن التطبيق|Favorites=المفضلة|Help=مساعدة|EGYPT=مصر|Discover Egypt=اكتشف مصر|Explore the beauty, history and magic of Egypt. Discover unforgettable destinations and hidden treasures.=استكشف جمال مصر وتاريخها وسحرها.|Explore Places=استكشف الأماكن|Explore Historical Places=استكشف الأماكن التاريخية|Discover Egypt's most remarkable destinations.=اكتشف أروع الأماكن في مصر.|All Governorates=كل المحافظات|Explore Egypt on the Map=استكشف مصر على الخريطة|Search for a destination or governorate and discover its location.=ابحث عن مكان أو محافظة لتعرف موقعه.|Search=بحث|Select any marker to discover a destination.=اضغط على أي علامة لتكتشف المكان.|Plan Your Egyptian Adventure=خطط مغامرتك في مصر|Create a trip that matches your interests.=اعمل رحلة تناسب اهتماماتك.|Choose Governorate=اختر المحافظة|Select a Governorate=اختر محافظة|Choose Experience=اختر نوع التجربة|Select an Experience=اختر تجربة|History=تاريخ|Culture=ثقافة|Number of Days=عدد الأيام|Create My Trip=اعمل رحلتي|Find Your Perfect Destination=اعثر على وجهتك المثالية|Tell us what you like and discover places that match your interests.=قل لنا ما تحب لنرشح لك أماكن.|Preferred Governorate=المحافظة المفضلة|Any Governorate=أي محافظة|What Interests You?=ما الذي يهمك؟|All Categories=كل الأنواع|Your Budget=ميزانيتك|Any Budget=أي ميزانية|Low=قليلة|Medium=متوسطة|High=عالية|Find Destinations=رشح لي أماكن|About Smart Egypt Guide=عن دليل مصر الذكي|Smart Egypt Guide is designed to help travelers discover the beauty, history and cultural heritage of Egypt. Explore destinations, plan your journey and find remarkable places across the country.=دليل مصر الذكي يساعد المسافرين على اكتشاف جمال مصر وتاريخها وتراثها وتخطيط رحلاتهم.|Smart Egypt Guide © 2026=دليل مصر الذكي © 2026|Discover Egypt. Experience History.=اكتشف مصر وعش التاريخ.|View Details=عرض التفاصيل|♡ Save=♡ حفظ|♥ Saved=♥ محفوظ|Directions=الاتجاهات|My Favorites=أماكني المفضلة|Tap ♡ Save on any place to add it here.=اضغط ♡ حفظ على أي مكان ليظهر هنا.|Travel Help=مساعدة السائح|Tap a number to call.=اضغط على الرقم للاتصال.|Tourist Police=شرطة السياحة|Police=الشرطة|Ambulance=الإسعاف|Fire=المطافي|Useful Arabic phrases=عبارات مفيدة|Discover the Story=اعرف الحكاية|Photo Gallery=الصور|Interesting Facts=معلومات مهمة|Your Suggested Trip=رحلتك المقترحة|Recommended For You=مرشح لك|No destinations found.=لا توجد أماكن.|Place not found.=المكان غير موجود.|Image temporarily unavailable=الصورة غير متاحة|Please choose from 1 to 10 days.=اختر من يوم إلى 10 أيام.|Please select a governorate or an experience.=اختر محافظة أو تجربة.|No destinations match your selections.=لا توجد أماكن تطابق اختياراتك.|No matches. Try changing one of your choices.=لا توجد نتائج، غير أحد الاختيارات.|Search for a destination...=ابحث عن مكان...|Search for a place or governorate...=ابحث عن مكان أو محافظة...|Enter number of days=اكتب عدد الأيام|Nature=طبيعة|Adventure=مغامرة|Beach=شاطئ`.split("|").map(x => x.split("="))));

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
    "Great Pyramid of Giza Egypt": [700, 350, "Giza Plateau entry. Entering inside a pyramid costs extra.", "دخول هضبة الجيزة. الدخول داخل الهرم بتذكرة إضافية."],
    "Karnak Temple Luxor Egypt": [600, 300, "Includes the Karnak Open Museum.", "تشمل متحف الكرنك المفتوح."],
    "Luxor Temple Egypt": [500, 250, "", ""],
    "Valley of the Kings Luxor Egypt": [750, 375, "Some tombs cost extra.", "بعض المقابر بتذكرة إضافية."],
    "Abu Simbel temples Egypt": [750, 375, "On 22 February and 22 October the price is higher (adult 1,200, student 600).", "في 22 فبراير و22 أكتوبر يكون السعر أعلى (البالغ 1200 والطالب 600)."],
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

/* ===== Detailed history for each place ===== */
const placeDetails = {
"Great Pyramid of Giza Egypt": {
 en: { when: "The three main pyramids were built in the 4th Dynasty, about 2600 to 2500 BC (sources differ by a few decades), for the kings Khufu, Khafre and Menkaure. The Great Pyramid of Khufu dates to around 2560 BC.",
  name: "Giza comes from the Arabic name of the area on the Nile's west bank. Each pyramid is named after the king it was built for.",
  story: "For more than 3,800 years the Great Pyramid was the tallest human-made structure on Earth. It originally stood about 147 meters high and is built from an estimated 2.3 million stone blocks. Beside it stand the pyramids of Khafre, Khufu's son, and Menkaure, and the Great Sphinx.",
  features: ["Three main pyramids and the Great Sphinx.", "The Great Pyramid is the only one of the Seven Wonders of the Ancient World still standing.", "Visitors can see the huge limestone blocks up close."],
  unique: "Nowhere else combines such old, huge and well-preserved royal tombs next to a modern city." },
 ar: { when: "بُنيت الأهرامات الثلاثة الكبرى في الأسرة الرابعة، نحو 2600 إلى 2500 قبل الميلاد، للملوك خوفو وخفرع ومنقرع. ويرجع هرم خوفو الأكبر إلى نحو 2560 ق.م.",
  name: "اسم الجيزة مأخوذ من الاسم العربي للمنطقة على الضفة الغربية للنيل. وكل هرم يحمل اسم الملك الذي بُني له.",
  story: "ظل الهرم الأكبر أطول بناء صنعه الإنسان لأكثر من 3800 سنة. وكان ارتفاعه الأصلي نحو 147 مترًا، ويتكون من نحو 2.3 مليون كتلة حجرية تقريبًا. وبجواره هرم خفرع ابن خوفو وهرم منقرع وتمثال أبو الهول.",
  features: ["ثلاثة أهرامات كبرى وتمثال أبو الهول.", "الهرم الأكبر هو العجيبة الوحيدة الباقية من عجائب الدنيا السبع القديمة.", "يمكن رؤية الكتل الحجرية الضخمة عن قرب."],
  unique: "لا يوجد مكان آخر يجمع مقابر ملكية بهذا القدم والضخامة وحسن الحفظ بجوار مدينة حديثة." } },
"Citadel of Qaitbay Alexandria Egypt": {
 en: { when: "Built between 1477 and 1479 AD by the Mamluk Sultan Qaitbay to defend Alexandria's harbor.",
  name: "It is named after Sultan Al-Ashraf Sayf al-Din Qaitbay, who ordered it built.",
  story: "It stands on the eastern tip of the ancient island of Pharos, where the famous lighthouse once stood until earthquakes destroyed it. Stones from the ruins were reused in the fort. In 1882, the British fleet bombarded Alexandria during the Urabi revolt, and the fort was heavily damaged before later restoration.",
  features: ["A medieval sea fortress with towers and a mosque.", "Views over the harbor and the Mediterranean.", "Houses a naval museum."],
  unique: "It is the fortress built on the very spot of the ancient Lighthouse of Alexandria." },
 ar: { when: "بُنيت بين عامي 1477 و1479م على يد السلطان المملوكي قايتباي لحماية ميناء الإسكندرية.",
  name: "سُميت على اسم السلطان الأشرف سيف الدين قايتباي الذي أمر ببنائها.",
  story: "تقع على الطرف الشرقي لجزيرة فاروس القديمة حيث كان الفنار الشهير قبل أن تدمره الزلازل، وأُعيد استخدام أحجار من أنقاضه في القلعة. وفي عام 1882 قصف الأسطول البريطاني الإسكندرية أثناء الثورة العرابية، وتضررت القلعة كثيرًا قبل ترميمها لاحقًا.",
  features: ["قلعة بحرية من العصور الوسطى بها أبراج ومسجد.", "إطلالة على الميناء والبحر المتوسط.", "تضم متحفًا بحريًا."],
  unique: "هي القلعة المبنية في نفس موقع فنار الإسكندرية القديم." } },
"Abu Simbel temples Egypt": {
 en: { when: "Carved into the rock around 1264 BC under Ramses II, over about 20 years.",
  name: "Its ancient name was 'Temple of Ramesses, Beloved by Amun'. The modern name comes from the nearby village of Abu Simbel.",
  story: "Ramses II built the Great Temple to show his power and honor the gods. When Lake Nasser threatened to flood the temples, a UNESCO campaign cut them into blocks between 1964 and 1968 and rebuilt them about 65 meters higher and 200 meters further from the river. The new site was inaugurated on 22 September 1968.",
  features: ["Four giant statues of Ramses II at the entrance.", "A smaller temple for Queen Nefertari and the goddess Hathor.", "The sun reaches the inner sanctuary on two days each year, 22 February and 22 October."],
  unique: "A whole temple moved to save it from the water, with sunlight lining up with the sanctuary." },
 ar: { when: "نُحت في الصخر نحو 1264 ق.م في عهد رمسيس الثاني، واستغرق نحو 20 سنة.",
  name: "كان اسمه القديم معبد رمسيس محبوب آمون، والاسم الحديث مأخوذ من قرية أبو سمبل القريبة.",
  story: "بنى رمسيس الثاني المعبد الكبير ليُظهر قوته ويكرّم الآلهة. وحين هددت بحيرة ناصر بإغراق المعابد، قطعتها حملة لليونسكو بين 1964 و1968 إلى كتل وأعادت بناءها على ارتفاع نحو 65 مترًا وبعد نحو 200 متر عن النهر، وافتُتح الموقع الجديد في 22 سبتمبر 1968.",
  features: ["أربعة تماثيل ضخمة لرمسيس الثاني عند المدخل.", "معبد أصغر للملكة نفرتاري والإلهة حتحور.", "تصل الشمس إلى قدس الأقداس مرتين في العام، 22 فبراير و22 أكتوبر."],
  unique: "معبد كامل نُقل لإنقاذه من المياه، وتتعامد الشمس فيه على قدس الأقداس." } },
"Bibliotheca Alexandrina Egypt exterior": {
 en: { when: "The modern library opened on 16 October 2002. The ancient Library of Alexandria was founded in the early 3rd century BC.",
  name: "Bibliotheca Alexandrina is Latin for the Library of Alexandria, named to revive the famous ancient library.",
  story: "The ancient library was one of the greatest centers of learning in the ancient world. The new building was designed by the Norwegian architecture firm Snøhetta after an international competition and was built next to the sea, near where the old library is believed to have stood.",
  features: ["A tilted disc-shaped building facing the sea.", "An outer wall of Aswan granite carved with letters from many alphabets.", "About 2,000 reading seats, plus museums and a planetarium."],
  unique: "A modern library built to bring back the spirit of the ancient one." },
 ar: { when: "افتُتحت المكتبة الحديثة في 16 أكتوبر 2002. أما مكتبة الإسكندرية القديمة فتأسست في أوائل القرن الثالث قبل الميلاد.",
  name: "اسمها اللاتيني Bibliotheca Alexandrina يعني مكتبة الإسكندرية، وسُميت هكذا لإحياء المكتبة القديمة الشهيرة.",
  story: "كانت المكتبة القديمة من أعظم مراكز العلم في العالم القديم. وصمم المبنى الجديد مكتب سنوهيتا النرويجي بعد مسابقة دولية، وأُقيم على البحر قرب المكان الذي يُعتقد أن المكتبة القديمة كانت فيه.",
  features: ["مبنى على شكل قرص مائل يطل على البحر.", "جدار من جرانيت أسوان منقوش بحروف من أبجديات كثيرة.", "نحو 2000 مقعد للقراءة، إضافة إلى متاحف وقبة سماوية."],
  unique: "مكتبة حديثة بُنيت لتعيد روح المكتبة القديمة." } },
"Karnak Temple Luxor Egypt": {
 en: { when: "Built and expanded by many kings over many centuries. The Great Hypostyle Hall was begun by Seti I and completed by Ramses II in the 13th century BC, and the Akh-menu was built by Thutmose III (about 1479 to 1425 BC).",
  name: "Its ancient name was Ipet-Sut, which means 'the most select of places'.",
  story: "Karnak was the main temple of the god Amun-Ra, and kings kept adding halls, gates and obelisks to show their devotion. A processional way lined with sphinxes linked it to Luxor Temple for the yearly Opet Festival, and the restored Avenue of Sphinxes was opened to visitors in November 2021.",
  features: ["The Great Hypostyle Hall with 134 giant columns.", "Obelisks, sacred lake and many gates.", "The Avenue of Sphinxes linking it to Luxor Temple."],
  unique: "One of the largest religious complexes ever built, added to by kings for centuries." },
 ar: { when: "بناه وتوسع فيه ملوك كثيرون على مدى قرون. بدأ سيتي الأول قاعة الأعمدة الكبرى وأتمها رمسيس الثاني في القرن الثالث عشر ق.م، وبنى تحتمس الثالث (نحو 1479 إلى 1425 ق.م) قاعة الأخ-منو.",
  name: "كان اسمه القديم إيبيت سوت، ومعناه أخص الأماكن.",
  story: "كان الكرنك المعبد الرئيسي للإله آمون رع، وظل الملوك يضيفون إليه قاعات وبوابات ومسلات تعبيرًا عن إخلاصهم. وكان يربطه بمعبد الأقصر طريق الكباش في عيد الأوبت السنوي، وافتُتح الطريق بعد ترميمه للزوار في نوفمبر 2021.",
  features: ["قاعة الأعمدة الكبرى بها 134 عمودًا ضخمًا.", "مسلات وبحيرة مقدسة وبوابات عديدة.", "طريق الكباش الذي يربطه بمعبد الأقصر."],
  unique: "من أكبر المجمعات الدينية التي بُنيت في التاريخ، وأضاف إليها الملوك قرونًا." } }
};

const DL = lang === "ar" ? { when: "متى بُني؟", name: "لماذا سُمي بهذا الاسم؟", story: "القصة والأحداث", heroes: "الأبطال والشهداء",
    features: "أهم المزايا", unique: "ما الذي يميزه؟", check: "المعلومات التاريخية من مصادر عامة، وراجعها من مصدر موثوق قبل النشر." }
  : { when: "When was it built?", name: "Why is it called this?", story: "History and events", heroes: "Heroes and martyrs",
    features: "Main highlights", unique: "What makes it special?", check: "Historical information comes from general sources. Check it against a trusted source before publishing." };

const openWithDetails = openDetailsByIndex;
openDetailsByIndex = index => {
    openWithDetails(index);
    const d = placeDetails[places[index].imageQuery]?.[lang === "ar" ? "ar" : "en"];
    if (!d) return;
    const part = (title, text) => text ? `<h3>${title}</h3><p>${text}</p>` : "";
    $("detailsContent").insertAdjacentHTML("beforeend",
        part(DL.when, d.when) + part(DL.name, d.name) + part(DL.story, d.story) + part(DL.heroes, d.heroes) +
        `<h3>${DL.features}</h3><ul>${d.features.map(f => `<li>${f}</li>`).join("")}</ul>` + part(DL.unique, d.unique));
};


/* ===== More governorates and the beach experience ===== */
["governorateFilter", "tripGovernorate", "recommendGovernorate"].forEach(id =>
    ["Cairo", "Qena", "Red Sea", "South Sinai"].forEach(g =>
        $(id)?.insertAdjacentHTML("beforeend", `<option value="${g}">${g}</option>`)));
["tripType", "recommendCategory"].forEach(id =>
    $(id)?.insertAdjacentHTML("beforeend", `<option value="beach">Beach</option>`));

/* ===== Short, inviting card text ===== */
const hooks = {
"Great Pyramid of Giza Egypt": [
"Stand at the foot of the last ancient wonder still standing.",
"قف عند قدم آخر عجائب الدنيا القديمة الباقية."
],
"Step Pyramid of Djoser Saqqara Egypt": [
"Meet Egypt's first great stone pyramid, the Step Pyramid of Djoser.",
"قابل أول هرم حجري عظيم في مصر، هرم زوسر المدرج."
],
"Karnak Temple Luxor Egypt": [
"Lose yourself in a forest of giant stone columns.",
"تُه بين غابة من الأعمدة الحجرية العملاقة."
],
"Valley of the Kings Luxor Egypt": [
"Go underground into the painted tombs of the pharaohs.",
"انزل إلى مقابر الفراعنة الملونة تحت الأرض."
],
"Abu Simbel temples Egypt": [
"See four giant statues of Ramses II greet the sun.",
"شاهد أربعة تماثيل عملاقة لرمسيس الثاني تستقبل الشمس."
],
"Philae Temple Aswan Egypt": [
"Sail to a temple on an island in the Nile.",
"أبحر إلى معبد على جزيرة في النيل."
],
"Temple of Horus Edfu Egypt": [
"Walk through one of Egypt's best-preserved temples.",
"تجول في أحد أفضل المعابد المحفوظة في مصر."
],
"Nubian Village Aswan colorful houses Egypt": [
"Wander among bright Nubian houses beside the Nile.",
"تجول بين البيوت النوبية الملونة على النيل."
],
"Citadel of Qaitbay Alexandria Egypt": [
"Watch the sea from a fort on the old lighthouse's site.",
"شاهد البحر من قلعة في موقع الفنار القديم."
],
"Bibliotheca Alexandrina Egypt exterior": [
"Step into a modern library that revives an ancient legend.",
"ادخل مكتبة حديثة تُحيي أسطورة قديمة."
],
"Montaza Palace Gardens Alexandria Egypt": [
"Stroll through palace gardens beside the Mediterranean.",
"تمشَّ في حدائق القصر على المتوسط."
],
"Siwa Oasis Egypt": [
"Escape to a quiet desert oasis of palms and salt lakes.",
"اهرب إلى واحة صحراوية هادئة من النخيل وبحيرات الملح."
],
"Wadi Al-Hitan Whale Valley Egypt": [
"Walk among whale fossils in the middle of the desert.",
"تمشَّ بين حفريات الحيتان في قلب الصحراء."
],
"White Desert National Park Egypt": [
"Camp among white chalk rocks that look like another planet.",
"بِت بين صخور طباشيرية بيضاء كأنها كوكب آخر."
],
"Hot air balloon Luxor Egypt": [
"Drift over temples and the Nile at sunrise.",
"حلّق فوق المعابد والنيل وقت الشروق."
],
"Luxor Temple Egypt": [
"See a temple on the Nile glow at night.",
"شاهد معبدًا على النيل يتوهج ليلًا."
],
"Temple of Hatshepsut Deir el-Bahari": [
"Face a queen's temple carved into the cliffs.",
"قف أمام معبد ملكة منحوت في الجبل."
],
"Colossi of Memnon Luxor": [
"Meet two giants that have watched over Luxor for more than 3,000 years.",
"قابل عملاقين يحرسان الأقصر منذ أكثر من 3000 سنة."
],
"Dendera Temple Egypt": [
"Look up at a temple ceiling painted with the sky.",
"انظر إلى سقف معبد مرسوم عليه السماء."
],
"Kom Ombo Temple Egypt": [
"Visit a rare temple shared by the crocodile god and Horus.",
"زر معبدًا نادرًا يجمع إله التمساح وحورس."
],
"Grand Egyptian Museum Giza": [
"Discover Tutankhamun's treasures beside the pyramids.",
"اكتشف كنوز توت عنخ آمون بجوار الأهرامات."
],
"Dahshur Pyramids Egypt": [
"See ancient pyramids with far fewer crowds.",
"شاهد أهرامات قديمة بعيدًا عن الزحام."
],
"Cairo Citadel Egypt": [
"Climb above Cairo for domes, minarets and views.",
"اصعد فوق القاهرة لترى القباب والمآذن."
],
"Hurghada Red Sea Egypt": [
"Dive into the Red Sea, then relax on the beach.",
"اغطس في البحر الأحمر ثم استرح على الشاطئ."
],
"Sharm El Sheikh Egypt": [
"Snorkel over colorful reefs by day, enjoy the city at night.",
"استمتع بالسنوركل فوق الشعاب نهارًا والمدينة ليلًا."
],
"Dahab Sinai Egypt": [
"Slow down in a relaxed seaside town.",
"اهدأ في بلدة ساحلية هادئة."
],
"Marsa Alam Red Sea Egypt": [
"Look for sea turtles and dugongs in the quiet south.",
"ابحث عن السلاحف والأطوم في الجنوب الهادئ."
],
"Ras Mohammed National Park": [
"Dive in Egypt's first national park.",
"اغطس في أول محمية طبيعية في مصر."
],
"Marsa Matrouh beach Egypt": [
"Swim in clear turquoise water on the Mediterranean.",
"اسبح في مياه فيروزية صافية على المتوسط."
],
"Saint Catherine's Monastery Sinai": [
"Visit one of the world's oldest working monasteries.",
"زر واحدًا من أقدم الأديرة العاملة في العالم."
]
};
places.forEach(p => { const h = hooks[p.imageQuery]; if (h) p.description = h[lang === "ar" ? 1 : 0]; });
displayPlaces();

/* ===== Sohag and extra card text ===== */
["governorateFilter", "tripGovernorate", "recommendGovernorate"].forEach(id =>
    $(id)?.insertAdjacentHTML("beforeend", `<option value="Sohag">Sohag</option>`));
Object.assign(hooks, {
    "Temple of Seti I Abydos": ["Read the names of 76 ancient kings carved on a temple wall.", "اقرأ أسماء 76 ملكًا قديمًا منقوشة على جدار معبد."],
    "Medinet Habu Luxor": ["Walk through the great temple of Ramses III, covered in carvings.", "تجول في معبد رمسيس الثالث الكبير المغطى بالنقوش."]
});
places.forEach(p => { const h = hooks[p.imageQuery]; if (h) p.description = h[lang === "ar" ? 1 : 0]; });
displayPlaces();

/* ===== Smart search (Arabic + English) and tourist guide chat ===== */
const aliases = [
 "الاهرامات اهرامات الجيزه هرم خوفو ابو الهول pyramids giza sphinx cheops khufu",
 "سقاره هرم زوسر المدرج saqqara sakkara djoser step pyramid",
 "الكرنك معبد الكرنك karnak amun",
 "وادي الملوك مقابر الفراعنه توت عنخ امون valley kings tombs tutankhamun",
 "ابو سمبل رمسيس abu simbel ramses nubia",
 "فيله ايزيس philae isis",
 "ادفو حورس edfu horus",
 "القريه النوبيه النوبه nubian village nubia",
 "قلعه قايتباي الفنار qaitbay citadel lighthouse pharos fort",
 "مكتبه الاسكندريه bibliotheca library alexandria",
 "المنتزه حدائق المنتزه montaza gardens palace",
 "سيوه واحه سيوه siwa oasis",
 "وادي الحيتان الفيوم wadi hitan whale valley fayoum",
 "الصحراء البيضاء الفرافره white desert farafra",
 "المناطيد منطاد بالون الاقصر balloon balloons hot air luxor",
 "معبد الاقصر luxor temple",
 "حتشبسوت معبد حتشبسوت الدير البحري hatshepsut deir bahari",
 "تمثالا ممنون ممنون colossi memnon",
 "دندره حتحور dendera hathor",
 "كوم امبو kom ombo sobek",
 "المتحف المصري الكبير متحف gem grand egyptian museum",
 "دهشور الهرم المنحني الهرم الاحمر dahshur bent red pyramid",
 "قلعه صلاح الدين القلعه القاهره salah din citadel saladin cairo",
 "الغردقه البحر الاحمر hurghada red sea",
 "شرم الشيخ sharm sheikh sinai",
 "دهب dahab blue hole",
 "مرسي علم marsa alam turtles",
 "راس محمد محميه ras mohammed national park",
 "مرسي مطروح شواطي شواطئ مطروح matrouh beach cleopatra agiba",
 "سانت كاترين دير سانت كاترين جبل سيناء catherine monastery sinai moses",
 "ابيدوس سيتي الاول abydos seti",
 "مدينه هابو رمسيس الثالث medinet habu ramses"
];
const govWords = { Giza: "الجيزه giza", Luxor: "الاقصر luxor", Aswan: "اسوان aswan", Alexandria: "الاسكندريه alexandria",
    Matrouh: "مطروح matrouh", Fayoum: "الفيوم fayoum", "New Valley": "الوادي الجديد new valley", Qena: "قنا qena",
    Cairo: "القاهره cairo", "Red Sea": "البحر الاحمر red sea", "South Sinai": "جنوب سيناء سيناء south sinai sinai", Sohag: "سوهاج sohag" };
const catWords = { history: "تاريخ تاريخي اثار اثري history historical ancient archaeological", culture: "ثقافه culture",
    nature: "طبيعه nature", beach: "شاطي شواطي شاطئ شواطئ بحر beach beaches sea coast", adventure: "مغامره adventure" };
const stopWords = new Set(("the and for you what how can where when are with this that about tell me egypt مصر ايه ازاي فين هل ممكن عايز عايزه عاوز اريد " +
    "اعرف عن لو سمحت من في على الي").split(" "));

const normalize = t => String(t).toLowerCase().replace(/[\u064B-\u065F\u0640]/g, "").replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ئ/g, "ي").replace(/ؤ/g, "و").replace(/[^\p{L}\p{N}\s]/gu, " ");
const tokens = t => normalize(t).split(/\s+/).filter(w => w.length > 2).map(w => w.startsWith("ال") && w.length > 4 ? w.slice(2) : w);
const isArabicText = t => /[\u0600-\u06FF]/.test(t);

function findPlaces(query) {
    const words = tokens(query).filter(w => !stopWords.has(w));
    if (!words.length) return [];
    const scored = places.map((p, i) => {
        const text = tokens([aliases[i], p.name, p.location, govWords[p.governorate] || "",
            p.category.map(c => catWords[c] || "").join(" ")].join(" ")).join(" ");
        return { p, score: words.filter(w => text.split(" ").includes(w) || (w.length > 3 && text.includes(w))).length };
    }).filter(x => x.score > 0);
    const best = Math.max(0, ...scored.map(x => x.score));
    return scored.filter(x => x.score === best).map(x => x.p);
}

searchMap = function () {
    const text = document.querySelector(".map-search input")?.value || "";
    const message = document.querySelector(".map-search-message");
    const found = findPlaces(text);
    if (!found.length) {
        if (message) message.textContent = isArabicText(text) ? "لم أجد هذا المكان. جرّب اسمًا آخر." : "Place not found. Try another name.";
        return;
    }
    if (!egyptMapInstance) return;
    if (found.length === 1) {
        egyptMapInstance.setView(found[0].coords, 11);
        mapPlaceMarkers[found[0].name]?.openPopup();
        if (message) message.textContent = "";
    } else {
        egyptMapInstance.fitBounds(found.map(p => p.coords), { padding: [40, 40], maxZoom: 9 });
        if (message) message.textContent = found.slice(0, 8).map(p => p.name).join(AR ? "، " : ", ");
    }
};
const mapOptions = document.getElementById("mapSearchOptions");
if (mapOptions) mapOptions.innerHTML = places.map(p => `<option value="${p.name}"></option>`).join("");

/* --- Guide chat --- */
// To turn on the AI guide, paste the address of your Worker (see worker.js) between the quotes.
const CHAT_ENDPOINT = "";

const CT = AR ? {
    title: "المرشد السياحي", hello: "أهلًا! اسألني عن أي مكان: تاريخه، وسعر تذكرته، ومتى بُني.", ph: "اكتب سؤالك...", send: "إرسال",
    chips: ["احكي لي عن الكرنك", "بكام تذكرة الأهرامات؟", "أماكن على البحر الأحمر"], wait: "...", open: "اسأل المرشد"
} : {
    title: "Tour Guide", hello: "Hi! Ask me about any place: its history, ticket price or when it was built.", ph: "Type your question...", send: "Send",
    chips: ["Tell me about Karnak", "How much is the Pyramids ticket?", "Places on the Red Sea"], wait: "...", open: "Ask the guide"
};
document.body.insertAdjacentHTML("beforeend", `
<button type="button" id="chatToggle" aria-label="${CT.open}">💬 <span>${CT.open}</span></button>
<div id="chatBox" hidden>
    <div class="chat-head"><span class="avatar">🧭</span><div><b>${CT.title}</b><small>${AR ? "دليل معلومات محلي" : "Local information guide"}</small></div><button type="button" id="chatClose" aria-label="Close">&times;</button></div>
    <div id="chatLog"></div>
    <div class="chat-chips">${CT.chips.map(c => `<button type="button">${c}</button>`).join("")}</div>
    <div class="chat-input"><input id="chatText" type="text" dir="auto" placeholder="${CT.ph}"><button type="button" id="chatSend">${CT.send}</button></div>
</div>`);
const chatHistory = [];
function chatAdd(role, text) {
    const bubble = document.createElement("div");
    bubble.className = "chat-msg " + role;
    bubble.dir = "auto";
    bubble.textContent = text;
    $("chatLog").appendChild(bubble);
    $("chatLog").scrollTop = $("chatLog").scrollHeight;
    return bubble;
}

function localReply(q, found) {
    const ar = isArabicText(q);
    const L = ar ? {
        none: "أقدر أجاوب عن الأماكن في هذا الموقع: تاريخها وتذاكرها وأهم مزاياها. جرّب: \"احكي لي عن الكرنك\" أو \"بكام تذكرة أبو سمبل؟\".",
        many: n => `وجدت عدة أماكن: ${n}. اكتب اسم المكان الذي تريده.`, nodata: "ليس لدي هذه المعلومة (المواعيد والفنادق). راجع الموقع الرسمي: egymonuments.gov.eg",
        noPrice: n => `ليس لدي سعر مؤكد لتذكرة ${n}. راجع الموقع الرسمي: egymonuments.gov.eg`, adult: "بالغ", student: "طالب", egp: "جنيه",
        warn: "الأسعار تقريبية للأجانب وقد تتغير، راجع egymonuments.gov.eg", other: "ربما تقصد أيضًا: "
    } : {
        none: "I can answer about the places on this site: history, tickets and highlights. Try: \"Tell me about Karnak\" or \"How much is the Abu Simbel ticket?\".",
        many: n => `I found several places: ${n}. Tell me which one you want.`, nodata: "I don't have that information (opening hours and hotels). Please check egymonuments.gov.eg",
        noPrice: n => `I don't have a confirmed ticket price for ${n}. Please check egymonuments.gov.eg`, adult: "adult", student: "student", egp: "EGP",
        warn: "Prices are estimates for foreigners and may change. Check egymonuments.gov.eg", other: "You may also mean: "
    };
    const n = normalize(q);
    const has = list => list.some(w => n.includes(w));
    if (!found.length) return L.none;
    if (has(["hotel", "hours", "open", "close", "فندق", "فنادق", "مواعيد", "ساعات"])) return L.nodata;
    if (found.length > 3) return L.many(found.slice(0, 8).map(p => p.name).join(ar ? "، " : ", "));
    const p = found[0];
    const d = placeDetails[p.imageQuery]?.[AR ? "ar" : "en"];
    const extra = found.length > 1 ? `\n\n${L.other}${found.slice(1).map(x => x.name).join(ar ? "، " : ", ")}` : "";
    let text;
    if (has(["ticket", "price", "cost", "fee", "تذكر", "سعر", "بكام", "تكلف"])) {
        const t = ticketPrices[p.imageQuery];
        const fmt = v => v.toLocaleString("en-US") + " " + L.egp;
        text = t ? `${p.name}: ${L.adult} ${fmt(t[0])}, ${L.student} ${fmt(t[1])}.${t[ar ? 3 : 2] ? " " + t[ar ? 3 : 2] : ""}\n${L.warn}` : L.noPrice(p.name);
    } else if (has(["when", "built", "year", "date", "متي", "بني", "تاريخ بناء", "سنه"]) && d?.when) text = `${p.name}: ${d.when}`;
    else if (has(["called", "named", "why", "اسم", "سمي", "تسميه"]) && d?.name) text = `${p.name}: ${d.name}`;
    else if (has(["special", "unique", "different", "مميز", "يميز", "فرق"]) && d?.unique) text = `${p.name}: ${d.unique}`;
    else text = `${p.name}: ${p.description}\n${d?.story || p.story}\n• ${(d?.features || p.facts).join("\n• ")}`;
    return text + extra;
}

async function chatAnswer(q) {
    const found = findPlaces(q);
    if (CHAT_ENDPOINT) {
        try {
            const context = (found.length ? found.slice(0, 3) : places.slice(0, 0)).map(p => {
                const d = placeDetails[p.imageQuery]?.[AR ? "ar" : "en"], t = ticketPrices[p.imageQuery];
                return JSON.stringify({ name: p.name, where: p.location, about: p.description, story: p.story, facts: p.facts, details: d, adultTicketEGP: t?.[0], studentTicketEGP: t?.[1] });
            }).join("\n") + "\nAll places: " + places.map(p => p.name).join("; ");
            const response = await fetch(CHAT_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: chatHistory.slice(-8), context }) });
            const data = await response.json();
            if (data.reply) return data.reply;
        } catch (error) { console.error("Guide error:", error); }
    }
    return localReply(q, found);
}

async function chatSend(text) {
    text = text.trim();
    if (!text) return;
    $("chatText").value = "";
    chatAdd("user", text);
    chatHistory.push({ role: "user", content: text });
    const wait = chatAdd("bot", "");
    wait.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
    const reply = await chatAnswer(text);
    await typeOut(wait, reply);
    chatHistory.push({ role: "assistant", content: reply });
}
chatAdd("bot", CT.hello);
$("chatToggle").addEventListener("click", () => { $("chatBox").hidden = false; $("chatToggle").hidden = true; $("chatText").focus(); });
$("chatClose").addEventListener("click", () => { $("chatBox").hidden = true; $("chatToggle").hidden = false; });
$("chatSend").addEventListener("click", () => chatSend($("chatText").value));
$("chatText").addEventListener("keydown", e => { if (e.key === "Enter") chatSend($("chatText").value); });
document.querySelector(".chat-chips").addEventListener("click", e => { if (e.target.tagName === "BUTTON") chatSend(e.target.textContent); });

/* ===== Final polish: badges, hero numbers, scroll animation ===== */
const badgeNames = AR ? { history: "تاريخ", culture: "ثقافة", nature: "طبيعة", beach: "شاطئ", adventure: "مغامرة" }
                      : { history: "History", culture: "Culture", nature: "Nature", beach: "Beach", adventure: "Adventure" };
const cardWithBadge = cardHTML;
cardHTML = (p, cardClass, extra = "") => cardWithBadge(p, cardClass, extra)
    .replace(/(<article class="[^"]*">)/, `$1<span class="badge">${badgeNames[p.category[0]] || ""}</span>`);
displayPlaces();

const heroStats = document.getElementById("heroStats");
if (heroStats) heroStats.innerHTML = [
    [places.length, AR ? "وجهة سياحية" : "Destinations"],
    [new Set(places.map(p => p.governorate)).size, AR ? "محافظة" : "Governorates"],
    ["2", AR ? "لغتان" : "Languages"]
].map(([n, label]) => `<div><b>${n}</b><span>${label}</span></div>`).join("");

if ("IntersectionObserver" in window) {
    const seen = new IntersectionObserver(items => items.forEach(i => { if (i.isIntersecting) { i.target.classList.add("in"); seen.unobserve(i.target); } }), { threshold: 0.08 });
    document.querySelectorAll(".section-box").forEach(el => { el.classList.add("reveal"); seen.observe(el); });
}

/* ===== Design extras and chat feel ===== */
const richText = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
async function typeOut(el, text) {
    const words = text.split(/(\s+)/);
    if (words.length < 260) {
        let out = "";
        for (const w of words) {
            out += w;
            el.textContent = out;
            $("chatLog").scrollTop = $("chatLog").scrollHeight;
            await new Promise(done => setTimeout(done, 16));
        }
    }
    el.innerHTML = richText(text);
    $("chatLog").scrollTop = $("chatLog").scrollHeight;
}
document.querySelector(".hero-content")?.insertAdjacentHTML("beforeend", `<div class="hero-badges">
    <span>${places.length} ${AR ? "مكانًا" : "places"}</span><span>${AR ? "عربي وإنجليزي" : "Arabic & English"}</span>
    <span>${AR ? "مرشد سياحي" : "Tour guide"}</span><span>${AR ? "خريطة تفاعلية" : "Interactive map"}</span></div>`);
if ("IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(items => items.forEach(item => {
        if (item.isIntersecting) { item.target.classList.add("in"); reveal.unobserve(item.target); }
    }), { threshold: 0.06 });
    document.querySelectorAll(".section-box").forEach(el => { el.classList.add("reveal"); reveal.observe(el); });
    setTimeout(() => document.querySelectorAll(".reveal").forEach(el => el.classList.add("in")), 5000);
}

/* The main search box also understands Arabic and English */
const plainFilter = getFilteredPlaces;
getFilteredPlaces = function () {
    const text = ($("searchInput")?.value || "").trim();
    if (!text) return plainFilter();
    const governorate = $("governorateFilter")?.value || "all";
    return findPlaces(text).filter(p => governorate === "all" || p.governorate === governorate);
};
displayPlaces();
