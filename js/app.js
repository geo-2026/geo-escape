// =========================================================
//  GEO ESCAPE — 게임 로직
// =========================================================

const STATE = {
  solved: new Set(),       // landform ids
  hintsUsed: 0,
  currentRoom: null,       // room id
  currentIndex: 0,         // index within room
  unlockedRooms: new Set(["karst"])  // 처음엔 카르스트만 열림
};

// ─── 화면 전환 ─────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
}

// ─── 인트로 → 허브 ────────────────────────────────────
document.getElementById("btn-start").addEventListener("click", () => {
  renderHub();
  showScreen("screen-hub");
});

// ─── 허브 렌더링 ───────────────────────────────────────
function renderHub() {
  const wrap = document.getElementById("rooms");
  wrap.innerHTML = "";

  ROOMS.forEach((room, idx) => {
    const landforms = LANDFORMS_BY_ROOM[room.id];
    const solvedCount = landforms.filter(l => STATE.solved.has(l.id)).length;
    const total = landforms.length;
    const cleared = solvedCount === total;
    const unlocked = STATE.unlockedRooms.has(room.id);

    const card = document.createElement("div");
    card.className = "room-card" + (cleared ? " cleared" : "") + (!unlocked ? " locked" : "");
    card.innerHTML = `
      <div class="icon">${room.icon}</div>
      <h3>${room.name}</h3>
      <div class="sub">${room.subtitle} · 표본 ${total}개</div>
      <p class="intro">${room.intro}</p>
      <div class="meta">
        <span>${cleared ? "✔ 해독 완료" : `진행 ${solvedCount}/${total}`}</span>
        <span>${unlocked ? "▶ 입장" : "🔒 잠김"}</span>
      </div>
      <div class="progress-bar"><div style="width:${(solvedCount/total)*100}%"></div></div>
    `;
    if (unlocked) {
      card.addEventListener("click", () => enterRoom(room.id));
    }
    wrap.appendChild(card);
  });

  document.getElementById("hud-solved").textContent = STATE.solved.size;
  document.getElementById("hud-hints").textContent = STATE.hintsUsed;
  document.getElementById("btn-escape").disabled = STATE.solved.size < LANDFORMS.length;
}

// ─── 방 입장 ───────────────────────────────────────────
function enterRoom(roomId) {
  STATE.currentRoom = roomId;
  const landforms = LANDFORMS_BY_ROOM[roomId];
  // 풀이하지 않은 첫 번째 문제로 이동
  const idx = landforms.findIndex(l => !STATE.solved.has(l.id));
  STATE.currentIndex = idx >= 0 ? idx : 0;
  const room = ROOMS.find(r => r.id === roomId);
  document.getElementById("room-name").textContent =
    `${room.icon} ${room.name} — ${room.subtitle}`;
  document.getElementById("screen-room").style
    .setProperty("--room-theme", hexToRgba(room.theme, 0.5));
  renderPuzzle();
  showScreen("screen-room");
}

function hexToRgba(hex, a) {
  const m = hex.replace("#", "");
  const r = parseInt(m.slice(0,2), 16);
  const g = parseInt(m.slice(2,4), 16);
  const b = parseInt(m.slice(4,6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

// ─── 퍼즐 렌더링 ──────────────────────────────────────
function renderPuzzle() {
  const landforms = LANDFORMS_BY_ROOM[STATE.currentRoom];
  // 다음으로 풀어야 할 문제 (이미 푼 것은 건너뜀)
  while (STATE.currentIndex < landforms.length
         && STATE.solved.has(landforms[STATE.currentIndex].id)) {
    STATE.currentIndex++;
  }

  if (STATE.currentIndex >= landforms.length) {
    // 방 클리어 → 다음 방 잠금 해제 → 허브로
    const idx = ROOMS.findIndex(r => r.id === STATE.currentRoom);
    if (idx >= 0 && idx + 1 < ROOMS.length) {
      STATE.unlockedRooms.add(ROOMS[idx + 1].id);
    }
    showHubWithToast("✔ 방 해독 완료. 다음 봉인이 풀렸다.");
    return;
  }

  const l = landforms[STATE.currentIndex];

  document.getElementById("puzzle-no").textContent = STATE.currentIndex + 1;
  document.getElementById("room-progress").textContent =
    `${STATE.currentIndex + (STATE.solved.has(l.id) ? 1 : 0)} / ${landforms.length}`;

  // 모식도 (첫 번째)
  const img = document.getElementById("diagram-img");
  img.src = diagramUrl(l.diagrams[0]);

  // 모식도 썸네일 (여러 장 있을 때)
  const thumbs = document.getElementById("diagram-thumbs");
  thumbs.innerHTML = "";
  l.diagrams.forEach((d, i) => {
    const t = document.createElement("img");
    t.src = diagramUrl(d);
    if (i === 0) t.classList.add("active");
    t.addEventListener("click", () => {
      img.src = t.src;
      thumbs.querySelectorAll("img").forEach(x => x.classList.remove("active"));
      t.classList.add("active");
    });
    thumbs.appendChild(t);
  });

  // 힌트 패널 초기화
  document.getElementById("hint-photo").classList.add("hidden");
  document.getElementById("hint-text").classList.add("hidden");
  document.getElementById("btn-hint-photo").classList.remove("used");
  document.getElementById("btn-hint-text").classList.remove("used");
  document.getElementById("photo-img").src = "";
  document.getElementById("photo-credit").textContent = "";
  document.getElementById("photo-loading").classList.remove("hidden");

  // 답안
  const row = document.getElementById("answer-row");
  row.innerHTML = "";
  const opts = shuffle([...l.choices]);
  opts.forEach(opt => {
    const b = document.createElement("button");
    b.className = "answer";
    b.textContent = opt;
    b.addEventListener("click", () => onAnswer(b, opt, l));
    row.appendChild(b);
  });

  document.getElementById("feedback").textContent = "";
  document.getElementById("feedback").className = "feedback";

  // 힌트 버튼 핸들러
  document.getElementById("btn-hint-photo").onclick = () => useHintPhoto(l);
  document.getElementById("btn-hint-text").onclick = () => useHintText(l);
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ─── 힌트: 사진 ───────────────────────────────────────
async function useHintPhoto(l) {
  const btn = document.getElementById("btn-hint-photo");
  if (btn.classList.contains("used")) return;
  btn.classList.add("used");
  STATE.hintsUsed++;
  document.getElementById("hud-hints").textContent = STATE.hintsUsed;

  const panel = document.getElementById("hint-photo");
  panel.classList.remove("hidden");

  const photo = await fetchWikimediaPhoto(l.wikiSearch);
  const img = document.getElementById("photo-img");
  const loading = document.getElementById("photo-loading");
  const credit = document.getElementById("photo-credit");

  if (photo) {
    img.src = photo.url;
    img.onload = () => loading.classList.add("hidden");
    credit.innerHTML = `© Wikimedia Commons · ${photo.license} · ${escapeHtml(photo.artist)}`;
  } else {
    loading.textContent = "사진을 불러올 수 없습니다. 모식도와 노트를 활용하세요.";
  }
}

// ─── 힌트: 설명 ───────────────────────────────────────
function useHintText(l) {
  const btn = document.getElementById("btn-hint-text");
  if (btn.classList.contains("used")) return;
  btn.classList.add("used");
  STATE.hintsUsed++;
  document.getElementById("hud-hints").textContent = STATE.hintsUsed;

  document.getElementById("hint-text").classList.remove("hidden");
  document.getElementById("text-desc").textContent = l.description;
  document.getElementById("text-formation").textContent = "형성 과정 — " + l.formation;
}

// ─── 답안 처리 ────────────────────────────────────────
function onAnswer(btn, choice, l) {
  const buttons = document.querySelectorAll("#answer-row .answer");
  if ([...buttons].some(b => b.classList.contains("correct"))) return; // 이미 정답

  if (choice === l.name) {
    btn.classList.add("correct");
    buttons.forEach(b => b.classList.add("disabled"));
    STATE.solved.add(l.id);
    const fb = document.getElementById("feedback");
    fb.className = "feedback ok";
    fb.innerHTML = `✔ 정답! <b>${l.name}</b><span class="place">${l.place}</span>`;
    document.getElementById("hud-solved").textContent = STATE.solved.size;

    // 잠시 후 다음 문제
    setTimeout(() => {
      STATE.currentIndex++;
      renderPuzzle();
    }, 1500);
  } else {
    btn.classList.add("wrong", "disabled");
    const fb = document.getElementById("feedback");
    fb.className = "feedback no";
    fb.textContent = "✘ 오답. 다시 한 번 단서를 살펴라.";
  }
}

// ─── 네비게이션 ───────────────────────────────────────
document.getElementById("btn-back-hub").addEventListener("click", () => {
  renderHub();
  showScreen("screen-hub");
});

document.getElementById("btn-map").addEventListener("click", openMapModal);
document.getElementById("btn-close-map").addEventListener("click", closeMapModal);
document.getElementById("map-modal").addEventListener("click", e => {
  if (e.target.id === "map-modal") closeMapModal();
});

document.getElementById("btn-reset").addEventListener("click", () => {
  if (!confirm("진행 상황이 모두 초기화됩니다. 계속할까요?")) return;
  STATE.solved.clear();
  STATE.hintsUsed = 0;
  STATE.unlockedRooms = new Set(["karst"]);
  renderHub();
});

document.getElementById("btn-escape").addEventListener("click", () => {
  if (STATE.solved.size < LANDFORMS.length) return;
  showCredits();
});

document.getElementById("btn-replay").addEventListener("click", () => {
  STATE.solved.clear();
  STATE.hintsUsed = 0;
  STATE.unlockedRooms = new Set(["karst"]);
  renderHub();
  showScreen("screen-hub");
});
document.getElementById("btn-credits-map").addEventListener("click", openMapModal);

// 허브 토스트
function showHubWithToast(msg) {
  renderHub();
  showScreen("screen-hub");
  // 간단 토스트
  const t = document.createElement("div");
  t.textContent = msg;
  Object.assign(t.style, {
    position: "fixed", bottom: "30px", left: "50%",
    transform: "translateX(-50%)",
    background: "#0ea05a", color: "#fff",
    padding: "12px 22px", borderRadius: "6px",
    fontSize: "15px", letterSpacing: "0.06em",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
    zIndex: 9999, opacity: 0, transition: "opacity .25s"
  });
  document.body.appendChild(t);
  requestAnimationFrame(() => t.style.opacity = 1);
  setTimeout(() => {
    t.style.opacity = 0;
    setTimeout(() => t.remove(), 400);
  }, 2400);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ESC 키로 모달 닫기
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeMapModal();
});
