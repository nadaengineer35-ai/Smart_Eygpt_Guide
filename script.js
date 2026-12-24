/* Smart Egypt Guide — interactive destination experience
   No API key required. Destination data is editorial starter content and should be verified before commercial launch.
*/
(() => {
  "use strict";
  window.addEventListener("error", e => { const d = document.createElement("div"); d.style.cssText = "position:fixed;bottom:0;left:0;right:0;background:#b3261e;color:#fff;padding:8px;z-index:9999;font:12px sans-serif"; d.textContent = "Error: " + e.message + " (" + String(e.filename || "").split("/").pop() + ":" + e.lineno + ")"; document.body.append(d); });

  const destinations = [
    {id:"giza-pyramids",name:"Giza Pyramids & Sphinx",governorate:"Giza",category:"history",lat:29.9792,lng:31.1342,tag:"Ancient wonder",photo:"",wiki:"Giza pyramid complex",short:"Explore the iconic pyramids and the Great Sphinx on the Giza Plateau.",description:"The Giza Plateau is home to the Great Pyramid, the Pyramid of Khafre, the Pyramid of Menkaure and the Great Sphinx. It is one of Egypt’s best-known archaeological landscapes.",highlights:["Great Pyramid of Khufu","Pyramid of Khafre","Great Sphinx"],bestFor:["history","photography"]},
    {id:"saqqara",name:"Saqqara & Step Pyramid",governorate:"Giza",category:"history",lat:29.8713,lng:31.2165,tag:"Early architecture",photo:"",wiki:"Pyramid of Djoser",short:"Discover the Step Pyramid of Djoser and the wider Saqqara necropolis.",description:"Saqqara is a vast burial ground of ancient Memphis. Its Step Pyramid, built for King Djoser, is a landmark in the development of monumental stone architecture.",highlights:["Step Pyramid of Djoser","Ancient tombs","Memphis necropolis"],bestFor:["history","architecture"]},
    {id:"grand-egyptian-museum",name:"Grand Egyptian Museum",governorate:"Giza",category:"culture",lat:29.9934,lng:31.1195,tag:"Museum",photo:"",wiki:"Grand Egyptian Museum",short:"Explore collections and exhibitions dedicated to ancient Egyptian heritage.",description:"The Grand Egyptian Museum stands near the Giza Plateau and presents extensive collections related to ancient Egyptian history. Check official visitor information for current galleries, tickets and opening arrangements.",highlights:["Ancient Egyptian collections","Modern museum architecture","Near the Giza Plateau"],bestFor:["culture","history"]},
    {id:"karnak",name:"Karnak Temple Complex",governorate:"Luxor",category:"history",lat:25.7188,lng:32.6573,tag:"Temple complex",photo:"",wiki:"Karnak",short:"Walk through monumental temples, courtyards and the celebrated columned hall.",description:"Karnak is a large complex of temples, chapels and pylons developed over many centuries. Its Great Hypostyle Hall is especially renowned for its monumental columns.",highlights:["Great Hypostyle Hall","Sacred Lake","Temple of Amun"],bestFor:["history","architecture"]},
    {id:"luxor-temple",name:"Luxor Temple",governorate:"Luxor",category:"history",lat:25.6995,lng:32.6391,tag:"Riverside landmark",photo:"",wiki:"Luxor Temple",short:"Visit a remarkable temple in the heart of modern Luxor.",description:"Luxor Temple sits on the east bank of the Nile. It was closely connected with royal ceremonies and the ancient religious landscape of Thebes.",highlights:["Colonnade","Monumental entrance","Avenue of Sphinxes"],bestFor:["history","photography"]},
    {id:"valley-of-kings",name:"Valley of the Kings",governorate:"Luxor",category:"history",lat:25.7402,lng:32.6014,tag:"Royal tombs",photo:"",wiki:"Valley of the Kings",short:"Discover the royal burial landscape on Luxor’s west bank.",description:"The Valley of the Kings served as a royal burial ground during Egypt’s New Kingdom. Tomb access and opening arrangements vary, so check official information before visiting.",highlights:["New Kingdom royal necropolis","Painted tomb decoration","West Bank landscape"],bestFor:["history","archaeology"]},
    {id:"abu-simbel",name:"Abu Simbel Temples",governorate:"Aswan",category:"history",lat:22.3372,lng:31.6258,tag:"UNESCO heritage",photo:"",wiki:"Abu Simbel",short:"See the monumental rock-cut temples built under Ramesses II.",description:"The Abu Simbel temples are famous for their colossal façade statues and their relocation during the international campaign to save Nubian monuments after the construction of the Aswan High Dam.",highlights:["Great Temple of Ramesses II","Temple of Nefertari","Lake Nasser setting"],bestFor:["history","photography"]},
    {id:"philae",name:"Philae Temple",governorate:"Aswan",category:"history",lat:24.0259,lng:32.8842,tag:"Island sanctuary",photo:"",wiki:"Philae",short:"Explore the island temple complex dedicated to the goddess Isis.",description:"The Philae temple complex is associated with the worship of Isis. Its monuments were moved to Agilkia Island to protect them from rising waters.",highlights:["Temple of Isis","Island setting","Rescued Nubian monuments"],bestFor:["history","culture"]},
    {id:"unfinished-obelisk",name:"Unfinished Obelisk",governorate:"Aswan",category:"history",lat:24.0775,lng:32.8973,tag:"Ancient quarry",photo:"",wiki:"Unfinished obelisk",short:"Understand ancient stone-working at a granite quarry.",description:"This unfinished monument remains in its quarry and offers insight into ancient Egyptian stone extraction and obelisk production.",highlights:["Ancient granite quarry","Tool marks","Obelisk engineering"],bestFor:["history","architecture"]},
    {id:"qaitbay",name:"Citadel of Qaitbay",governorate:"Alexandria",category:"history",lat:31.2139,lng:29.8856,tag:"Mediterranean fortress",photo:"",wiki:"Citadel of Qaitbay",short:"Visit a coastal fortress overlooking Alexandria’s Eastern Harbour.",description:"The Citadel of Qaitbay was built in the 15th century on the Eastern Harbour, near the site traditionally associated with the ancient Lighthouse of Alexandria.",highlights:["15th-century fortress","Eastern Harbour views","Mamluk history"],bestFor:["history","photography"]},
    {id:"bibliotheca",name:"Bibliotheca Alexandrina",governorate:"Alexandria",category:"culture",lat:31.2089,lng:29.9092,tag:"Culture & learning",photo:"",wiki:"Bibliotheca Alexandrina",short:"Discover a major cultural centre on Alexandria’s waterfront.",description:"The Bibliotheca Alexandrina is a modern library and cultural complex inspired by the legacy of the ancient Library of Alexandria. Visitor access to exhibitions and facilities may vary.",highlights:["Main reading room","Museums and exhibitions","Waterfront architecture"],bestFor:["culture","architecture"]},
    {id:"kom-el-dikka",name:"Kom El-Dikka",governorate:"Alexandria",category:"history",lat:31.1986,lng:29.918,tag:"Roman remains",photo:"",wiki:"Kom El Deka",search:"Kom El Dikka Alexandria",short:"Explore archaeological remains from Alexandria’s Greco-Roman period.",description:"Kom El-Dikka is an archaeological area in central Alexandria known for remains including a Roman theatre and other structures. Site access and interpretation may change.",highlights:["Roman theatre","Archaeological remains","Historic city centre"],bestFor:["history","architecture"]},
    {id:"siwa",name:"Siwa Oasis",governorate:"Matrouh",category:"culture",lat:29.2032,lng:25.5195,tag:"Desert oasis",photo:"",wiki:"Siwa Oasis",short:"Experience oasis landscapes and distinctive local heritage.",description:"Siwa Oasis lies in Egypt’s Western Desert and is known for its palm groves, salt lakes, traditional architecture and Amazigh cultural heritage. Respect local customs and seek local guidance.",highlights:["Shali historic settlement","Salt lakes","Oasis landscapes"],bestFor:["culture","nature"]},
    {id:"cleopatra-bath",name:"Cleopatra’s Spring",governorate:"Matrouh",category:"culture",lat:29.2037,lng:25.5282,tag:"Natural spring",photo:"",wiki:"",search:"Cleopatra Spring Siwa",short:"Visit a well-known spring near Siwa town.",description:"Cleopatra’s Spring is a natural spring in the Siwa Oasis area. Facilities and water conditions can vary; follow local guidance and posted safety advice.",highlights:["Natural spring","Near Siwa town","Oasis setting"],bestFor:["nature","culture"]},
    {id:"marsamatrouh",name:"Marsa Matrouh Coast",governorate:"Matrouh",category:"culture",lat:31.3543,lng:27.2373,tag:"Mediterranean coast",photo:"",wiki:"Mersa Matruh",short:"Discover Mediterranean beaches and coastal scenery.",description:"Marsa Matrouh is known for its Mediterranean shoreline and beaches. Seasonal conditions, access and services vary; check local updates before travel.",highlights:["Mediterranean coastline","Coastal viewpoints","Seasonal beach activities"],bestFor:["nature","relaxation"]},
    {id:"egyptian-museum",name:"Egyptian Museum",governorate:"Cairo",category:"history",lat:30.0478,lng:31.2336,tag:"Antiquities museum",photo:"",wiki:"Egyptian Museum",short:"See a vast collection of pharaonic artefacts in downtown Cairo.",description:"See a vast collection of pharaonic artefacts in downtown Cairo.",highlights:[]},
    {id:"khan-el-khalili",name:"Khan el-Khalili",governorate:"Cairo",category:"culture",lat:30.0478,lng:31.2625,tag:"Historic bazaar",photo:"",wiki:"Khan el-Khalili",short:"Wander through a famous old bazaar of crafts, spices and cafés.",description:"Wander through a famous old bazaar of crafts, spices and cafés.",highlights:[]},
    {id:"cairo-citadel",name:"Saladin Citadel of Cairo",governorate:"Cairo",category:"history",lat:30.0287,lng:31.2602,tag:"Medieval fortress",photo:"",wiki:"Saladin Citadel of Cairo",short:"Visit a medieval fortress with mosques and city views.",description:"Visit a medieval fortress with mosques and city views.",highlights:[]},
    {id:"al-azhar",name:"Al-Azhar Mosque",governorate:"Cairo",category:"history",lat:30.0456,lng:31.2623,tag:"Historic mosque",photo:"",wiki:"Al-Azhar Mosque",short:"Discover one of Cairo’s oldest mosques and a centre of learning.",description:"Discover one of Cairo’s oldest mosques and a centre of learning.",highlights:[]},
    {id:"hanging-church",name:"Hanging Church",governorate:"Cairo",category:"history",lat:30.0059,lng:31.2306,tag:"Coptic Cairo",photo:"",wiki:"Hanging Church",short:"Explore a historic church in the heart of Coptic Cairo.",description:"Explore a historic church in the heart of Coptic Cairo.",highlights:[]},
    {id:"cairo-tower",name:"Cairo Tower",governorate:"Cairo",category:"culture",lat:30.0459,lng:31.2243,tag:"City viewpoint",photo:"",wiki:"Cairo Tower",short:"Enjoy wide views of Cairo and the Nile from a landmark tower.",description:"Enjoy wide views of Cairo and the Nile from a landmark tower.",highlights:[]},
    {id:"ibn-tulun",name:"Mosque of Ibn Tulun",governorate:"Cairo",category:"history",lat:30.0287,lng:31.2497,tag:"Historic mosque",photo:"",wiki:"Mosque of Ibn Tulun",short:"See one of Cairo’s largest and oldest mosques, known for its wide courtyard.",description:"See one of Cairo’s largest and oldest mosques, known for its wide courtyard.",highlights:[]},
    {id:"hatshepsut",name:"Temple of Hatshepsut",governorate:"Luxor",category:"history",lat:25.7384,lng:32.6065,tag:"Terraced temple",photo:"",wiki:"Mortuary Temple of Hatshepsut",short:"Admire a terraced temple set against the cliffs of Deir el-Bahari.",description:"Admire a terraced temple set against the cliffs of Deir el-Bahari.",highlights:[]},
    {id:"memnon",name:"Colossi of Memnon",governorate:"Luxor",category:"history",lat:25.7208,lng:32.6103,tag:"Giant statues",photo:"",wiki:"Colossi of Memnon",short:"Stop at two giant statues of Amenhotep III on Luxor’s west bank.",description:"Stop at two giant statues of Amenhotep III on Luxor’s west bank.",highlights:[]},
    {id:"edfu",name:"Edfu Temple",governorate:"Aswan",category:"history",lat:24.9780,lng:32.8733,tag:"Ptolemaic temple",photo:"",wiki:"Temple of Edfu",short:"Visit one of Egypt’s best-preserved temples, dedicated to Horus.",description:"Visit one of Egypt’s best-preserved temples, dedicated to Horus.",highlights:[]},
    {id:"kom-ombo",name:"Kom Ombo Temple",governorate:"Aswan",category:"history",lat:24.4523,lng:32.9283,tag:"Riverside temple",photo:"",wiki:"Kom Ombo",short:"See a double temple beside the Nile.",description:"See a double temple beside the Nile.",highlights:[]},
    {id:"high-dam",name:"Aswan High Dam",governorate:"Aswan",category:"culture",lat:23.9708,lng:32.8775,tag:"Engineering landmark",photo:"",wiki:"Aswan High Dam",short:"Learn about the dam that created Lake Nasser.",description:"Learn about the dam that created Lake Nasser.",highlights:[]},
    {id:"montaza",name:"Montaza Palace",governorate:"Alexandria",category:"culture",lat:31.2884,lng:30.0164,tag:"Royal gardens",photo:"",wiki:"Montaza Palace",short:"Stroll through palace gardens by the Mediterranean.",description:"Stroll through palace gardens by the Mediterranean.",highlights:[]},
    {id:"pompey",name:"Pompey’s Pillar",governorate:"Alexandria",category:"history",lat:31.1824,lng:29.8963,tag:"Roman monument",photo:"",wiki:"Pompey's Pillar",short:"See a tall Roman-era column in Alexandria.",description:"See a tall Roman-era column in Alexandria.",highlights:[]},
    {id:"ras-mohammed",name:"Ras Mohammed National Park",governorate:"South Sinai",category:"nature",lat:27.7333,lng:34.2500,tag:"Marine park",photo:"",wiki:"Ras Muhammad",short:"Snorkel and dive in a protected marine park at Sinai’s southern tip.",description:"Snorkel and dive in a protected marine park at Sinai’s southern tip.",highlights:[]},
    {id:"naama",name:"Naama Bay",governorate:"South Sinai",category:"nature",lat:27.9158,lng:34.3300,tag:"Resort bay",photo:"",wiki:"Naama Bay",short:"Relax at a lively Red Sea bay with beaches, cafés and diving trips.",description:"Relax at a lively Red Sea bay with beaches, cafés and diving trips.",highlights:[]},
    {id:"blue-hole",name:"Blue Hole, Dahab",governorate:"South Sinai",category:"nature",lat:28.5722,lng:34.5372,tag:"Diving site",photo:"",wiki:"Blue Hole (Red Sea)",short:"Visit a famous diving and snorkelling site near Dahab.",description:"Visit a famous diving and snorkelling site near Dahab.",highlights:[]},
    {id:"st-catherine",name:"Saint Catherine’s Monastery",governorate:"South Sinai",category:"history",lat:28.5560,lng:33.9757,tag:"UNESCO heritage",photo:"",wiki:"Saint Catherine's Monastery",short:"See a historic monastery at the foot of Mount Sinai.",description:"See a historic monastery at the foot of Mount Sinai.",highlights:[]},
    {id:"mount-sinai",name:"Mount Sinai",governorate:"South Sinai",category:"nature",lat:28.5395,lng:33.9750,tag:"Sunrise hike",photo:"",wiki:"Mount Sinai",short:"Hike for sunrise views over the Sinai mountains.",description:"Hike for sunrise views over the Sinai mountains.",highlights:[]},
    {id:"hurghada",name:"Hurghada",governorate:"Red Sea",category:"nature",lat:27.2579,lng:33.8116,tag:"Red Sea resort",photo:"",wiki:"Hurghada",short:"Enjoy beaches, diving and boat trips on the Red Sea.",description:"Enjoy beaches, diving and boat trips on the Red Sea.",highlights:[]},
    {id:"marsa-alam",name:"Marsa Alam",governorate:"Red Sea",category:"nature",lat:25.0676,lng:34.8789,tag:"Coral reefs",photo:"",wiki:"Marsa Alam",short:"Dive and snorkel among reefs on Egypt’s southern Red Sea coast.",description:"Dive and snorkel among reefs on Egypt’s southern Red Sea coast.",highlights:[]},
    {id:"wadi-rayan",name:"Wadi El Rayan",governorate:"Faiyum",category:"nature",lat:29.1900,lng:30.3900,tag:"Lakes & waterfalls",photo:"",wiki:"Wadi El Rayan",short:"Visit desert lakes, dunes and a waterfall near Fayoum.",description:"Visit desert lakes, dunes and a waterfall near Fayoum.",highlights:[]},
    {id:"wadi-hitan",name:"Wadi Al-Hitan",governorate:"Faiyum",category:"nature",lat:29.2736,lng:30.0356,tag:"Whale Valley",photo:"",wiki:"Wadi El Hitan",short:"See ancient whale fossils in a UNESCO World Heritage desert site.",description:"See ancient whale fossils in a UNESCO World Heritage desert site.",highlights:[]},
    {id:"white-desert",name:"White Desert",governorate:"New Valley",category:"nature",lat:27.3000,lng:28.1667,tag:"Desert landscape",photo:"",wiki:"White Desert National Park",short:"Camp among chalk rock formations in the Western Desert.",description:"Camp among chalk rock formations in the Western Desert.",highlights:[]}
  ];
  window.EgyptGuide = { destinations };
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const container = $("#placesContainer");
  const modal = $("#placeDetailsModal");
  let map = null, markers = [];

  // ضعي مسار صورتك في photo (مثلا "images/karnak.jpg") لتستخدم بدل ويكيبيديا
  const cache = {};
  const summary = t => cache[t] ||= fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(t))
    .then(r => r.ok ? r.json() : null).catch(() => null);
  const galWiki = p => cache["w:" + p.id] ||= fetch("https://en.wikipedia.org/api/rest_v1/page/media-list/" + encodeURIComponent(p.wiki))
    .then(r => r.ok ? r.json() : { items: [] }).catch(() => ({ items: [] }))
    .then(j => (j.items || []).filter(i => i.type === "image" && /\.jpe?g$/i.test(i.title || "") && i.srcset?.length && (!p.match || (i.title || "").toLowerCase().includes(p.match)))
      .map(i => ({ title: i.title, src: "https:" + i.srcset[0].src.replace(/\/\d+px-/, "/800px-") })));
  const gal = p => cache["g:" + p.id] ||= galWiki(p).then(async list => {
    if (list.length >= 3) return list;
    const q = encodeURIComponent((p.search || p.wiki || p.name) + " filetype:bitmap");
    const j = await fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=10&gsrsearch=${q}&prop=imageinfo&iiprop=url|mime&iiurlwidth=800`)
      .then(r => r.json()).catch(() => null);
    const more = Object.values(j?.query?.pages || {}).map(x => x.imageinfo?.[0]).filter(i => i?.mime === "image/jpeg").map(i => ({ title: i.url, src: i.thumburl || i.url }));
    return [...list, ...more];
  });
  const missing = img => { img.outerHTML = '<div class="image-unavailable">Image currently unavailable</div>'; };
  function loadPhotos() {
    $$("img[data-id]").forEach(async img => {
      const p = destinations.find(x => x.id === img.dataset.id); img.removeAttribute("data-id");
      img.onerror = () => missing(img);
      if (p.photo) { img.src = p.photo; return; }
      const thumb = p.wiki && !p.match && (await summary(p.wiki))?.thumbnail?.source;
      if (!thumb) { const g = (await gal(p))[0]; if (!g) return missing(img); img.src = g.src; return; }
      img.onerror = () => { img.onerror = () => missing(img); img.src = thumb; };
      img.src = thumb.replace(/\/\d+px-/, "/960px-");
    });
  }

  function card(place) {
    return `<article class="place-card"><div class="card-inner">
      <img class="place-image" data-id="${esc(place.id)}" alt="${esc(place.name)}">
      <div class="place-info"><span class="badge">${esc(place.tag)}</span><h3>${esc(place.name)}</h3>
      <p>${esc(place.short)}</p><p class="place-meta">⌖ ${esc(place.governorate)} · ${{history:"History",nature:"Nature"}[place.category] || "Culture"}</p>
      <button class="details-btn" type="button" data-details="${esc(place.id)}">Explore details</button></div></div></article>`;
  }
  function renderPlaces() {
    const q = ($("#searchInput")?.value || "").trim().toLocaleLowerCase();
    const gov = $("#governorateFilter")?.value || "all", cat = $("#categoryFilter")?.value || "all";
    const list = destinations.filter(p => (gov === "all" || p.governorate === gov) && (cat === "all" || p.category === cat) &&
      [p.name,p.governorate,p.short,p.description,p.tag,window.AR?.[p.name],window.AR?.[p.governorate]].join(" ").toLocaleLowerCase().includes(q));
    container.innerHTML = list.length ? list.map(card).join("") : `<p class="empty-state">No destinations match your search. Try another name or governorate.</p>`;
    loadPhotos();
  }
  async function enrich(p) {
    const box = $("#moreInfo"); if (!box) return;
    const ar = document.documentElement.lang === "ar", lang = ar ? "ar" : "en";
    const q = ar ? (window.AR?.[p.name] || p.name) : (p.search || p.wiki || p.name);
    const [info, photos] = await Promise.all([
      fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&prop=extracts&exintro=1&explaintext=1&exchars=2500&gsrsearch=${encodeURIComponent(q)}`)
        .then(r => r.json()).then(j => Object.values(j.query?.pages || {})[0]).catch(() => null),
      gal(p)
    ]);
    if (!$("#moreInfo")) return;
    box.innerHTML = (info?.extract ? `<h3>${ar ? "نبذة تفصيلية" : "Discover the Story"}</h3><p>${esc(info.extract)}</p><p class="price-note"><a href="https://${lang}.wikipedia.org/?curid=${info.pageid}" target="_blank" rel="noopener">${ar ? "المصدر: ويكيبيديا" : "Source: Wikipedia"}</a></p>` : "")
      + (photos.length ? `<h3>${ar ? "معرض الصور" : "Photo Gallery"}</h3><div class="gallery">${photos.slice(0, 12).map(g => `<img loading="lazy" src="${esc(g.src)}" alt="${esc(p.name)}" onerror="this.remove()">`).join("")}</div><p class="price-note">${ar ? "الصور من ويكيميديا كومنز، ولكل صورة صاحبها." : "Photos from Wikimedia Commons; each has its own author and licence."}</p>` : "");
  }

  function openDetails(id) {
    const p = destinations.find(x => x.id === id); if (!p) return;
    $("#detailsContent").innerHTML = `<span class="eyebrow">${esc(p.governorate)} · ${esc(p.tag)}</span>
      <h2>${esc(p.name)}</h2><img class="details-main-image" data-id="${esc(p.id)}" alt="${esc(p.name)}">${!p.photo && p.wiki ? `<p class="price-note"><a href="https://en.wikipedia.org/wiki/${encodeURIComponent(p.wiki)}" target="_blank" rel="noopener">Photo source and credit: Wikipedia</a></p>` : ""}
      <p>${esc(p.description)}</p>${p.highlights?.length ? `<h3>Highlights</h3><ul>${p.highlights.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <div id="moreInfo"></div><p class="price-note">Visitor information, access, fees and opening hours can change. Confirm details with official sources before travelling.</p>
      <a class="ghost-btn" href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}" target="_blank" rel="noopener">View directions</a>`;
    loadPhotos(); enrich(p); modal.style.display = "block"; modal.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
    $(".close-modal",modal)?.focus();
  }
  window.EgyptGuide.openDetails = openDetails;
  function closeDetails() { modal.style.display="none"; modal.setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
  container?.addEventListener("click", e => { const b=e.target.closest("[data-details]"); if(b) openDetails(b.dataset.details); });
  $("#searchInput")?.addEventListener("input",renderPlaces);
  $("#governorateFilter")?.addEventListener("change",renderPlaces);
  $("#categoryFilter")?.addEventListener("change",renderPlaces);
  $(".close-modal")?.addEventListener("click",closeDetails);
  modal?.addEventListener("click",e=>{if(e.target===modal)closeDetails();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDetails();});

  const menuToggle=$("#menuToggle"), nav=$("#primaryNav");
  menuToggle?.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");menuToggle.setAttribute("aria-expanded",String(open));});
  nav?.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("is-open");menuToggle?.setAttribute("aria-expanded","false");}});

  function initMap() {
    const el=$("#egyptMap");
    if (!el || !window.L) { if(el) el.innerHTML='<p class="map-note">The interactive map needs an internet connection to load.</p>'; return; }
    map=L.map(el,{scrollWheelZoom:false}).setView([26.8,29.5],5);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
    markers=destinations.map(p=>{
      const marker=L.marker([p.lat,p.lng]).addTo(map);
      marker.bindPopup(`<div class="map-popup"><h3>${esc(p.name)}</h3><p>${esc(p.governorate)}</p><button type="button" data-map-details="${esc(p.id)}">View details</button></div>`);
      marker.on("popupopen",()=>{const b=document.querySelector(`[data-map-details="${p.id}"]`);b?.addEventListener("click",()=>openDetails(p.id),{once:true});});
      return {place:p,marker};
    });
    const mapSearch=$(".map-search input"), msg=$(".map-search-message");
    $(".map-search button")?.addEventListener("click",()=>{
      const q=(mapSearch?.value||"").trim().toLowerCase();
      const found=destinations.filter(p=>[p.name,p.governorate,window.AR?.[p.name],window.AR?.[p.governorate]].join(" ").toLowerCase().includes(q));
      if(!q){msg.textContent="Enter a destination or governorate.";return;}
      if(!found.length){msg.textContent="No matching destination found.";return;}
      msg.textContent=`Found ${found.length} destination${found.length===1?"":"s"}.`;
      if(found.length===1){const item=markers.find(m=>m.place.id===found[0].id);map.setView(item.marker.getLatLng(),11);item.marker.openPopup();}
      else {const group=L.featureGroup(found.map(p=>markers.find(m=>m.place.id===p.id).marker));map.fitBounds(group.getBounds().pad(.2));}
    });
    mapSearch?.addEventListener("keydown",e=>{if(e.key==="Enter")$(".map-search button")?.click();});
  }

  $("#createTripBtn")?.addEventListener("click",()=>{
    const gov=$("#tripGovernorate").value, type=$("#tripType").value, days=Number($("#tripDays").value), out=$("#tripResult");
    if(!Number.isInteger(days)||days<1||days>10){out.innerHTML='<p class="validation-error">Choose a trip length between 1 and 10 days.</p>';return;}
    let picks=destinations.filter(p=>(gov==="all"||p.governorate===gov)&&(type==="all"||p.category===type));
    if(!picks.length){out.innerHTML='<p class="validation-error">No destinations match those choices. Try another governorate or experience.</p>';return;}
    const count=Math.min(picks.length,days*2);
    picks=picks.slice(0,count);
    const groups=Array.from({length:days},(_,i)=>picks.slice(i*2,i*2+2)).filter(a=>a.length);
    out.innerHTML=`<h3>Your suggested ${days}-day outline</h3>${groups.map((g,i)=>`<div class="trip-day"><h3>Day ${i+1}</h3><ul>${g.map(p=>`<li><strong>${esc(p.name)}</strong> — ${esc(p.short)}</li>`).join("")}</ul></div>`).join("")}<p class="price-note">This is a starter itinerary, not a timed route. Check distances, transport, opening hours and current access before booking.</p>`;
  });

  $("#recommendBtn")?.addEventListener("click",()=>{
    const gov=$("#recommendGovernorate").value, cat=$("#recommendCategory").value;
    const result=destinations.filter(p=>(gov==="all"||p.governorate===gov)&&(cat==="all"||p.category===cat));
    $("#recommendationResult").innerHTML=result.length?`<h3>${result.length} destinations to explore</h3><div class="recommendation-list">${result.slice(0,8).map(card).join("")}</div>`:'<p class="validation-error">No destinations match these preferences. Try changing a filter.</p>';
    loadPhotos();
  });
  // Hero counters are based only on the bundled destination dataset.
  const stats=$("#heroStats");
  if(stats) stats.innerHTML=`<span><strong>${destinations.length}</strong> curated places</span><span><strong>${new Set(destinations.map(p=>p.governorate)).size}</strong> governorates</span><span><strong>${new Set(destinations.map(p=>p.category)).size}</strong> experiences</span>`;
  renderPlaces();
  try { initMap(); } catch (e) { console.error(e); }
  // Small progressive reveal, respecting reduced-motion preferences.
  if(false && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const targets=$$(".section-box"); targets.forEach(x=>x.classList.add("reveal"));
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in");observer.unobserve(entry.target);}}),{threshold:0});
    targets.forEach(x=>observer.observe(x));
  }
})();