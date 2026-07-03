(function () {
  "use strict";

  const STORAGE_KEYS = {
    userPlaces: "orkney_user_places",
    favourites: "orkney_favourites",
    simpleMode: "orkney_simple_mode"
  };

  const TYPE_META = {
    food: { color: "#d9622b", icon: "🍽️" },
    attraction: { color: "#8a63a8", icon: "📍" },
    travel: { color: "#0f5e8c", icon: "⛴️" },
    useful: { color: "#5c6167", icon: "ℹ️" },
    accommodation: { color: "#b58c1f", icon: "🛏️" }
  };

  const CHIP_SETS = {
    eat: [
      { key: "near-kirkwall", label: "Near Kirkwall", test: p => p.area === "Kirkwall" },
      { key: "near-stromness", label: "Near Stromness", test: p => p.area === "Stromness" },
      { key: "families", label: "Good for families", test: p => p.bestFor.includes("Families") },
      { key: "older", label: "Good for older visitors", test: p => p.bestFor.includes("Older visitors") },
      { key: "booking", label: "Needs booking", test: p => p.booking === "Required" || p.booking === "Recommended" },
      { key: "quick", label: "Food now", test: p => p.bestFor.includes("Quick stop") }
    ],
    see: [
      { key: "near-kirkwall", label: "Near Kirkwall", test: p => p.area === "Kirkwall" },
      { key: "near-stromness", label: "Near Stromness", test: p => p.area === "Stromness" },
      { key: "free", label: "Free", test: p => p.costGuide === "Free" },
      { key: "rainy", label: "Rainy day", test: p => p.bestFor.includes("Rainy day") },
      { key: "easy", label: "Easy access", test: p => p.tags.includes("easy-access") },
      { key: "booking", label: "Needs booking", test: p => p.booking === "Required" || p.booking === "Recommended" }
    ],
    travel: [
      { key: "to-orkney", label: "Getting to Orkney", test: p => p.category === "Getting to Orkney" },
      { key: "around", label: "Getting around", test: p => p.category === "Getting Around Orkney" },
      { key: "island", label: "Island travel", test: p => p.category === "Island Travel" },
      { key: "ferry", label: "Ferry info", test: p => p.tags.includes("ferry") },
      { key: "booking", label: "Needs booking", test: p => p.booking === "Required" || p.booking === "Recommended" }
    ],
    useful: [
      { key: "near-kirkwall", label: "Near Kirkwall", test: p => p.area === "Kirkwall" },
      { key: "near-stromness", label: "Near Stromness", test: p => p.area === "Stromness" },
      { key: "toilets", label: "Toilets", test: p => p.category === "Toilets" },
      { key: "parking", label: "Parking", test: p => p.category === "Parking" },
      { key: "indoor", label: "Indoor option", test: p => p.category === "Indoor option" },
      { key: "emergency", label: "Emergency info", test: p => p.category === "Emergency info" }
    ]
  };

  const state = {
    currentSection: "map",
    simpleMode: localStorage.getItem(STORAGE_KEYS.simpleMode) === "true",
    userPlaces: loadJSON(STORAGE_KEYS.userPlaces, []),
    favourites: new Set(loadJSON(STORAGE_KEYS.favourites, [])),
    search: { eat: "", see: "", travel: "", useful: "" },
    activeChips: { eat: new Set(), see: new Set(), travel: new Set(), useful: new Set() },
    showFavOnly: { eat: false, see: false, travel: false, useful: false },
    map: null,
    markersLayer: null,
    mapReady: false,
    expandedCards: new Set(),
    pillSelections: { bestFor: new Set() }
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function allPlaces() {
    return DEFAULT_PLACES.concat(state.userPlaces);
  }

  function placesByType(type) {
    return allPlaces().filter(p => p.type === type);
  }

  function esc(str) {
    if (!str) return "";
    return String(str).replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  // ---------------- Navigation ----------------

  function initNav() {
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => switchSection(btn.dataset.section));
    });
  }

  function switchSection(section) {
    state.currentSection = section;
    document.querySelectorAll(".app-section").forEach(el => {
      el.classList.toggle("active", el.dataset.section === section);
    });
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.section === section);
    });
    if (section === "map") {
      ensureMap();
      setTimeout(() => state.map && state.map.invalidateSize(), 50);
    } else if (["eat", "see", "travel", "useful"].includes(section)) {
      renderList(section);
    }
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  // ---------------- Simple mode ----------------

  function initSimpleMode() {
    const toggle = document.getElementById("simpleModeToggle");
    applySimpleMode();
    toggle.addEventListener("click", () => {
      state.simpleMode = !state.simpleMode;
      localStorage.setItem(STORAGE_KEYS.simpleMode, String(state.simpleMode));
      applySimpleMode();
      renderAllLists();
    });
  }

  function applySimpleMode() {
    document.body.classList.toggle("simple-mode", state.simpleMode);
    const toggle = document.getElementById("simpleModeToggle");
    toggle.setAttribute("aria-pressed", String(state.simpleMode));
  }

  // ---------------- Chips & search ----------------

  function initToolbars() {
    ["eat", "see", "travel", "useful"].forEach(section => {
      const searchInput = document.querySelector(`.search-box[data-target="${section}"]`);
      if (searchInput) {
        searchInput.addEventListener("input", () => {
          state.search[section] = searchInput.value.trim().toLowerCase();
          renderList(section);
        });
      }
      const chipRow = document.querySelector(`.chip-row[data-chips="${section}"]`);
      if (chipRow) {
        chipRow.innerHTML = "";
        const favChip = document.createElement("button");
        favChip.className = "chip chip-fav";
        favChip.textContent = "★ Favourites";
        favChip.addEventListener("click", () => {
          state.showFavOnly[section] = !state.showFavOnly[section];
          favChip.classList.toggle("active", state.showFavOnly[section]);
          renderList(section);
        });
        chipRow.appendChild(favChip);

        CHIP_SETS[section].forEach(chip => {
          const btn = document.createElement("button");
          btn.className = "chip";
          btn.textContent = chip.label;
          btn.addEventListener("click", () => {
            if (state.activeChips[section].has(chip.key)) {
              state.activeChips[section].delete(chip.key);
              btn.classList.remove("active");
            } else {
              state.activeChips[section].add(chip.key);
              btn.classList.add("active");
            }
            renderList(section);
          });
          chipRow.appendChild(btn);
        });
      }
    });
  }

  function applyFilters(section, places) {
    let list = places;
    const q = state.search[section];
    if (q) {
      list = list.filter(p =>
        (p.name + " " + p.area + " " + p.category + " " + (p.tags || []).join(" "))
          .toLowerCase()
          .includes(q)
      );
    }
    const activeChips = state.activeChips[section];
    if (activeChips.size) {
      const chipDefs = CHIP_SETS[section].filter(c => activeChips.has(c.key));
      list = list.filter(p => chipDefs.every(c => c.test(p)));
    }
    if (state.showFavOnly[section]) {
      list = list.filter(p => state.favourites.has(p.id));
    }
    return list;
  }

  // ---------------- Cards ----------------

  function bookingBadgeClass(booking) {
    if (booking === "Required") return "booking-required";
    if (booking === "Recommended") return "booking-recommended";
    return "booking-no";
  }

  function buildCard(place) {
    const isFav = state.favourites.has(place.id);
    const isSimple = state.simpleMode;
    const isExpanded = state.expandedCards.has(place.id);
    const desc = isSimple ? (place.simpleDescription || place.description) : place.description;

    let metaBits = [place.area];
    if (place.category) metaBits.push(place.category);
    const meta = metaBits.filter(Boolean).join(" · ");

    let badges = "";
    if (!isSimple) {
      if (place.costGuide) badges += `<span class="badge cost">${esc(place.costGuide)}</span>`;
      if (place.booking) badges += `<span class="badge ${bookingBadgeClass(place.booking)}">Booking: ${esc(place.booking)}</span>`;
      (place.bestFor || []).forEach(b => badges += `<span class="badge">${esc(b)}</span>`);
      if (place.timeNeeded) badges += `<span class="badge">${esc(place.timeNeeded)}</span>`;
    } else {
      if (place.booking && place.booking !== "No") {
        badges += `<span class="badge ${bookingBadgeClass(place.booking)}">Booking: ${esc(place.booking)}</span>`;
      }
      if (place.costGuide) badges += `<span class="badge cost">${esc(place.costGuide)}</span>`;
    }

    let notes = "";
    if (!isSimple) {
      if (place.mobilityNote) notes += `<div class="card-note"><strong>Mobility:</strong> ${esc(place.mobilityNote)}</div>`;
      if (place.weatherNote) notes += `<div class="card-note"><strong>Weather:</strong> ${esc(place.weatherNote)}</div>`;
      if (place.from && place.to) notes += `<div class="card-note"><strong>Route:</strong> ${esc(place.from)} → ${esc(place.to)}</div>`;
      if (place.operator) notes += `<div class="card-note"><strong>Operator:</strong> ${esc(place.operator)}</div>`;
    }

    let buttons = "";
    if (place.googleMapsUrl) {
      buttons += `<a class="btn btn-primary" href="${esc(place.googleMapsUrl)}" target="_blank" rel="noopener">${isSimple ? "Go here" : "📍 Open in Maps"}</a>`;
    }
    if (place.phone) {
      buttons += `<a class="btn btn-secondary" href="tel:${esc(place.phone.replace(/\s+/g, ""))}">📞 Call</a>`;
    }
    if (!isSimple && place.websiteUrl) {
      buttons += `<a class="btn btn-ghost" href="${esc(place.websiteUrl)}" target="_blank" rel="noopener">🌐 Website</a>`;
    }
    if (isSimple) {
      buttons += `<button class="btn btn-ghost more-info-btn" data-id="${esc(place.id)}">${isExpanded ? "Hide info" : "More info"}</button>`;
    }

    let moreInfoBlock = "";
    if (isSimple) {
      let extra = `<div class="card-desc">${esc(place.description)}</div>`;
      if (place.mobilityNote) extra += `<div class="card-note"><strong>Mobility:</strong> ${esc(place.mobilityNote)}</div>`;
      if (place.weatherNote) extra += `<div class="card-note"><strong>Weather:</strong> ${esc(place.weatherNote)}</div>`;
      if (place.websiteUrl) extra += `<div style="margin-top:8px;"><a class="btn btn-ghost" style="width:100%;" href="${esc(place.websiteUrl)}" target="_blank" rel="noopener">🌐 Website</a></div>`;
      moreInfoBlock = `<div class="more-info-block ${isExpanded ? "open" : ""}" id="more-${esc(place.id)}">${extra}</div>`;
    }

    return `
      <article class="place-card" data-type="${esc(place.type)}" data-id="${esc(place.id)}">
        <div class="card-top">
          <div class="card-title-block">
            <div class="card-title">${esc(place.name)}</div>
            <div class="card-meta">${esc(meta)}</div>
          </div>
          <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${esc(place.id)}" aria-label="Save favourite">${isFav ? "★" : "☆"}</button>
        </div>
        ${badges ? `<div class="badge-row">${badges}</div>` : ""}
        ${!isSimple ? `<div class="card-desc">${esc(desc)}</div>` : ""}
        ${notes}
        <div class="card-buttons">${buttons}</div>
        ${moreInfoBlock}
      </article>
    `;
  }

  function renderList(section) {
    const typeMap = { eat: "food", see: "attraction", travel: "travel", useful: "useful" };
    const container = document.getElementById(`list-${section}`);
    if (!container) return;
    const places = applyFilters(section, placesByType(typeMap[section]));
    if (!places.length) {
      container.innerHTML = `<div class="empty-state"><span class="emoji">🌦️</span>Nothing matches yet.<br>Try clearing a filter or search.</div>`;
      return;
    }
    container.innerHTML = places.map(buildCard).join("");
    attachCardEvents(container);
  }

  function attachCardEvents(container) {
    container.querySelectorAll("[data-fav]").forEach(btn => {
      btn.addEventListener("click", () => toggleFavourite(btn.dataset.fav));
    });
    container.querySelectorAll(".more-info-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (state.expandedCards.has(id)) state.expandedCards.delete(id);
        else state.expandedCards.add(id);
        renderList(state.currentSection);
      });
    });
  }

  function toggleFavourite(id) {
    if (state.favourites.has(id)) state.favourites.delete(id);
    else state.favourites.add(id);
    saveJSON(STORAGE_KEYS.favourites, Array.from(state.favourites));
    renderList(state.currentSection);
    if (state.mapReady) renderMapMarkers();
  }

  function renderAllLists() {
    ["eat", "see", "travel", "useful"].forEach(renderList);
  }

  // ---------------- Travel quick actions ----------------

  function initQuickActions() {
    document.querySelectorAll(".quick-action-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const chipKey = btn.dataset.chip;
        state.activeChips.travel = new Set([chipKey]);
        document.querySelectorAll('.chip-row[data-chips="travel"] .chip').forEach(chip => {
          chip.classList.toggle("active", chip.textContent === btn.dataset.chiplabel);
        });
        renderList("travel");
        document.getElementById("list-travel").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // ---------------- Map ----------------

  function markerIcon(type) {
    const meta = TYPE_META[type] || TYPE_META.useful;
    return L.divIcon({
      className: "",
      html: `<div class="marker-pin" style="background:${meta.color}"><span>${meta.icon}</span></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 28],
      popupAnchor: [0, -26]
    });
  }

  function areaIcon() {
    return L.divIcon({
      className: "",
      html: `<div class="marker-area">📍 area</div>`,
      iconSize: [null, null],
      iconAnchor: [10, 10]
    });
  }

  function ensureMap() {
    if (state.mapReady) return;
    state.map = L.map("leafletMap", { zoomControl: true }).setView([59.02, -3.05], 10);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(state.map);
    state.markersLayer = L.layerGroup().addTo(state.map);
    state.mapReady = true;
    renderMapMarkers();
  }

  function popupHtml(place) {
    let buttons = "";
    if (place.googleMapsUrl) {
      buttons += `<a class="btn btn-primary" href="${esc(place.googleMapsUrl)}" target="_blank" rel="noopener">📍 Open in Google Maps</a>`;
    }
    if (place.phone) {
      buttons += `<a class="btn btn-secondary" href="tel:${esc(place.phone.replace(/\s+/g, ""))}">📞 Call</a>`;
    }
    if (place.websiteUrl) {
      buttons += `<a class="btn btn-ghost" href="${esc(place.websiteUrl)}" target="_blank" rel="noopener">🌐 Website</a>`;
    }
    let noteBits = [];
    if (place.booking) noteBits.push(`Booking: ${place.booking}`);
    if (place.costGuide) noteBits.push(`Cost: ${place.costGuide}`);
    return `
      <div class="popup-title">${esc(place.name)}</div>
      <div class="popup-meta">${esc(place.area)}${place.category ? " · " + esc(place.category) : ""}</div>
      <div class="popup-desc">${esc(place.simpleDescription || place.description)}</div>
      ${noteBits.length ? `<div class="popup-note">${esc(noteBits.join(" · "))}</div>` : ""}
      <div class="popup-buttons">${buttons}</div>
    `;
  }

  function renderMapMarkers() {
    state.markersLayer.clearLayers();
    NAMED_AREAS.forEach(area => {
      const marker = L.marker([area.lat, area.lng], {
        icon: L.divIcon({
          className: "",
          html: `<div class="marker-area">${esc(area.name)}</div>`,
          iconSize: [null, null],
          iconAnchor: [30, 10]
        }),
        zIndexOffset: -1000
      });
      marker.bindPopup(`
        <div class="popup-title">${esc(area.name)}</div>
        <div class="popup-desc">Area of Orkney</div>
        <div class="popup-buttons">
          <a class="btn btn-primary" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(area.name + " Orkney")}" target="_blank" rel="noopener">📍 Open in Google Maps</a>
        </div>
      `);
      state.markersLayer.addLayer(marker);
    });

    allPlaces().forEach(place => {
      if (!place.coordinates || !place.coordinates.lat) return;
      const marker = L.marker([place.coordinates.lat, place.coordinates.lng], {
        icon: markerIcon(place.type)
      });
      marker.bindPopup(popupHtml(place), { maxWidth: 260 });
      state.markersLayer.addLayer(marker);
    });
  }

  // ---------------- Add Spot form ----------------

  function initAddForm() {
    const form = document.getElementById("addSpotForm");
    const pillGroups = form.querySelectorAll("[data-pill-group]");
    pillGroups.forEach(group => {
      const groupName = group.dataset.pillGroup;
      group.querySelectorAll(".pill-option").forEach(pill => {
        pill.addEventListener("click", () => {
          if (groupName === "bestFor") {
            pill.classList.toggle("selected");
          } else {
            group.querySelectorAll(".pill-option").forEach(p => p.classList.remove("selected"));
            pill.classList.add("selected");
          }
        });
      });
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      submitNewPlace(form);
    });
  }

  function getSinglePill(form, groupName) {
    const el = form.querySelector(`[data-pill-group="${groupName}"] .pill-option.selected`);
    return el ? el.dataset.value : "";
  }

  function getMultiPill(form, groupName) {
    return Array.from(form.querySelectorAll(`[data-pill-group="${groupName}"] .pill-option.selected`)).map(p => p.dataset.value);
  }

  function submitNewPlace(form) {
    const name = form.querySelector("#f-name").value.trim();
    const area = form.querySelector("#f-area").value;
    if (!name || !area) {
      showToast("Please add at least a name and an area.");
      return;
    }
    const type = getSinglePill(form, "type") || "attraction";
    const note = form.querySelector("#f-note").value.trim();
    const mapsUrl = form.querySelector("#f-maps").value.trim();
    const costGuide = form.querySelector("#f-cost").value;
    const booking = getSinglePill(form, "booking") || "Not sure";
    const bestFor = getMultiPill(form, "bestFor");
    const phone = form.querySelector("#f-phone").value.trim();
    const website = form.querySelector("#f-website").value.trim();

    const coords = AREA_COORDS[area] || AREA_COORDS["Other"];
    const jitter = () => (Math.random() - 0.5) * 0.006;

    const typeToInternal = { Food: "food", Attraction: "attraction", Travel: "travel", Useful: "useful", Accommodation: "accommodation" };

    const newPlace = {
      id: "user-" + Date.now(),
      type: typeToInternal[type] || "attraction",
      name: name,
      area: area,
      island: "",
      category: type,
      tags: ["user-submitted"],
      description: note || "Added by a fellow visitor.",
      simpleDescription: note || "Added by a fellow visitor.",
      costGuide: costGuide || "",
      booking: booking,
      timeNeeded: "",
      mobilityNote: "",
      weatherNote: "",
      bestFor: bestFor,
      operator: "",
      from: "",
      to: "",
      phone: phone,
      websiteUrl: website,
      googleMapsUrl: mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + " " + area + " Orkney")}`,
      coordinates: { lat: coords.lat + jitter(), lng: coords.lng + jitter() },
      source: "user"
    };

    state.userPlaces.push(newPlace);
    saveJSON(STORAGE_KEYS.userPlaces, state.userPlaces);

    form.reset();
    form.querySelectorAll(".pill-option.selected").forEach(p => p.classList.remove("selected"));

    if (state.mapReady) renderMapMarkers();
    renderAllLists();

    showToast("Added. You can now see it on the map.");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
  }

  // ---------------- Init ----------------

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initSimpleMode();
    initToolbars();
    initQuickActions();
    initAddForm();
    renderAllLists();
    ensureMap();
  });
})();
