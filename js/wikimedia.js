// =========================================================
//  Wikimedia Commons API — CC 라이선스 사진 자동 로딩
// =========================================================
// CORS-friendly endpoint (origin=*)
// 1) 검색어로 이미지 페이지 조회
// 2) imageinfo로 실제 URL과 라이선스 메타데이터 획득
// 3) 적당한 thumb 사이즈로 반환

const _photoCache = new Map();

async function fetchWikimediaPhoto(searchTerm) {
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

    // 페이지 중 첫 번째 jpg/png 골라서 사용
    const candidates = Object.values(pages)
      .filter(p => p.imageinfo && p.imageinfo[0])
      .map(p => p.imageinfo[0])
      .filter(i => /jpe?g|png/i.test(i.mime || ""));

    if (candidates.length === 0) throw new Error("no usable image");

    const info = candidates[0];
    const meta = info.extmetadata || {};
    const result = {
      url: info.thumburl || info.url,
      fullUrl: info.url,
      descriptionUrl: info.descriptionshorturl || info.descriptionurl,
      artist: stripHtml(meta.Artist?.value) || "unknown",
      license: meta.LicenseShortName?.value || "CC",
      title: stripHtml(meta.ObjectName?.value) || searchTerm
    };
    _photoCache.set(searchTerm, result);
    return result;
  } catch (err) {
    console.warn("Wikimedia photo fetch failed:", searchTerm, err);
    return null;
  }
}

function stripHtml(s) {
  if (!s) return "";
  const d = document.createElement("div");
  d.innerHTML = s;
  return (d.textContent || d.innerText || "").trim();
}
