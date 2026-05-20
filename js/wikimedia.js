// =========================================================
//  Wikimedia Commons API — CC 라이선스 사진 자동 로딩
// =========================================================
// CORS-friendly endpoint (origin=*)
// 1) 검색어로 이미지 페이지 조회
// 2) imageinfo로 실제 URL과 라이선스 메타데이터 획득
// 3) 적당한 thumb 사이즈로 반환

const _photoCache = new Map();

// landform 객체 또는 문자열을 받음.
// landform.photoFile 이 있으면 해당 Wikimedia 파일을 직접 조회.
// 그렇지 않으면 landform.wikiSearch (혹은 입력 문자열)로 검색.
async function fetchWikimediaPhoto(landformOrTerm) {
  if (landformOrTerm && typeof landformOrTerm === "object" && landformOrTerm.photoFile) {
    return fetchWikimediaFile(landformOrTerm.photoFile);
  }
  const term = typeof landformOrTerm === "object"
    ? (landformOrTerm.wikiSearch || landformOrTerm.name)
    : landformOrTerm;
  return fetchWikimediaSearch(term);
}

async function fetchWikimediaFile(fileName) {
  const key = "file:" + fileName;
  if (_photoCache.has(key)) return _photoCache.get(key);

  const title = fileName.startsWith("File:") ? fileName : "File:" + fileName;
  const url =
    "https://commons.wikimedia.org/w/api.php" +
    "?action=query&format=json&origin=*" +
    "&prop=imageinfo&iiprop=url|extmetadata|mime|size" +
    "&iiurlwidth=900&titles=" + encodeURIComponent(title);

  try {
    const res = await fetch(url);
    const data = await res.json();
    const pages = data?.query?.pages;
    if (!pages) throw new Error("no page");
    const first = Object.values(pages)[0];
    if (!first?.imageinfo?.[0]) throw new Error("no imageinfo");
    const result = buildPhotoResult(first.imageinfo[0], title);
    _photoCache.set(key, result);
    return result;
  } catch (err) {
    console.warn("Wikimedia file fetch failed:", fileName, err);
    return null;
  }
}

async function fetchWikimediaSearch(searchTerm) {
  if (_photoCache.has(searchTerm)) return _photoCache.get(searchTerm);

  const url =
    "https://commons.wikimedia.org/w/api.php" +
    "?action=query&format=json&origin=*" +
    "&generator=search&gsrnamespace=6&gsrlimit=6" +
    "&gsrsearch=" + encodeURIComponent("filetype:bitmap " + searchTerm) +
    "&prop=imageinfo&iiprop=url|extmetadata|mime|size" +
    "&iiurlwidth=900";

  try {
    const res = await fetch(url);
    const data = await res.json();
    const pages = data?.query?.pages;
    if (!pages) throw new Error("no results");

    const candidates = Object.values(pages)
      .filter(p => p.imageinfo && p.imageinfo[0])
      .map(p => p.imageinfo[0])
      .filter(i => /jpe?g|png/i.test(i.mime || ""));
    if (candidates.length === 0) throw new Error("no usable image");

    const result = buildPhotoResult(candidates[0], searchTerm);
    _photoCache.set(searchTerm, result);
    return result;
  } catch (err) {
    console.warn("Wikimedia photo search failed:", searchTerm, err);
    return null;
  }
}

function buildPhotoResult(info, fallbackTitle) {
  const meta = info.extmetadata || {};
  return {
    url: info.thumburl || info.url,
    fullUrl: info.url,
    descriptionUrl: info.descriptionshorturl || info.descriptionurl,
    artist: stripHtml(meta.Artist?.value) || "unknown",
    license: meta.LicenseShortName?.value || "CC",
    title: stripHtml(meta.ObjectName?.value) || fallbackTitle
  };
}

function stripHtml(s) {
  if (!s) return "";
  const d = document.createElement("div");
  d.innerHTML = s;
  return (d.textContent || d.innerText || "").trim();
}
