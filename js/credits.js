// =========================================================
//  엔딩 크레딧 — 귀엽고 힘찬 애니메이션
// =========================================================

const STICKERS = ["🌟", "✨", "🌈", "🎈", "🎊", "🍀", "🌸", "💖", "🦋", "🌷"];
const CONFETTI_COLORS = ["#ff5b8a", "#ffd166", "#7ee0ff", "#7eff7e", "#c894ff", "#ffb347"];

async function showCredits() {
  showScreen("screen-credits");

  // 종이꽃가루 생성
  spawnConfetti();

  // 크레딧 카드 생성 — 방 순서대로
  const track = document.getElementById("credits-track");
  track.innerHTML = "";

  let delay = 0;
  for (const room of ROOMS) {
    for (const l of LANDFORMS_BY_ROOM[room.id]) {
      const card = document.createElement("div");
      card.className = "credit-card";
      card.style.animationDelay = (delay++ * 0.12) + "s";

      const sticker = STICKERS[Math.floor(Math.random() * STICKERS.length)];

      card.innerHTML = `
        <span class="sticker">${sticker}</span>
        <div class="photo-wrap">
          <img alt="${l.name}" />
        </div>
        <span class="room-tag">${room.icon} ${room.name}</span>
        <h4>${l.name}</h4>
        <p class="fun">${l.funFact}</p>
      `;
      track.appendChild(card);

      // 사진을 비동기로 로드 (이미 캐시되어 있을 가능성 큼)
      const img = card.querySelector("img");
      fetchWikimediaPhoto(l.wikiSearch).then(photo => {
        if (photo) img.src = photo.url;
        else img.src = diagramUrl(l.diagrams[0]); // fallback to diagram
      });
    }
  }
}

function spawnConfetti() {
  const el = document.getElementById("confetti");
  el.innerHTML = "";
  for (let i = 0; i < 60; i++) {
    const s = document.createElement("span");
    s.style.left = (Math.random() * 100) + "vw";
    s.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    s.style.animationDuration = (4 + Math.random() * 5) + "s";
    s.style.animationDelay = (Math.random() * 4) + "s";
    s.style.transform = `rotate(${Math.random() * 360}deg)`;
    el.appendChild(s);
  }
}
