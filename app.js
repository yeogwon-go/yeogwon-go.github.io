/* 여권 챙겨라 링크 페이지 렌더러 — links.js의 window.YG_LINKS를 카드로 그립니다. */
(function () {
  var list = document.getElementById("links");
  if (!list || !window.YG_LINKS) return;

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var arrow =
    '<svg class="cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';

  var card = function (x) {
    var rl = x.rowLabels || {};
    var rows = [];
    if (x.hotel) rows.push("<div><dt>" + esc(rl.hotel || "숙소명") + "</dt><dd class=\"strong\">" + esc(x.hotel) + "</dd></div>");
    if (x.stay) rows.push("<div><dt>" + esc(rl.stay || "일정") + "</dt><dd>" + esc(x.stay) + "</dd></div>");
    if (x.conditions) rows.push("<div><dt>" + esc(rl.conditions || "조건") + "</dt><dd>" + esc(x.conditions) + "</dd></div>");
    if (x.alt) rows.push("<div><dt>" + esc(rl.alt || "참고") + "</dt><dd>" + esc(x.alt) + "</dd></div>");

    var hasUrl = !!(x.url && String(x.url).trim());
    // cta 문구 끝에 이미 화살표(→)가 있으면 SVG 화살표를 중복으로 붙이지 않습니다.
    var ctaArrow = /→\s*$/.test(String(x.cta || "")) ? "" : arrow;
    var cta = hasUrl
      ? '<a class="cta" href="' + esc(x.url) + '" target="_blank" rel="noopener sponsored nofollow" aria-label="' + esc(x.ep + " " + x.title + " — " + x.cta + " (새 창)") + '">' +
          "<span>" + esc(x.cta) + "</span>" + ctaArrow +
        "</a>"
      : '<span class="cta cta-soon" role="status">' +
          "<span>" + esc(x.cta) + "</span>" +
        "</span>";

    return (
      '<article class="card' + (hasUrl ? "" : " card-soon") + '">' +
        '<div class="card-top">' +
          '<span class="ep">' + esc(x.ep) + "</span>" +
          (x.isNew ? '<span class="new">NEW</span>' : "") +
          '<span class="checked">' + esc(x.checked) + "</span>" +
        "</div>" +
        '<h2 class="title">' + esc(x.title) + "</h2>" +
        '<p class="price"><span class="price-num">' + esc(x.price) + '</span><span class="price-unit">' + esc(x.priceUnit || "원~") + "</span></p>" +
        '<p class="price-note">' + esc(x.priceNote) + "</p>" +
        '<dl class="meta">' + rows.join("") + "</dl>" +
        cta +
        '<p class="partner">' + esc(x.partner + (hasUrl ? " 제휴 링크 · 새 창에서 열림" : " · 링크 준비 중")) + "</p>" +
        (x.notice ? '<p class="notice-line">' + esc(x.notice) + "</p>" : "") +
      "</article>"
    );
  };

  list.innerHTML = window.YG_LINKS.map(card).join("");
})();
