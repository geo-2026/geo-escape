// =========================================================
//  Leaflet 세계지도 — 마커 + 팝업 카드 + Wikimedia 사진
// =========================================================

const ROOM_COLOR = {
  karst: "#7a5cff",
  arid: "#ffb347",
  glacier: "#7ee0ff",
  coast: "#4fb3ff",
  volcano: "#ff5050"
};

let _map = null;
let _markers = [];

function initLeafletMap() {
  if (_map) {
    _map.invalidateSize();
    return;
  }
  _map = L.map("leaflet-map", {
    worldCopyJump: true,
    scrollWheelZoom: true,
    minZoom: 2,
    maxZoom: 8
  }).setView([25, 15], 2);

  // 어두운 톤의 타일 (CartoDB Dark Matter — CC BY)
  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> · ' +
      '&copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: "abcd",
    maxZoom: 19
  }).addTo(_map);

  LANDFORMS.forEach(l => {
    const color = ROOM_COLOR[l.room];
    const icon = L.divIcon({
      className: "",
      html: `<div class="geo-marker" style="background:${color}"></div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });
    const m = L.marker(l.coords, { icon }).addTo(_map);
    m.bindPopup(makePopupHtml(l), { minWidth: 240, maxWidth: 260 });
    m.on("popupopen", () => loadPopupPhoto(l));
    _markers.push(m);
  });
}

function makePopupHtml(l) {
  return `
    <div class="popup-card" data-id="${l.id}">
      <h4>${l.name}</h4>
      <div class="place">${l.place} · ${formatCoords(l.coords)}</div>
      <img id="popup-img-${l.id}" alt="${l.name}" src="" />
      <p>${l.description}</p>
    </div>
  `;
}

function formatCoords([lat, lng]) {
  const ns = lat >= 0 ? "N" : "S";
  const ew = lng >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(2)}°${ns}, ${Math.abs(lng).toFixed(2)}°${ew}`;
}

async function loadPopupPhoto(l) {
  const img = document.getElementById(`popup-img-${l.id}`);
  if (!img || img.src) return;
  const photo = await fetchWikimediaPhoto(l.wikiSearch);
  if (photo && img) img.src = photo.url;
}

function openMapModal() {
  document.getElementById("map-modal").classList.add("open");
  // 모달 표시 후 leaflet 사이즈 보정 필요
  setTimeout(() => initLeafletMap(), 50);
}
function closeMapModal() {
  document.getElementById("map-modal").classList.remove("open");
}
