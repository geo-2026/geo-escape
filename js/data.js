// =========================================================
//  지형 데이터 - GEO ESCAPE
//  자료 우선순위: 모식도 → 사진 → 설명
// =========================================================

const ROOMS = [
  {
    id: "karst",
    name: "석회암 동굴",
    subtitle: "Karst Chamber",
    icon: "🕯️",
    intro: "물방울이 떨어지는 소리만 들린다. 동굴 안에는 다섯 개의 봉인이 있다.",
    theme: "#7a5cff"
  },
  {
    id: "arid",
    name: "건조의 사막",
    subtitle: "Arid Wasteland",
    icon: "🌵",
    intro: "타들어가는 모래 바람. 시야 너머로 거대한 그림자가 움직인다.",
    theme: "#ffb347"
  },
  {
    id: "glacier",
    name: "빙하의 협곡",
    subtitle: "Frozen Valley",
    icon: "❄️",
    intro: "얼음이 갈라지는 소리. 잘못 디디면 다시는 돌아올 수 없다.",
    theme: "#7ee0ff"
  },
  {
    id: "coast",
    name: "단절된 해안",
    subtitle: "Severed Coast",
    icon: "🌊",
    intro: "파도가 절벽을 깎는 소리가 점점 가까워진다. 일곱 개의 표식이 필요하다.",
    theme: "#4fb3ff"
  },
  {
    id: "volcano",
    name: "잠들지 않는 화구",
    subtitle: "Restless Crater",
    icon: "🌋",
    intro: "발 아래에서 진동이 느껴진다. 너의 시간은 끝나가고 있다.",
    theme: "#ff5050"
  }
];

// 지형 마스터 데이터
// diagrams: geo data 폴더 안의 실제 파일명
// coords: 대표 실제 위치 [lat, lng]
// place: 대표 지명
// wikiSearch: Wikimedia Commons 검색 키워드 (영문이 효과적)
// choices: 정답을 포함한 객관식 보기
const LANDFORMS = [
  // ── 카르스트 지형 ─────────────────────────────────────
  {
    id: "stalactite",
    name: "종유석",
    room: "karst",
    diagrams: ["종유석 모식도 1.jpg", "종유석 모식도 2.jpg", "종유석 모식도 3.jpg"],
    description: "석회암 동굴 천장에서 탄산칼슘이 침전되어 고드름 모양으로 자라 내려오는 지형. 위에서 아래로 한 방울씩 시간이 새겨진다.",
    formation: "석회암(CaCO₃)이 약산성의 지하수에 용해된 뒤, 동굴 천장에서 다시 침전되어 고드름 모양으로 성장한다.",
    funFact: "1cm 자라는 데 평균 100년이 걸린다.",
    place: "Postojna Cave, Slovenia",
    coords: [45.7833, 14.2039],
    wikiSearch: "Stalactite Postojna cave",
    choices: ["종유석", "석순", "석주", "탑카르스트"]
  },
  {
    id: "stalagmite",
    name: "석순",
    room: "karst",
    diagrams: ["석순 모식도1.jpg", "석순 모식도 2.jpg", "석순 모식도3.jpg"],
    description: "동굴 바닥에서 위로 자라는 죽순 모양의 침전물. 천장에서 떨어진 물방울이 바닥에 닿아 형성된다.",
    formation: "동굴 천장에서 떨어진 탄산칼슘이 풍부한 물이 바닥에서 증발·침전되며 위로 솟아오른다.",
    funFact: "종유석보다 더 굵고 뭉툭한 형태를 띈다.",
    place: "Carlsbad Caverns, USA",
    coords: [32.1759, -104.4441],
    wikiSearch: "Stalagmite Carlsbad Caverns",
    choices: ["석순", "종유석", "석주", "버섯바위"]
  },
  {
    id: "column",
    name: "석주",
    room: "karst",
    diagrams: ["석주 모식도 1.jpg", "석주 모식도 2.jpg", "석주 모식도 3.jpg"],
    description: "천장의 종유석과 바닥의 석순이 만나서 하나의 기둥을 이룬 지형.",
    formation: "수천~수만 년 동안 종유석과 석순이 동시에 성장하여 결국 맞닿아 기둥이 된다.",
    funFact: "한 번 만들어진 석주는 동굴의 천장과 바닥을 지지하는 역할을 한다.",
    place: "Škocjan Caves, Slovenia",
    coords: [45.6628, 13.9897],
    wikiSearch: "Cave column speleothem",
    choices: ["석주", "종유석", "석순", "탑카르스트"]
  },
  {
    id: "doline",
    name: "돌리네",
    room: "karst",
    diagrams: ["돌리네 모식도 1.jpg", "돌리네 모식도 2.jpg"],
    description: "석회암이 빗물에 용식되어 지표가 움푹 꺼진 접시 모양의 와지(凹地).",
    formation: "지표의 석회암이 빗물·지하수에 화학적으로 용해되어 함몰된다. 여러 개가 연결되면 우발라가 된다.",
    funFact: "강원도 정선·삼척 일대에 우리나라 대표 돌리네가 분포한다.",
    place: "Cerknica, Slovenia",
    coords: [45.7833, 14.3667],
    wikiSearch: "Doline sinkhole karst",
    choices: ["돌리네", "칼데라", "탑카르스트", "버섯바위"]
  },
  {
    id: "tower-karst",
    name: "탑카르스트",
    room: "karst",
    diagrams: ["탑카르스트 모식도 1.jpg", "탑카르스트 모식도 2.jpg", "탑카르스트 모식도 3.jpg"],
    description: "열대 습윤 기후에서 석회암 대지가 오랜 시간 용식되어 탑처럼 솟아 있는 잔류 지형.",
    formation: "온난다습한 환경에서 용식이 활발히 진행되어 주변은 깎이고 단단한 부분만 탑처럼 남는다.",
    funFact: "중국 구이린(桂林)의 풍경이 세계적으로 유명하다.",
    place: "Guilin, China (桂林)",
    coords: [25.2736, 110.2907],
    wikiSearch: "Tower karst Guilin Yangshuo",
    choices: ["탑카르스트", "호른", "버섯바위", "시스택"]
  },

  // ── 건조 기후 지형 ───────────────────────────────────
  {
    id: "barchan",
    name: "바르한",
    room: "arid",
    diagrams: ["바르한 모식도1.jpg", "바르한 모식도 2.jpg", "바르한 모식도3.jpg"],
    description: "바람의 방향에 따라 양쪽 끝이 가늘게 뻗은 초승달 모양의 사구.",
    formation: "일정한 방향의 바람이 모래를 운반·퇴적시키며 형성된다. 바람을 받는 쪽은 완만, 반대편은 급경사다.",
    funFact: "초승달의 뿔이 바람 부는 방향의 '반대쪽'을 향한다.",
    place: "Sahara, Mauritania",
    coords: [19.0, -15.0],
    wikiSearch: "Barchan dune crescent",
    choices: ["바르한", "버섯바위", "돌리네", "호른"]
  },
  {
    id: "mushroom-rock",
    name: "버섯바위",
    room: "arid",
    diagrams: ["버섯바위 모식도1.jpg"],
    description: "바람에 실린 모래가 바위 아래쪽을 집중적으로 깎아 버섯 모양으로 남은 풍식 지형.",
    formation: "지표 가까이에서 바람의 모래 침식(풍식)이 가장 강해 아랫부분이 더 많이 깎인다.",
    funFact: "이집트의 백사막(White Desert)이 대표 분포지.",
    place: "White Desert, Egypt",
    coords: [27.1667, 28.1],
    wikiSearch: "Mushroom rock White Desert Egypt",
    choices: ["버섯바위", "바르한", "탑카르스트", "시스택"]
  },

  // ── 빙하 침식 지형 ───────────────────────────────────
  {
    id: "glacial-valley",
    name: "빙식곡",
    room: "glacier",
    diagrams: ["빙식곡 모식도1.jpg", "빙식곡 모식도2.jpg"],
    description: "빙하가 흘러내리며 골짜기를 깎아 만든 U자형 단면의 협곡.",
    formation: "거대한 빙하가 산골짜기를 따라 흐르면서 바닥과 양 옆을 동시에 침식해 U자 모양이 된다.",
    funFact: "강물이 만든 V자곡과 단면이 정반대 모양이다.",
    place: "Yosemite Valley, USA",
    coords: [37.7456, -119.5936],
    wikiSearch: "U-shaped glacial valley Yosemite",
    choices: ["빙식곡", "리아스 해안", "피오르 해안", "칼데라"]
  },
  {
    id: "horn",
    name: "호른",
    room: "glacier",
    diagrams: ["호른 모식도1.jpg", "호른 모식도 2.jpg"],
    description: "여러 방향의 빙하가 산봉우리를 둘러싸고 깎아내려, 뿔처럼 뾰족하게 남은 봉우리.",
    formation: "산 둘레의 권곡(Cirque) 빙하들이 사방에서 산을 침식하면 가운데가 피라미드처럼 남는다.",
    funFact: "알프스의 마터호른(Matterhorn)이 대표적이다.",
    place: "Matterhorn, Switzerland/Italy",
    coords: [45.9763, 7.6586],
    wikiSearch: "Matterhorn horn glacial peak",
    choices: ["호른", "주상절리", "탑카르스트", "시스택"]
  },

  // ── 해안 지형 ─────────────────────────────────────────
  {
    id: "rias",
    name: "리아스 해안",
    room: "coast",
    diagrams: ["리아스 해안 모식도 1.jpg", "리아스 해안 모식도 2.jpg", "리아스 해안 모식도 3.jpg"],
    description: "하천이 만든 V자곡이 해수면 상승으로 바닷물에 잠겨, 톱니처럼 들쭉날쭉해진 침수 해안.",
    formation: "후빙기 해수면 상승으로 하천 침식곡(V자곡)이 그대로 침수된다.",
    funFact: "스페인 갈리시아의 'Rías' 지명에서 유래했다. 한국 서남해안도 유사한 침수 해안.",
    place: "Galicia, Spain",
    coords: [42.6, -8.95],
    wikiSearch: "Rias Galicia coast Spain",
    choices: ["리아스 해안", "피오르 해안", "빙식곡", "해식애"]
  },
  {
    id: "fjord",
    name: "피오르 해안",
    room: "coast",
    diagrams: ["피오르 해안 모식도 1.jpg", "피오르 해안 모식도1.jpg", "피오르 해안 모식도2.jpg", "피오르 해안 모식도3.jpg"],
    description: "빙하가 깎은 U자형 빙식곡이 바닷물에 잠겨 형성된, 깊고 좁고 긴 만(灣).",
    formation: "빙하기 빙식곡 → 후빙기 해수면 상승으로 침수. 양 옆 절벽이 수직으로 솟아 있다.",
    funFact: "노르웨이 송네 피오르(Sognefjord)의 깊이는 1,300m가 넘는다.",
    place: "Sognefjord, Norway",
    coords: [61.2, 6.65],
    wikiSearch: "Sognefjord Norway fjord",
    choices: ["피오르 해안", "리아스 해안", "빙식곡", "해식동굴"]
  },
  {
    id: "sea-cliff",
    name: "해식애",
    room: "coast",
    diagrams: ["해식애 모식도1.jpg", "해식애 모식도 2.jpg", "해식애 모식도3.jpg"],
    description: "파도의 침식 작용으로 해안에 형성된 가파른 절벽.",
    formation: "파랑이 해안 기반암을 두드려 깎으며, 절벽이 후퇴(retreat)한다. 발치에는 파식대가 남는다.",
    funFact: "영국 도싯의 Durdle Door 일대 — 백악(Chalk) 절벽이 바다와 맞닿아 있다.",
    place: "Durdle Door, Dorset, England",
    coords: [50.6228, -2.2780],
    wikiSearch: "Durdle Door cliff",
    photoFile: "File:Cliff top above Durdle Door - geograph.org.uk - 755048.jpg",
    choices: ["해식애", "시스택", "시아치", "피오르 해안"]
  },
  {
    id: "sea-cave",
    name: "해식동굴",
    room: "coast",
    diagrams: ["해식동 모식도 1.jpg"],
    description: "해식애의 약한 부분이 파도에 집중적으로 침식되어 만들어진 동굴.",
    formation: "절벽의 절리·단층 등 약한 면을 파도가 집중 침식하여 동굴이 형성된다.",
    funFact: "동굴이 양쪽으로 뚫리면 시아치(해식 아치)가 된다.",
    place: "Fingal's Cave, Scotland",
    coords: [56.4319, -6.3411],
    wikiSearch: "Fingal's Cave sea cave",
    choices: ["해식동굴", "시아치", "시스택", "해식애"]
  },
  {
    id: "sea-stack",
    name: "시스택",
    room: "coast",
    diagrams: ["시스택 모식도 1.jpg", "시스택 모식도 2.jpg", "시스택 모식도 3.jpg"],
    description: "해안 절벽에서 떨어져 나와 바다 위에 외따로 솟아 있는 기둥 모양의 암석.",
    formation: "시아치의 천장이 무너지면, 바다에 단단한 기둥(시스택)이 남는다.",
    funFact: "호주의 '12사도(Twelve Apostles)'가 가장 유명한 시스택 군락.",
    place: "Twelve Apostles, Australia",
    coords: [-38.6655, 143.1030],
    wikiSearch: "Twelve Apostles sea stack Australia",
    choices: ["시스택", "시아치", "해식애", "주상절리"]
  },
  {
    id: "sea-arch",
    name: "시아치",
    room: "coast",
    diagrams: ["시아치 모식도 1.jpg", "시아치 모식도 2.jpg", "시아치 모식도 3.jpg"],
    description: "해식동굴이 양쪽으로 관통하여 다리 모양의 아치가 된 해안 지형.",
    formation: "해식동굴이 더 깊게 침식되어 반대편으로 뚫리면 아치(arch) 형태가 된다.",
    funFact: "영국 도싯의 Durdle Door — 약 1억 4천만 년 전 쥐라기 석회암이 만든 아치.",
    place: "Durdle Door, Dorset, England",
    coords: [50.6213, -2.2766],
    wikiSearch: "Durdle Door",
    photoFile: "File:Durdle Door Overview.jpg",
    choices: ["시아치", "시스택", "해식동굴", "해식애"]
  },
  {
    id: "wave-cut-platform",
    name: "파식대",
    room: "coast",
    diagrams: ["파식대 모식도1.jpg"],
    description: "해식애가 후퇴하면서 그 발치에 평탄하게 깎여 남은 암반 지형.",
    formation: "절벽이 파도에 깎여 후퇴할 때, 해수면 부근의 단단한 기반이 평탄면으로 남는다.",
    funFact: "영국 도싯의 Durdle Door 해안 — 절벽 아래로 펼쳐진 평탄면이 파식대.",
    place: "Durdle Door, Dorset, England",
    coords: [50.6203, -2.2750],
    wikiSearch: "Durdle Door coastline",
    photoFile: "File:Durdle Door , Coastline - geograph.org.uk - 1119698.jpg",
    choices: ["파식대", "해식애", "시스택", "리아스 해안"]
  },

  // ── 화산 지형 ─────────────────────────────────────────
  {
    id: "columnar-joint",
    name: "주상절리",
    room: "volcano",
    diagrams: ["주상절리 모식도 1.jpg", "주상절리 모식도 2.jpg", "주상절리 모식도 3.jpg"],
    description: "용암이 식을 때 부피가 수축하면서 만들어진 다각형(주로 5~6각형) 기둥 모양의 절리.",
    formation: "분출된 용암이 균등하게 냉각·수축하면, 표면에 일정한 간격의 균열이 생겨 다각형 기둥이 된다.",
    funFact: "북아일랜드 '자이언츠 코즈웨이(Giant's Causeway)'·제주 대포 주상절리대가 대표적.",
    place: "Giant's Causeway, N. Ireland",
    coords: [55.2408, -6.5117],
    wikiSearch: "Columnar jointing Giant's Causeway",
    choices: ["주상절리", "칼데라", "호른", "석주"]
  },
  {
    id: "caldera",
    name: "칼데라",
    room: "volcano",
    diagrams: ["칼데라 모식도 1.jpg", "칼데라 모식도 2.jpg"],
    description: "화산 폭발이나 마그마방 함몰로 화산 정상부가 무너져 내려 만들어진 거대한 원형 분지.",
    formation: "대규모 분화로 마그마방이 비고 윗부분이 함몰되면, 직경 수 km의 거대한 함몰지가 남는다.",
    funFact: "백두산 천지, 일본 아소산, 미국 크레이터 레이크 모두 칼데라호다.",
    place: "Crater Lake, USA",
    coords: [42.9446, -122.1090],
    wikiSearch: "Crater Lake caldera Oregon",
    choices: ["칼데라", "돌리네", "호른", "탑카르스트"]
  }
];

// 빠른 조회용
const LANDFORMS_BY_ID = Object.fromEntries(LANDFORMS.map(l => [l.id, l]));
const LANDFORMS_BY_ROOM = ROOMS.reduce((acc, r) => {
  acc[r.id] = LANDFORMS.filter(l => l.room === r.id);
  return acc;
}, {});

// 모식도 경로 헬퍼 (Korean filename safe via encodeURIComponent)
function diagramUrl(filename) {
  return "geo%20data/" + encodeURIComponent(filename);
}
