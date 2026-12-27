// =====================================================================
//  extras.js  –  Tính năng thêm (chạy cùng index.html, không cần sửa nhiều file)
//  Gồm: chế độ sáng/tối · tên tiếng Việt · thể loại 2 dòng · đếm phim ở chân trang ·
//       15 ảnh mẫu · lịch sử xem · danh sách phim riêng · tải về · bình luận
//       (sửa, trả lời, báo cáo, chống spam, bảng kiểm duyệt cho admin)
// =====================================================================
const RF_FIREBASE_VERSION = "10.12.2";                      // phải trùng phiên bản trong cloud.js
const RF = window.RF;                     // cầu nối do index.html tạo ra
if (!RF) console.warn("extras.js: thiếu dòng window.RF trong index.html, hãy dán lại theo hướng dẫn.");
const $x = s => document.querySelector(s);

// ---------- CSS ----------
document.head.insertAdjacentHTML("beforeend", `<style id="rf-x">
#r-grid>.empty,#r-grid>.note{grid-column:1/-1}
.vi{display:block;font:italic 12px/1.3 var(--body);color:#ffd6e0}
.card{align-self:start}
.ctitle{padding:8px 2px 0}
.ctitle b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font:600 15px/1.35 var(--body);color:var(--text)}
.ctitle .vi{display:block;font:italic 13px/1.3 var(--body);color:var(--muted);margin-top:1px}
.vi-h{font:600 clamp(16px,2.4vw,22px)/1.3 var(--body);color:#ffd6e0;margin:-4px 0 10px}
.vi-m{display:block;font:italic 500 14px/1.3 var(--body);color:var(--pink);margin-top:2px}
.rail.two{display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,auto);grid-auto-columns:clamp(190px,21vw,300px);gap:12px 10px}
.rail.two .card{flex:none}
.cnt{font:500 13px var(--body);color:var(--muted);margin-left:6px}
#rf-counts{margin-top:8px}
.actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.actions .save{margin-top:0}
a.btn.soft{text-decoration:none}
#listPop{margin-top:10px;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:10px 12px;font-size:14px}
#listPop label{display:flex;gap:8px;align-items:center;padding:6px 0}
#listPop input[type=text]{width:100%;height:40px;margin-top:6px;padding:0 12px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--text);font:inherit;font-size:16px}
.lwrap{display:grid;gap:4px}.lwrap .linkbtn{justify-self:start}
.kindtag{font-size:12px;color:var(--pink)}
.cmt.reply{margin-left:44px}
.cacts{display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:2px}
.cmt textarea.small{min-height:48px}
.cmt-hidden{color:var(--muted);font-style:italic}
.flag{color:var(--pink-deep);font-size:12px}
#modDlg{width:min(680px,100% - 24px);background:var(--surface);color:var(--text);padding:20px;border-radius:18px;max-height:calc(100dvh - 24px);overflow:auto}
#modDlg h3{font:800 22px/1.2 var(--display);margin-bottom:10px}
.rep{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:10px 0;font-size:14px}
.rep p{margin:4px 0 8px;white-space:pre-wrap;overflow-wrap:anywhere}
.rep .chip2{margin:2px 4px 2px 0;min-height:34px;height:34px}
#modBody {
  max-height: 65dvh;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-right: 4px;
}

#modSummary {
  margin-bottom: 10px;
}

.rep .mod-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.rep .mod-actions button {
  min-height: 36px;
}
#modBtn{position:relative}
dialog{margin:auto}                                   /* sửa lỗi: hộp thoại bị lệch trái trên màn hình rộng */
/* ===== Chế độ sáng: đổi nền và chữ theo trang, giữ màu hồng, ảnh và video không bị đổi màu ===== */
:root[data-theme=light]{--bg:#fff7f9;--surface:#ffffff;--line:#efd9e1;--text:#2b1a24;--muted:#7a6571;color-scheme:light}
[data-theme=light] .rows{margin-top:0;padding-top:14px}
[data-theme=light] header,[data-theme=light] header.solid{background:var(--bg);box-shadow:0 1px 0 var(--line)}
[data-theme=light] .logo,[data-theme=light] .logo svg{color:#e0457b;fill:#e0457b}
[data-theme=light] .logo circle{fill:#ff7aa2}
[data-theme=light] .billboard .bb-body,[data-theme=light] .billboard h1,[data-theme=light] .billboard p{color:#fff4f7}
[data-theme=light] .billboard .meta{color:#e4d3dc}
[data-theme=light] .cap b{color:#fff4f7}[data-theme=light] .cap span{color:#e4d3dc}
[data-theme=light] .btn.soft{background:rgba(43,26,36,.08);color:var(--text)}
[data-theme=light] .bb-body .btn.soft{background:rgba(255,244,247,.2);color:#fff4f7}
[data-theme=light] .close{color:#fff4f7}
[data-theme=light] .chips button{background:var(--surface);color:var(--text)}
[data-theme=light] .capsule-in{background:rgba(255,255,255,.9);border-color:var(--line);box-shadow:0 12px 30px rgba(120,60,90,.18)}
[data-theme=light] #bellP,[data-theme=light] .dd-menu{background:var(--surface);color:var(--text);box-shadow:0 12px 30px rgba(120,60,90,.18)}
[data-theme=light] #bellP button,[data-theme=light] .dd-menu button{color:var(--text)}
[data-theme=light] .search.open{background:var(--surface)}
[data-theme=light] .stars button{color:#dbc7d1}[data-theme=light] .stars button.on{color:#ff7aa2}
[data-theme=light] .linkbtn,[data-theme=light] .new,[data-theme=light] #rate a,[data-theme=light] .nolink a,[data-theme=light] .kindtag,[data-theme=light] .vi-m{color:#d63a73}
[data-theme=light] #amsg,[data-theme=light] #cMsg,[data-theme=light] .flag{color:#d63a73}
[data-theme=light] .info p,[data-theme=light] .cmt p{color:var(--text)}
[data-theme=light] dialog::backdrop{background:rgba(60,30,45,.55)}
[data-theme=light] .rep{background:var(--bg)}
</style>`);

// ---------- 1. Chế độ sáng / tối ----------
const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
function theme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("rf_theme", t); } catch { }
  const m = $x('meta[name="theme-color"]'); if (m) m.content = t === "light" ? "#fff7f9" : "#0f111a";
  const b = $x("#themeBtn"); if (b) { b.innerHTML = t === "light" ? MOON : SUN; b.setAttribute("aria-label", t === "light" ? "Chuyển sang chế độ tối" : "Chuyển sang chế độ sáng"); }
}
$x(".right").insertAdjacentHTML("afterbegin", '<button class="ibtn" id="themeBtn" type="button"></button>');
$x("#themeBtn").addEventListener("click", () => theme(document.documentElement.dataset.theme === "light" ? "dark" : "light"));
theme((() => { try { return localStorage.getItem("rf_theme") === "light" ? "light" : "dark"; } catch { return "dark"; } })());

// ---------- 2. Tên tiếng Việt ----------
const vi = m => m.viTitle || (typeof VI_TITLES !== "undefined" && VI_TITLES[m.title]) || "";
const _ch = cardHTML;
cardHTML = function (i, k) {
  // tên phim (Anh + Việt) nằm DƯỚI ảnh, bỏ dòng năm, số phút, thể loại (chi tiết chỉ hiện khi mở phim)
  const h = _ch(i, k), v = vi(MOVIES[i]);
  return h.replace(/<div class="cap">\s*<b>([^<]*)<\/b>\s*<span>[^<]*<\/span>\s*<\/div>\s*<\/div>\s*<\/button>/,
    (s, t) => '</div><div class="ctitle"><b>' + t + "</b>" + (v ? '<em class="vi">' + esc(v) + "</em>" : "") + "</div></button>");
};
const _rb = renderBillboard;
renderBillboard = function () { _rb(); const h = $x("#billboard h1"); if (!h) return; const i = MOVIES.findIndex(m => m.title === h.textContent); const v = i >= 0 ? vi(MOVIES[i]) : ""; if (v) h.insertAdjacentHTML("afterend", '<div class="vi-h">' + esc(v) + "</div>"); };
renderResults = function (term) {   // tìm kiếm cả tên tiếng Việt
  const t = fold(term.trim()); if (!t) return showHome();
  const hits = MOVIES.map((m, i) => i).filter(i => fold([MOVIES[i].title, vi(MOVIES[i]), MOVIES[i].desc, MOVIES[i].genre].join(" ")).includes(t));
  showList("Kết quả cho “" + term.trim() + "”", hits, "Không tìm thấy phim nào. Thử từ khóa khác hoặc xóa ô tìm kiếm để xem tất cả.");
};

// ---------- 3. Thể loại ở trang chủ: 2 dòng, tính cả phim, trailer, teaser ----------
function twoRow() {
  document.querySelectorAll("#rows .row:not([id])").forEach(sec => {
    const h = sec.querySelector("h2"), rail = sec.querySelector(".rail"); if (!h || !rail) return;
    const g = h.textContent.trim(), items = [];
    MOVIES.forEach((m, i) => { if (!genresOf(m).includes(g)) return; if (m.yt) items.push([i, "full"]); if (m.trailer) items.push([i, "trailer"]); if (m.teaser) items.push([i, "teaser"]); });
    if (!items.length) return;
    rail.innerHTML = items.map(([i, k]) => cardHTML(i, k)).join(""); rail.classList.add("two");
    h.insertAdjacentHTML("beforeend", '<span class="cnt">' + items.length + "</span>");
  });
}
const _rr = renderRows; renderRows = function () { _rr(); twoRow(); };

// ---------- 4. Số phim, trailer, teaser ở chân trang ----------
function counts() {
  const f = MOVIES.filter(m => m.yt).length, t = MOVIES.filter(m => m.trailer).length, s = MOVIES.filter(m => m.teaser).length;
  let p = $x("#rf-counts"); if (!p) { p = document.createElement("p"); p.id = "rf-counts"; $x("footer").prepend(p); }
  p.innerHTML = "Đang có trên Rapflix: <b>" + f + "</b> phim (full) · <b>" + t + "</b> trailer · <b>" + s + "</b> teaser";
}

// ---------- 5. Thêm 10 ảnh mẫu (tổng 15) ----------
if (RF && RF.SAMPLES.length < 15) RF.SAMPLES.push(["🐰", "#ffe0ec"], ["🦊", "#ffd9b8"], ["🐼", "#e6e6ee"], ["🐧", "#d4ecff"], ["🍓", "#ffd1d1"], ["🍑", "#ffdcc9"], ["🌷", "#f7d6f0"], ["🍀", "#d5f2d6"], ["🌈", "#fff3c4"], ["🎧", "#dcd6ff"]);

// ---------- 6. Lịch sử xem (phim, trailer, teaser) ----------
const KN = { full: "Phim", trailer: "Trailer", teaser: "Teaser" };

function logPlay() {
  if (!RF || !$x("#modal")?.open) return;

  const tab = $x('#tabs .tab[aria-selected="true"]');
  const kind = tab?.dataset.tab || "full";
  const key = movieKey(MOVIES[cur]);

  if (!key) return;

  const d = RF.data();
  const now = Date.now();

  d.hist = Array.isArray(d.hist) ? d.hist : [];
  d.seen = Array.isArray(d.seen) ? d.seen : [];

  // Ghi nhận phim đã xem, không thêm trùng.
  if (!d.seen.includes(key)) {
    d.seen.unshift(key);
    d.seen = d.seen.slice(0, 200);
  }

  // Ghi lịch sử theo từng loại nội dung.
  const last = d.hist[0];

  if (
    !last ||
    last.k !== key ||
    last.t !== kind ||
    now - Number(last.at || 0) >= 30 * 60 * 1000
  ) {
    d.hist.unshift({
      k: key,
      t: kind,
      at: now
    });

    d.hist = d.hist.slice(0, 200);
  }

  RF.save(d);
}

function showHist() {
  if (!RF) return;

  resetSearch();

  const d = RF.data();
  const hist = Array.isArray(d.hist) ? d.hist : [];

  const keys = [
    ...new Set(
      hist.slice()
        .sort((a, b) => Number(b.at || 0) - Number(a.at || 0))
        .map(x => x.k)
        .filter(k => idxOf(k) >= 0)
    )
  ];

  const indexes = keys.map(k => idxOf(k));

  showList("Lịch sử xem", indexes, "Bạn chưa xem phim nào.");
  libTabs("hist");
  scrollTo(0, 0);
}

// ---------- GHI NHẬN THỜI GIAN XEM ----------
let rfPlayStarted = 0;
let rfPlayKey = "";
let rfPlayKind = "full";
let rfPlayTimer = null;

function rfFlushWatchTime() {
  if (!rfPlayStarted) return;

  const elapsed = Math.max(0, (Date.now() - rfPlayStarted) / 1000);
  rfPlayStarted = 0;

  if (rfPlayTimer) {
    clearInterval(rfPlayTimer);
    rfPlayTimer = null;
  }

  if (elapsed < 1 || !RF) return;

  const d = RF.data();
  d.time = d.time || {
    full: 0,
    trailer: 0,
    teaser: 0
  };

  d.time[rfPlayKind] =
    (Number(d.time[rfPlayKind]) || 0) + elapsed;

  RF.save(d);
}

function rfStartWatchTime() {
  if (!RF || !$x("#modal")?.open) return;

  const key = movieKey(MOVIES[cur]);
  if (!key) return;

  const tab = $x('#tabs .tab[aria-selected="true"]');
  const kind = tab?.dataset.tab || "full";

  // Nếu đang xem nội dung khác thì lưu phiên trước.
  if (rfPlayStarted && (key !== rfPlayKey || kind !== rfPlayKind)) {
    rfFlushWatchTime();
  }

  // Không khởi động lại nếu YouTube gửi tín hiệu phát lặp.
  if (rfPlayStarted) return;

  rfPlayKey = key;
  rfPlayKind = kind;
  rfPlayStarted = Date.now();

  logPlay();

  // Lưu định kỳ để hạn chế mất dữ liệu.
  rfPlayTimer = setInterval(() => {
    if (!rfPlayStarted || !RF) return;

    const elapsed = Math.max(
      0,
      (Date.now() - rfPlayStarted) / 1000
    );

    rfPlayStarted = Date.now();

    const d = RF.data();
    d.time = d.time || {
      full: 0,
      trailer: 0,
      teaser: 0
    };

    d.time[rfPlayKind] =
      (Number(d.time[rfPlayKind]) || 0) + elapsed;

    RF.save(d);
  }, 10000);
}

// Nhận trạng thái phát từ YouTube.
addEventListener("message", e => {
  if (!/(^|\.)youtube(-nocookie)?\.com$/.test(
    String(e.origin).replace(/^https?:\/\//, "")
  )) return;

  let d = e.data;

  try {
    if (typeof d === "string") d = JSON.parse(d);
  } catch {
    return;
  }

  if (!d || d.event !== "onStateChange") return;

  if (d.info === 1) {
    // Đang phát
    rfStartWatchTime();
  } else if ([0, 2, 3, 5].includes(d.info)) {
    // Kết thúc, tạm dừng, buffering hoặc chờ phát
    rfFlushWatchTime();
  }
});

// Lưu khi đóng phim hoặc rời trang.
$x("#modal")?.addEventListener("close", rfFlushWatchTime);
addEventListener("pagehide", rfFlushWatchTime);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) rfFlushWatchTime();
});

// ---------- 6B. TIẾN ĐỘ XEM VÀ TIẾP TỤC XEM ----------

const PROGRESS_KEY = "rf_progress_v1";

let rfPlayer = null;
let rfPlaying = false;
let rfProgressTimer = null;

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
  } catch {
    return {};
  }
}

function setProgress(data) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Không thể lưu tiến độ xem:", e);
  }
}

function progressId() {
  if (!RF || RF.currentKind !== "full") return null;

  return [
    RF.currentMovieKey,
    "full",
    RF.currentEpisode
  ].join("|");
}

function clearProgress(id = progressId()) {
  if (!id) return;

  const p = getProgress();
  delete p[id];
  setProgress(p);
}

function formatProgressTime(seconds) {
  seconds = Math.max(0, Math.floor(seconds || 0));

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return h
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${m}:${String(s).padStart(2, "0")}`;
}

function saveProgressNow() {
  if (!rfPlayer || !RF || RF.currentKind !== "full") return;

  try {
    const current = rfPlayer.getCurrentTime();
    const duration = rfPlayer.getDuration();
    const videoId = rfPlayer.getVideoData()?.video_id;
    const id = progressId();

    if (!id || !videoId || !duration || current < 5) return;

    if (current >= duration - 15) {
      clearProgress(id);
      return;
    }

    const p = getProgress();

    p[id] = {
      videoId,
      current,
      duration,
      updated: Date.now()
    };

    setProgress(p);
  } catch (e) { }
}

function renderResume() {
  const box = $x("#rf-resume");

  if (!box || !rfPlayer || RF.currentKind !== "full") {
    if (box) box.hidden = true;
    return;
  }

  const id = progressId();
  const p = getProgress()[id];
  const videoId = rfPlayer.getVideoData()?.video_id;

  if (!p || !p.current || p.current < 5) {
    box.hidden = true;
    return;
  }

  if (p.videoId && videoId && p.videoId !== videoId) {
    clearProgress(id);
    box.hidden = true;
    return;
  }

  const current = formatProgressTime(p.current);
  const duration = formatProgressTime(p.duration);
  const percent = Math.min(100, Math.round(p.current / p.duration * 100));

  box.innerHTML = `
    <div class="rf-resume-info">
      <b>▶ Bạn đang xem dở</b>
      <span>Đã xem ${current} / ${duration}</span>
    </div>

    <div class="rf-progress-track">
      <div class="rf-progress-fill" style="width:${percent}%"></div>
    </div>

    <div class="rf-resume-actions">
      <button type="button" class="btn main" data-rf-resume="yes">
        ▶ Tiếp tục xem
      </button>

      <button type="button" class="btn soft" data-rf-resume="no">
        Xem từ đầu
      </button>
    </div>
  `;

  box.hidden = false;
}

function initProgressPlayer() {
  const iframe = $x("#player iframe");

  if (!iframe || !window.YT || !window.YT.Player) return;
  if (iframe.dataset.rfBound === "1") return;

  iframe.dataset.rfBound = "1";

  try {
    new YT.Player(iframe, {
      events: {
        onReady: event => {
          rfPlayer = event.target;
          renderResume();
        },

        onStateChange: event => {
          rfPlayer = event.target;

          if (event.data === YT.PlayerState.PLAYING) {
            rfPlaying = true;
            logPlay();
            renderResume();
          }

          if (event.data === YT.PlayerState.PAUSED) {
            rfPlaying = false;
            saveProgressNow();
          }

          if (event.data === YT.PlayerState.ENDED) {
            rfPlaying = false;
            clearProgress();
            renderResume();
          }
        }
      }
    });
  } catch (e) {
    console.warn("Không khởi tạo được YouTube Player:", e);
  }
}

function beforePlayerChange() {
  saveProgressNow();
  rfPlayer = null;
  rfPlaying = false;
}

document.addEventListener("click", e => {
  const btn = e.target.closest("[data-rf-resume]");
  if (!btn || !rfPlayer) return;

  const id = progressId();
  const p = getProgress()[id];

  if (btn.dataset.rfResume === "yes" && p) {
    rfPlayer.seekTo(p.current, true);
    rfPlayer.playVideo();
  } else {
    clearProgress(id);
    rfPlayer.seekTo(0, true);
    rfPlayer.playVideo();
  }

  const box = $x("#rf-resume");
  if (box) box.hidden = true;
});

addEventListener("pagehide", saveProgressNow);
addEventListener("beforeunload", saveProgressNow);

document.addEventListener("click", e => {
  if (e.target.closest("[data-tab], [data-ep]")) {
    saveProgressNow();
  }
}, true);

const playerArea = $x("#player");

if (playerArea) {
  const observer = new MutationObserver(() => {
    initProgressPlayer();
  });

  observer.observe(playerArea, {
    childList: true,
    subtree: true
  });
}

function onRFYouTubeReady() {
  initProgressPlayer();
}

const previousYTReady = window.onYouTubeIframeAPIReady;

window.onYouTubeIframeAPIReady = function () {
  if (typeof previousYTReady === "function") {
    previousYTReady();
  }

  onRFYouTubeReady();
};

if (window.YT && window.YT.Player) {
  initProgressPlayer();
}

if (!rfProgressTimer) {
  rfProgressTimer = setInterval(() => {
    if (rfPlaying) saveProgressNow();
  }, 5000);
}

if (!$x("#rf-resume")) {
  $x("#m-desc").insertAdjacentHTML("afterend", `
    <div id="rf-resume" hidden></div>
  `);
}

if (!$x("#rf-progress-style")) {
  document.head.insertAdjacentHTML("beforeend", `
    <style id="rf-progress-style">
      #rf-resume {
        margin-top: 16px;
        padding: 14px;
        border: 1px solid var(--line);
        border-radius: 14px;
        background: var(--bg);
      }

      #rf-resume[hidden] {
        display: none;
      }

      .rf-resume-info {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 6px;
        font-size: 14px;
        margin-bottom: 10px;
      }

      .rf-resume-info span {
        color: var(--muted);
      }

      .rf-progress-track {
        height: 6px;
        background: var(--line);
        border-radius: 10px;
        overflow: hidden;
        margin-bottom: 12px;
      }

      .rf-progress-fill {
        height: 100%;
        background: var(--pink, #ff7aa2);
        border-radius: 10px;
      }

      .rf-resume-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .rf-resume-actions .btn {
        height: 38px;
        padding: 0 16px;
        font-size: 13px;
      }
    </style>
  `);
}
const idxOf = key => MOVIES.findIndex(m => movieKey(m) === key);
const dAgo = t => { const d = Math.floor((Date.now() - t) / 864e5); return d <= 0 ? "Hôm nay" : d === 1 ? "Hôm qua" : new Date(t).toLocaleDateString("vi-VN"); };

function libTabs(active) {
  const chips = [
    ["fav", "♥ Yêu thích"],
    ["seen", "Đã xem"],
    ["hist", "Lịch sử"],
    ["lists", "Danh sách"]
  ];

  if (RF && RF.cloud && RF.isAdmin()) {
    chips.push(["mod", "🛡 Kiểm duyệt"]);
  }

  $x("#r-tools").innerHTML = chips.map(([k, l]) =>
    '<button class="chip2 ' + (k === active ? "on" : "") +
    '" data-lib="' + k + '">' + l + "</button>"
  ).join("");
}

const _sl = showLib;

showLib = function (tab = "fav") {
  if (tab === "hist") return showHist();
  if (tab === "lists") return showLists();

  if (tab === "mod") {
    if (!RF || !RF.cloud || !RF.isAdmin()) return;

    resetSearch();
    showList("Kiểm duyệt", [], "");
    libTabs("mod");

    const dlg = $x("#modDlg");

    if (dlg && !dlg.open) dlg.showModal();
    if (dlg) drawMod();

    scrollTo(0, 0);
    return;
  }

  _sl(tab);
  libTabs(tab);
};


// ---------- Trang "Danh sách" trong Thư Viện ----------
let activeList = null;
function showLists() {
  resetSearch();
  const L = RF.data().lists || [];
  const l = L.find(x => x.id === activeList) || L[0];
  activeList = l ? l.id : null;
  showList("Danh sách của tôi", [], "");
  libTabs("lists");

  const bar = L.map(x => '<button type="button" class="chip2' + (x === l ? " on" : "") + '" data-lopen="' + x.id + '">' + esc(x.name) + " (" + x.items.length + ")</button>").join("")
    + '<button type="button" class="chip2" id="newList">＋ Tạo danh sách</button>'
    + (l ? '<button type="button" class="chip2" id="renList">Đổi tên</button><button type="button" class="chip2" id="delList">Xóa danh sách</button>' : "");

  const cards = l ? l.items.filter(k => idxOf(k) >= 0).map(k =>
    '<div class="lwrap">' + cardHTML(idxOf(k), "full") + '<button type="button" class="linkbtn" data-lrm="' + esc(k) + '">Bỏ khỏi danh sách</button></div>'
  ).join("") : "";

  $x("#r-grid").innerHTML = '<div style="grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px">' + bar + "</div>"
    + (cards || '<p class="empty" style="grid-column:1/-1">' + (l ? "Danh sách này chưa có phim. Mở một phim rồi bấm ＋ Danh sách." : "Bạn chưa có danh sách nào.") + "</p>");
  scrollTo(0, 0);
}

// ---------- 7. Danh sách phim riêng + nút Tải về trong cửa sổ phát ----------
const act = document.createElement("div"); act.className = "actions";
$x("#save").before(act); act.append($x("#save"));
act.insertAdjacentHTML("beforeend", '<button class="btn soft save" id="listBtn" type="button">＋ Danh sách</button><a class="btn soft save" id="dlBtn" target="_blank" rel="noopener" hidden>⬇ Tải về xem offline</a>');
$x(".info").insertAdjacentHTML("beforeend", '<div id="listPop" hidden></div>');
const uidn = () => "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
function drawPop() {
  const d = RF.data(), L = d.lists || [], k = movieKey(MOVIES[cur]);
  $x("#listPop").innerHTML = (L.length ? L.map(l => '<label><input type="checkbox" data-ltog="' + l.id + '"' + (l.items.includes(k) ? " checked" : "") + "> " + esc(l.name) + "</label>").join("") : '<p class="note">Bạn chưa có danh sách nào.</p>')
    + '<input type="text" id="newListName" maxlength="30" placeholder="Tên danh sách mới, bấm Enter để tạo" aria-label="Tên danh sách mới">';
}
function openMovieExtras() {
  const m = MOVIES[cur], v = vi(m);
  $x("#m-title").innerHTML = esc(m.title) + (v ? '<span class="vi-m">' + esc(v) + "</span>" : "");
  const dl = $x("#dlBtn"); if (m.download && /^https:\/\//.test(m.download)) { dl.href = m.download; dl.hidden = false; } else dl.hidden = true;
  $x("#listPop").hidden = true;
}
const _om2 = openMovie; openMovie = function (i, k) { _om2(i, k); openMovieExtras(); };

// ---------- 8. Bình luận (sửa, trả lời, báo cáo, chống spam, kiểm duyệt) ----------
$x("#cmts").style.display = "none"; $x("#cmts").insertAdjacentHTML("afterend", '<div id="cmts2"></div>');
let FB = null, FBfail = false, tok2 = 0, lastPost = 0, openForm = null;
async function ensureFB() {
  if (FB || FBfail) return FB;
  try {
    const [{ getApp }, S] = await Promise.all([import("https://www.gstatic.com/firebasejs/" + RF_FIREBASE_VERSION + "/firebase-app.js"), import("https://www.gstatic.com/firebasejs/" + RF_FIREBASE_VERSION + "/firebase-firestore.js")]);
    FB = { S, db: S.getFirestore(getApp()) };
  } catch (e) { FBfail = true; console.warn("Không nạp được Firebase cho bình luận:", e); }
  return FB;
}
const enc = k => encodeURIComponent(k);
const colRef = key => FB.S.collection(FB.db, "movies", enc(key), "comments");
const ms = t => t && t.toMillis ? t.toMillis() : (typeof t === "number" ? t : 0);
const LINK = /(https?:\/\/|www\.|\.(com|net|org|vn|xyz|ru|cn|info|top|site|online|club)\b)/i;
const ago = t => { const s = Math.max(1, Math.round((Date.now() - t) / 1000)); if (s < 60) return "vừa xong"; const m = Math.round(s / 60); if (m < 60) return m + " phút trước"; const h = Math.round(m / 60); if (h < 24) return h + " giờ trước"; const d = Math.round(h / 24); return d < 30 ? d + " ngày trước" : new Date(t).toLocaleDateString("vi-VN"); };

async function loadC(key) {
  const { S } = FB, snap = await S.getDocs(S.query(colRef(key), S.orderBy("at", "desc"), S.limit(80)));
  return snap.docs.map(d => { const v = d.data(); return { id: d.id, uid: v.uid, name: v.name, avatar: v.avatar, thumb: v.thumb || "", text: v.text, parent: v.parent || "", reports: v.reports || 0, at: ms(v.at) || Date.now(), edited: ms(v.edited) }; });
}
function myThumb() {
  const a = RF.cu && RF.cu.avatar; if (!a || !a.startsWith("data:image/")) return Promise.resolve("");
  return new Promise(res => { const i = new Image(); i.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 40; c.getContext("2d").drawImage(i, 0, 0, 40, 40); const t = c.toDataURL("image/jpeg", .7); res(t.length <= 6000 ? t : ""); }; i.onerror = () => res(""); i.src = a; });
}
async function postC(key, text, parent) {
  const { S, db } = FB;
  const u = RF.cu;

  if (!u || !u.uid) {
    throw new Error("Bạn cần đăng nhập.");
  }

  if (u.banned) {
    throw new Error("Tài khoản của bạn đã bị khóa bình luận.");
  }

  const sample = /^s\d+$/.test(u.avatar || "");
  const thumb = sample ? "" : await myThumb();

  const b = S.writeBatch(db);

  b.set(S.doc(colRef(key)), {
    movie: key,
    uid: u.uid,
    name: u.name,
    avatar: sample ? u.avatar : "up",
    thumb,
    text,
    parent: parent || "",
    reports: 0,
    at: S.serverTimestamp()
  });

  b.set(S.doc(db, "limits", u.uid), {
    last: S.serverTimestamp()
  });

  await b.commit();
}
const perm = (e, m) => new Error(e && e.code === "permission-denied" ? m : "Có lỗi, hãy thử lại.");
const cav = c => '<div class="cav">' + (c.thumb ? '<img src="' + c.thumb + '" alt="">' : RF.av(c.avatar)) + "</div>";

async function renderCmts() {
  const box = $x("#cmts2"); if (!box || !$x("#modal").open) return;
  if (!RF || !RF.cloud) { box.innerHTML = '<h4>Bình luận</h4><p class="note">Bình luận sẽ bật khi trang được kết nối máy chủ (Firebase).</p>'; return; }
  const tok = ++tok2, key = movieKey(MOVIES[cur]), cu = RF.cu;
  const form = !cu || !cu.email ? '<p class="note">Hãy <button type="button" class="linkbtn" id="cLogin">đăng nhập</button> để bình luận.</p>'
    : !cu.verified ? '<p class="note">Cần xác minh email để bình luận (bấm link trong email Firebase gửi cho bạn, nhớ xem mục Spam). <button type="button" class="chip2" id="cResend">Gửi lại email</button> <button type="button" class="chip2" id="cVerified">Tôi đã xác minh</button></p>'
      : '<form id="cForm2" data-parent=""><textarea name="t" maxlength="500" rows="2" placeholder="Viết bình luận (tối đa 500 ký tự, không chèn link)" aria-label="Bình luận" required></textarea><button class="btn main" type="submit">Gửi</button></form>';
  box.innerHTML = "<h4>Bình luận</h4>" + form + '<div id="cMsg2" class="note"></div><div id="cList2"><p class="note">Đang tải bình luận…</p></div>';
  try {
    if (!await ensureFB()) throw 0;
    const all = await loadC(key); if (tok !== tok2) return;
    box._all = all;
    const me = cu && cu.uid, adm = RF.isAdmin(), kids = {};
    all.filter(c => c.parent).forEach(c => (kids[c.parent] = kids[c.parent] || []).push(c));
    Object.values(kids).forEach(a => a.sort((x, y) => x.at - y.at));

    const one = (c, isReply) => {
      const mine = me && c.uid === me;
      const reportCount = Number(c.reports || 0);
      const hid = reportCount >= 3 && !mine && !adm;
      if (hid) return '<div class="cmt' + (isReply ? " reply" : "") + '"><p class="cmt-hidden">Bình luận đang chờ admin kiểm duyệt.</p></div>';
      const ok = cu && cu.verified;
      return '<div class="cmt' + (isReply ? " reply" : "") + '" data-cid="' + esc(c.id) + '">' + cav(c) + "<div><b>" + esc(c.name) + '</b> <span class="meta">' + ago(c.at) + (c.edited ? " · đã sửa" : "") + "</span>" + (adm && reportCount > 0
        ? ' <span class="flag">⚑ ' + reportCount + " báo cáo</span>"
        : "")
        + '<p class="ctext">' + esc(c.text) + '</p><div class="cacts">'
        + (ok ? '<button type="button" class="linkbtn" data-reply="' + esc(c.parent || c.id) + '" data-at="' + esc(c.name) + '">Trả lời</button>' : "")
        + (mine && ok ? '<button type="button" class="linkbtn" data-edit="' + esc(c.id) + '">Sửa</button>' : "")
        + (mine || adm ? '<button type="button" class="linkbtn" data-cdel="' + esc(c.id) + '">Xóa</button>' : "")
        + (ok && !mine ? '<button type="button" class="linkbtn" data-report="' + esc(c.id) + '">Báo cáo</button>' : "") + "</div></div></div>";
    };
    const tops = all.filter(c => !c.parent);
    $x("#cList2").innerHTML = tops.length ? tops.map(c => one(c, false) + (kids[c.id] || []).map(r => one(r, true)).join("")).join("") : '<p class="note">Chưa có bình luận nào. Hãy là người đầu tiên!</p>';
  } catch (e) { if (tok === tok2) $x("#cList2").innerHTML = '<p class="note">Không tải được bình luận.</p>'; }
}
const say = t => { const m = $x("#cMsg2"); if (m) m.textContent = t; };
function checkText(text, all) {
  if (!text) return "Hãy nhập nội dung.";
  if (LINK.test(text)) return "Bình luận không được chứa đường link.";
  if (/(.)\1{9,}/.test(text)) return "Bình luận có ký tự lặp quá nhiều.";
  if (all && all.some(c => c.uid === RF.cu.uid && c.text === text)) return "Bạn đã đăng nội dung này rồi.";
  return "";
}
const cm = $x("#cmts2");
cm.addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target, key = movieKey(MOVIES[cur]); const t = String(new FormData(f).get("t") || "").trim();
  if (f.id === "cEdit") {                                    // sửa bình luận
    const bad = checkText(t, null); if (bad) return say(bad);
    try { const { S } = FB; await S.updateDoc(S.doc(colRef(key), f.dataset.id), { text: t, edited: S.serverTimestamp() }); renderCmts(); }
    catch (x) { say(perm(x, "Không sửa được bình luận này.").message); } return;
  }
  const bad = checkText(t, cm._all); if (bad) return say(bad);
  if (Date.now() - lastPost < 20000) return say("Hãy đợi vài giây rồi gửi bình luận tiếp (tối thiểu 20 giây giữa hai bình luận).");
  f.querySelector("button").disabled = true;
  try { await postC(key, t, f.dataset.parent); lastPost = Date.now(); openForm = null; renderCmts(); }
  catch (x) { say(perm(x, "Chưa đăng được: email chưa xác minh, bạn gửi quá nhanh (20 giây/bình luận), nội dung có link, hoặc tài khoản bị hạn chế.").message); f.querySelector("button").disabled = false; }
});

cm.addEventListener("click", async e => {
  const key = movieKey(MOVIES[cur]), g = s => e.target.closest(s);
  if (g("#cLogin")) return RF.openAcct("in");
  if (g("#cResend")) { try { await RF.cloud.resend(); say("Đã gửi email xác minh."); } catch (x) { say(x.message); } return; }
  if (g("#cVerified")) { try { RF.cu.verified = await RF.cloud.refresh(); RF.cu.verified ? RF.after() : say("Chưa thấy xác minh. Hãy bấm link trong email rồi thử lại."); } catch (x) { say(x.message); } return; }
  const r = g("[data-reply]");
  if (r) { cm.querySelectorAll(".replyform").forEach(x => x.remove()); const at = r.dataset.at; r.closest(".cmt").insertAdjacentHTML("afterend", '<form class="replyform cmt reply" data-parent="' + esc(r.dataset.reply) + '"><div style="flex:1;display:grid;gap:6px"><textarea name="t" class="small" maxlength="500" aria-label="Trả lời" required>@' + esc(at) + " </textarea><button class=\"btn main\" type=\"submit\">Gửi trả lời</button></div></form>"); return; }
  const ed = g("[data-edit]");
  if (ed) { const c = (cm._all || []).find(x => x.id === ed.dataset.edit); const p = ed.closest(".cmt").querySelector(".ctext"); p.outerHTML = '<form id="cEdit" data-id="' + esc(c.id) + '"><textarea name="t" class="small" maxlength="500" required>' + esc(c.text) + '</textarea><button class="btn main" type="submit">Lưu</button></form>'; return; }
  const dl = g("[data-cdel]");
  if (dl && confirm("Xóa bình luận này?")) { try { const { S } = FB; await S.deleteDoc(S.doc(colRef(key), dl.dataset.cdel)); renderCmts(); } catch (x) { say(perm(x, "Bạn không có quyền xóa bình luận này.").message); } return; }
  const rp = g("[data-report]");

  if (rp) {
    const c = (cm._all || []).find(x => x.id === rp.dataset.report);
    if (!c) return say("Bình luận này không còn tồn tại.");

    const u = RF.cu;
    if (!u || !u.uid) return say("Bạn cần đăng nhập để báo cáo.");

    const reason = (
      prompt("Lý do báo cáo:", "Spam") || ""
    ).trim().slice(0, 100);

    if (!reason) return;

    try {
      const { S, db } = FB;
      const reportRef = S.doc(db, "reports", c.id + "__" + u.uid);

      const old = await S.getDoc(reportRef);
      if (old.exists()) {
        return say("Bạn đã báo cáo bình luận này rồi.");
      }

      const batch = S.writeBatch(db);

      batch.set(reportRef, {
        movie: key,
        cid: c.id,
        uid: u.uid,
        tuid: c.uid,
        cname: c.name,
        reason,
        text: String(c.text || "").slice(0, 200),
        at: S.serverTimestamp(),
        status: "open"
      });

      batch.update(S.doc(colRef(key), c.id), {
        reports: S.increment(1)
      });

      await batch.commit();

      say("Đã gửi báo cáo. Cảm ơn bạn!");
      renderCmts();

    } catch (x) {
      say(perm(x, "Không gửi được báo cáo.").message);
    }

    return;
  }
});



// ----- BẢNG KIỂM DUYỆT BÁO CÁO GỘP -----
document.body.insertAdjacentHTML(
  "beforeend",
  '<dialog id="modDlg" aria-label="Kiểm duyệt">' +
  '<button class="close" id="modX" aria-label="Đóng">×</button>' +
  '<h3>Báo cáo chờ xử lý</h3>' +
  '<div id="modSummary"></div>' +
  '<div id="modBody"></div>' +
  '</dialog>'
);

$x("#bell").closest(".bellwrap").insertAdjacentHTML(
  "beforebegin",
  '<button class="chip2" id="modBtn" type="button" hidden>Kiểm duyệt</button>'
);

$x("#modX").addEventListener("click", () => $x("#modDlg").close());

async function drawMod() {
  const body = $x("#modBody");
  const summary = $x("#modSummary");

  body.innerHTML = '<p class="note">Đang tải báo cáo...</p>';

  try {
    if (!await ensureFB()) throw new Error("Firebase chưa sẵn sàng");

    const { S, db } = FB;

    const snap = await S.getDocs(
      S.query(
        S.collection(db, "reports"),
        S.where("status", "==", "open"),
        S.limit(200)
      )
    );

    const reports = snap.docs.map(d => ({
      id: d.id,
      ...d.data(),
      at: ms(d.data().at)
    }));

    // Gom các báo cáo cùng một bình luận thành một hồ sơ
    const grouped = new Map();

    reports.forEach(r => {
      const key = r.movie + "__" + r.cid;

      if (!grouped.has(key)) {
        grouped.set(key, {
          key,
          movie: r.movie,
          cid: r.cid,
          tuid: r.tuid,
          cname: r.cname,
          text: r.text,
          reports: [],
          at: r.at
        });
      }

      grouped.get(key).reports.push(r);
    });

    const R = [...grouped.values()].sort(
      (a, b) => b.at - a.at
    );

    summary.innerHTML =
      '<p class="note">Có ' + reports.length +
      ' lượt báo cáo trong ' + R.length +
      ' hồ sơ cần xử lý.</p>';

    body.innerHTML = R.length
      ? R.map(r => {
        const i = idxOf(r.movie);
        const title = i >= 0 ? MOVIES[i].title : r.movie;
        const reasons = [...new Set(
          r.reports.map(x => x.reason).filter(Boolean)
        )];

        return `
            <div class="rep" data-rid="${esc(r.key)}">
              <b>${esc(title)}</b>
              <span class="flag">
                ⚑ ${r.reports.length} lượt báo cáo
              </span>

              <p><b>Bình luận:</b> “${esc(r.text || "")}”</p>
              <p><b>Người đăng:</b> ${esc(r.cname || "Không rõ")}</p>
              <p><b>Lý do:</b> ${reasons.map(esc).join(" · ")}</p>
              <p class="meta">${ago(r.at)}</p>

              <div class="mod-actions">
                <button class="chip2" data-m="del">
                  Xóa bình luận
                </button>
                <button class="chip2" data-m="ban">
                  Xóa + cấm người đăng
                </button>
                <button class="chip2" data-m="ok">
                  Bỏ qua
                </button>
              </div>
            </div>
          `;
      }).join("")
      : '<p class="note">Không có báo cáo nào. 🎉</p>';

    body._R = R;

  } catch (e) {
    console.warn("Tải báo cáo thất bại:", e);
    body.innerHTML =
      '<p class="note">Không tải được báo cáo. Hãy kiểm tra quyền admin và Firestore.</p>';
    summary.innerHTML = "";
  }
}

$x("#modBtn").addEventListener("click", () => {
  $x("#modDlg").showModal();
  drawMod();
});

$x("#modBody").addEventListener("click", async e => {
  const b = e.target.closest("[data-m]");
  if (!b) return;

  const card = b.closest(".rep");
  const group = $x("#modBody")._R.find(
    x => x.key === card.dataset.rid
  );

  if (!group) return;

  const action = b.dataset.m;
  const { S, db } = FB;

  b.disabled = true;

  try {
    const batch = S.writeBatch(db);

    const cref = S.doc(
      S.collection(db, "movies", enc(group.movie), "comments"),
      group.cid
    );

    if (action === "ok") {
      batch.update(cref, { reports: 0 });
    } else {
      batch.delete(cref);

      if (action === "ban" && group.tuid) {
        batch.set(
          S.doc(db, "banned", group.tuid),
          {
            at: S.serverTimestamp(),
            by: RF.cu.uid
          }
        );
      }
    }

    // Đóng toàn bộ báo cáo thuộc cùng bình luận
    group.reports.forEach(r => {
      batch.update(
        S.doc(db, "reports", r.id),
        {
          status: action === "ok" ? "dismissed" : "removed",
          reviewedAt: S.serverTimestamp()
        }
      );
    });

    await batch.commit();
    await drawMod();

  } catch (x) {
    console.warn("Xử lý báo cáo thất bại:", x);
    b.disabled = false;
    alert("Không xử lý được báo cáo. Hãy kiểm tra quyền Firestore.");
  }
});

// ---------- Cầu nối với index.html ----------
window.RFX = {
  beforePlayerChange,

  onRender() {
    renderCmts();
  }
};
// ---------- Sự kiện chung (danh sách, lịch sử) ----------
document.addEventListener("click", e => {
  const g = s => e.target.closest(s);
  if (g("#listBtn")) { const p = $x("#listPop"); p.hidden = !p.hidden; if (!p.hidden) drawPop(); return; }
  if (g("#clrHist")) { if (confirm("Xóa toàn bộ lịch sử xem?")) { const d = RF.data(); d.hist = []; RF.save(d); showHist(); } return; }
  const lo = g("[data-lopen]"); if (lo) { activeList = lo.dataset.lopen; return showLists(); }
  if (g("#newList")) { const n = (prompt("Tên danh sách mới:") || "").trim().slice(0, 30); if (n) { const d = RF.data(); d.lists = d.lists || []; if (d.lists.length >= 20) return alert("Tối đa 20 danh sách."); const l = { id: uidn(), name: n, items: [] }; d.lists.push(l); activeList = l.id; RF.save(d); showLists(); } return; }
  if (g("#renList")) { const d = RF.data(), l = (d.lists || []).find(x => x.id === activeList); const n = l && (prompt("Tên mới:", l.name) || "").trim().slice(0, 30); if (n) { l.name = n; RF.save(d); showLists(); } return; }
  if (g("#delList")) { if (confirm("Xóa danh sách này? (Các phim vẫn còn trên trang)")) { const d = RF.data(); d.lists = (d.lists || []).filter(x => x.id !== activeList); activeList = null; RF.save(d); showLists(); } return; }
  const rm = g("[data-lrm]"); if (rm) { const d = RF.data(), l = (d.lists || []).find(x => x.id === activeList); if (l) { l.items = l.items.filter(k => k !== rm.dataset.lrm); RF.save(d); showLists(); } return; }
  if (!g("#listPop") && !g("#listBtn")) { const p = $x("#listPop"); if (p) p.hidden = true; }
});
document.addEventListener("change", e => {
  const t = e.target.closest("[data-ltog]"); if (!t) return;
  const d = RF.data(), l = (d.lists || []).find(x => x.id === t.dataset.ltog), k = movieKey(MOVIES[cur]); if (!l) return;
  l.items = t.checked ? [...new Set([...l.items, k])].slice(-300) : l.items.filter(x => x !== k); RF.save(d); drawPop();
});
document.addEventListener("keydown", e => {
  if (e.key !== "Enter" || e.target.id !== "newListName") return; e.preventDefault();
  const n = e.target.value.trim().slice(0, 30); if (!n) return;
  const d = RF.data(); d.lists = d.lists || []; if (d.lists.length >= 20) return alert("Tối đa 20 danh sách.");
  d.lists.push({ id: uidn(), name: n, items: [movieKey(MOVIES[cur])] }); RF.save(d); drawPop();
});

// ---------- Chạy lần đầu ----------
// dựng lại trang chủ để áp dụng tên tiếng Việt và thể loại 2 dòng (giữ nguyên hàng nút thể loại ở điện thoại)
renderBillboard(); renderRows(); renderGenreMenu();
$x(".chips")?.insertAdjacentHTML("afterbegin", '<button data-filter>Bộ lọc</button><button data-type="bo">Phim bộ</button>');
counts();

// =====================================================================
//  PHẦN THÊM 2: dán xuống CUỐI file extras.js
// =====================================================================
document.head.insertAdjacentHTML("beforeend", `<style id="rf-x2">
.age{position:absolute;right:8px;top:8px;z-index:1;padding:1px 8px;border-radius:6px;background:rgba(15,17,26,.85);color:#fff4f7;border:1px solid #ffb7cb;font:700 12px var(--body)}
#m-meta .age{position:static;display:inline-block;margin-right:6px}
.pbar{height:3px;border-radius:3px;background:rgba(128,128,128,.35);margin-top:6px;overflow:hidden}.pbar i{display:block;height:100%;background:var(--pink)}
#resume{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px;padding:8px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--line);font-size:14px}
#similar{margin-top:16px}#similar h4{font:800 18px/1.3 var(--display);margin-bottom:6px}#similar .rail{padding:6px 0 10px}
#toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%) translateY(20px);opacity:0;pointer-events:none;background:var(--surface);color:var(--text);border:1px solid var(--line);padding:10px 16px;border-radius:999px;z-index:100;transition:.2s;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.3)}
#toast.on{opacity:1;transform:translateX(-50%)}
#addDlg{width:min(600px,100% - 24px);background:var(--surface);color:var(--text);padding:20px;border-radius:18px;max-height:calc(100dvh - 24px);overflow:auto}
#addDlg h3{font:800 22px/1.2 var(--display);margin-bottom:6px}
#addDlg label{display:block;font-size:13px;color:var(--muted);margin:8px 0 2px}
#addDlg input,#addDlg select,#addDlg textarea{width:100%;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);font:inherit;font-size:16px}
#addDlg .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#addDlg .btn{margin-top:14px;width:100%;justify-content:center}
</style>`);

// ---------- tiện ích ----------
const slug = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const hms = s => { s = Math.round(s || 0); return Math.floor(s / 3600) + " giờ " + Math.floor(s % 3600 / 60) + " phút"; };
const mmss = s => { s = Math.round(s); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
function toast(t) {
  let e = $x("#toast"); if (!e) { document.body.insertAdjacentHTML("beforeend", '<div id="toast" role="status"></div>'); e = $x("#toast"); }
  (document.querySelector("dialog[open]") || document.body).appendChild(e);     // để hiện được cả khi đang mở cửa sổ phát
  e.textContent = t; e.classList.add("on"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("on"), 2600);
}
const ytCmd = (f, a) => { const i = $x("#player iframe"); if (i && i.contentWindow) i.contentWindow.postMessage(JSON.stringify({ event: "command", func: f, args: a || [] }), "*"); };
const tabNow = () => { const t = $x('#tabs .tab[aria-selected="true"]'); return t ? t.dataset.tab : "full"; };
function rebuildHome() {
  renderBillboard(); renderRows(); renderGenreMenu();
  $x(".chips")?.insertAdjacentHTML("afterbegin", '<button data-filter>Bộ lọc</button><button data-type="bo">Phim bộ</button><button data-rnd>🎲 Ngẫu nhiên</button>');
  counts(); drawContinue();
}

// ---------- 1. Link riêng cho từng phim + nút Chia sẻ ----------
const setHash = () => { try { history.replaceState(null, "", location.pathname + location.search + "#m=" + slug(MOVIES[cur].title)); } catch { } };
$x("#modal").addEventListener("close", () => { if (location.hash.startsWith("#m=")) try { history.replaceState(null, "", location.pathname + location.search); } catch { } });
function openFromHash() {
  const m = location.hash.match(/^#m=([^&]+)/); if (!m || $x("#modal").open) return;
  const i = MOVIES.findIndex(x => slug(x.title) === m[1]); if (i < 0) return;
  openMovie(i, MOVIES[i].yt ? "full" : (MOVIES[i].trailer ? "trailer" : "teaser"));
}
addEventListener("hashchange", openFromHash);
async function share() {
  const m = MOVIES[cur], url = location.origin + location.pathname + "#m=" + slug(m.title), text = m.title + (vi(m) ? " – " + vi(m) : "");
  if (navigator.share) { try { await navigator.share({ title: m.title, text, url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
  try { await navigator.clipboard.writeText(url); toast("Đã sao chép link phim"); } catch { prompt("Sao chép link này:", url); }
}

// ---------- 2. Phim ngẫu nhiên ----------
$x("nav [data-filter]").insertAdjacentHTML("afterend", '<button type="button" data-rnd>🎲 Ngẫu nhiên</button>');
function randomMovie() {
  const L = MOVIES.map((m, i) => i).filter(i => MOVIES[i].yt || MOVIES[i].trailer); if (!L.length) return;
  const i = L[Math.floor(Math.random() * L.length)]; if ($x("#modal").open) $x("#modal").close();
  openMovie(i, MOVIES[i].yt ? "full" : "trailer");
}

// ---------- 3. Nhãn độ tuổi (thêm age: "13+" / "16+" / "18+" vào phim hoặc bảng EXTRA) ----------
const _ch3 = cardHTML;
cardHTML = function (i, k) { const h = _ch3(i, k), a = MOVIES[i].age; return a ? h.replace('<div class="thumb">', '<div class="thumb"><span class="age">' + esc(a) + "</span>") : h; };

// ---------- 4. Có thể bạn thích ----------
$x("#rate").insertAdjacentHTML("afterend", '<div id="similar"></div>');
function drawSimilar() {
  const m = MOVIES[cur], box = $x("#similar"); if (!box) return;
  const score = x => genresOf(x).filter(g => genresOf(m).includes(g)).length * 2 + (x.country && x.country === m.country ? 1 : 0) + (x.type === m.type ? .5 : 0);
  const L = MOVIES.map((x, i) => [i, x]).filter(([, x]) => x !== m && (x.yt || x.trailer)).map(([i, x]) => [i, score(x)]).filter(([, s]) => s >= 2).sort((a, b) => b[1] - a[1]).slice(0, 8);
  box.innerHTML = L.length ? '<h4>Có thể bạn thích</h4><div class="rail">' + L.map(([i]) => cardHTML(i, MOVIES[i].yt ? "full" : "trailer").replace('data-i="' + i + '"', 'data-sim="' + i + '"')).join("") + "</div>" : "";
}

// ---------- 5. Tiếp tục xem + tự phát tập kế ----------
$x(".info .actions").insertAdjacentHTML("afterend", '<div id="resume" hidden></div>');
let pr = { t: 0, dur: 0, last: 0 };
function saveProg() {
  if (!RF || !$x("#modal").open || tabNow() !== "full" || document.querySelector("#eps .tab") || pr.t < 15) return;
  const d = RF.data(), k = movieKey(MOVIES[cur]); d.prog = d.prog || {};
  if (pr.dur && pr.t > pr.dur - 30) delete d.prog[k]; else d.prog[k] = { t: Math.floor(pr.t), dur: Math.floor(pr.dur || 0), at: Date.now() };
  const keep = Object.entries(d.prog).sort((a, b) => b[1].at - a[1].at).slice(0, 60); d.prog = Object.fromEntries(keep);
  pr.last = Date.now(); RF.save(d);
}
addEventListener("message", e => {
  if (!/(^|\.)youtube(-nocookie)?\.com$/.test(String(e.origin).replace(/^https?:\/\//, ""))) return;
  let d = e.data; try { if (typeof d === "string") d = JSON.parse(d); } catch { return; }
  if (!d) return;
  if (d.event === "infoDelivery" && d.info && typeof d.info.currentTime === "number") {
    pr.t = d.info.currentTime; pr.dur = d.info.duration || pr.dur; if (Date.now() - pr.last > 10000) saveProg();
  } else if (d.event === "onStateChange" && d.info === 2) saveProg();
  else if (d.event === "onStateChange" && d.info === 0) {                         // hết video
    if (tabNow() === "full") { pr.t = pr.dur || 1e9; saveProg(); }
    const tabs = [...document.querySelectorAll("#eps .tab")], i = tabs.findIndex(t => t.getAttribute("aria-selected") === "true");
    if (i >= 0 && i < tabs.length - 1) tabs[i + 1].click();                         // phim bộ: tự phát tập kế
  }
});
$x("#modal").addEventListener("close", () => { saveProg(); pr = { t: 0, dur: 0, last: 0 }; drawContinue(); });
function drawResume() {
  const box = $x("#resume"); box.hidden = true; pr = { t: 0, dur: 0, last: 0 };
  const p = ((RF && RF.data().prog) || {})[movieKey(MOVIES[cur])];
  if (!p || tabNow() !== "full" || document.querySelector("#eps .tab") || p.t < 15) return;
  box.hidden = false; box.innerHTML = '<span>Bạn đang xem dở ở <b>' + mmss(p.t) + '</b></span><button class="chip2" id="resumeGo">▶ Tiếp tục</button><button class="chip2" id="resumeNo">Xem từ đầu</button>';
  box._t = p.t;
}
function drawContinue() {
  document.querySelector("#cont")?.remove();
  if (!RF) return;
  const P = Object.entries(RF.data().prog || {}).filter(([k, v]) => idxOf(k) >= 0 && v.t >= 15).sort((a, b) => b[1].at - a[1].at).slice(0, 12); if (!P.length) return;
  const cards = P.map(([k, v]) => {
    const i = idxOf(k), h = cardHTML(i, MOVIES[i].yt ? "full" : "trailer"), pc = v.dur ? Math.min(100, Math.round(v.t / v.dur * 100)) : 0;
    return pc ? h.replace(/<\/div><\/button>$/, '<div class="pbar"><i style="width:' + pc + '%"></i></div></div></button>') : h;
  }).join("");
  const sec = '<section class="row" id="cont"><h2>Đang xem dở</h2><button class="arrow l" data-dir="-1" aria-label="Cuộn trái">‹</button><div class="rail">' + cards + '</div><button class="arrow r" data-dir="1" aria-label="Cuộn phải">›</button></section>';
  const first = document.querySelector("#rows .row"); first ? first.insertAdjacentHTML("beforebegin", sec) : $x("#rows").insertAdjacentHTML("beforeend", sec);
}

// ---------- 6. Thống kê cá nhân (Thư Viện → Thống kê) ----------
const _lt = libTabs;
libTabs = function (a) { _lt(a); $x("#r-tools").insertAdjacentHTML("beforeend", '<button class="chip2 ' + (a === "stats" ? "on" : "") + '" data-lib="stats">Thống kê</button>'); };
function showStats() {
  resetSearch(); showList("Thống kê của tôi", [], ""); libTabs("stats");
  const d = RF.data(), t = d.time || {}, H = d.hist || [], keys = [...new Set([...(d.seen || []), ...H.map(x => x.k)])].filter(k => idxOf(k) >= 0);
  const gc = {}, cc = {};
  keys.forEach(k => { const m = MOVIES[idxOf(k)]; genresOf(m).forEach(g => gc[g] = (gc[g] || 0) + 1); if (m.country) cc[m.country] = (cc[m.country] || 0) + 1; });
  const top = o => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => esc(k) + " (" + v + ")").join(", ") || "Chưa có";
  const R = Object.values(d.rate || {}), yr = new Date().getFullYear();
  $x("#r-grid").innerHTML = '<div class="stats" style="grid-column:1/-1;font-size:15px;line-height:1.9">'
    + "<p>⏱ Tổng thời gian xem: <b>" + hms((t.full || 0) + (t.trailer || 0) + (t.teaser || 0)) + "</b> (phim " + hms(t.full) + " · trailer " + hms(t.trailer) + " · teaser " + hms(t.teaser) + ")</p>"
    + "<p>🎬 Số phim đã xem: <b>" + keys.length + "</b> · Lượt phát năm " + yr + ": <b>" + H.filter(x => new Date(x.at).getFullYear() === yr).length + "</b></p>"
    + "<p>🏷 Thể loại hay xem: <b>" + top(gc) + "</b></p><p>🌏 Quốc gia hay xem: <b>" + top(cc) + "</b></p>"
    + "<p>♥ Yêu thích: <b>" + (d.fav || []).length + "</b> · Danh sách: <b>" + (d.lists || []).length + "</b></p>"
    + "<p>★ Điểm bạn hay chấm: <b>" + (R.length ? (R.reduce((a, b) => a + b, 0) / R.length).toFixed(1) + "/10" : "Chưa chấm") + "</b> (" + R.length + " phim)</p></div>";
  scrollTo(0, 0);
}
const _sl2 = showLib; showLib = function (tab = "fav") { if (tab === "stats") return showStats(); _sl2(tab); };

// ---------- 7. Báo video lỗi ----------
$x(".actions").insertAdjacentHTML("beforeend", '<button class="btn soft save" id="shareBtn" type="button">↗ Chia sẻ</button><button class="btn soft save" id="brokenBtn" type="button">⚠ Video lỗi</button>');
async function reportBroken() {
  if (!RF || !RF.cloud) return toast("Báo lỗi cần bật máy chủ (Firebase).");
  if (!RF.cu || !RF.cu.email) { RF.openAcct("in"); return; } const kind = tabNow(), key = movieKey(MOVIES[cur]);
  try {
    if (!await ensureFB()) throw 0; const { S, db } = FB;
    await S.setDoc(S.doc(db, "broken", enc(key) + "__" + kind + "__" + RF.cu.uid), { movie: key, kind, uid: RF.cu.uid, at: S.serverTimestamp() });
    toast("Đã gửi báo lỗi cho admin. Cảm ơn bạn!");
  } catch (e) { toast("Bạn đã báo video này rồi, hoặc chưa gửi được. Hãy thử lại sau."); }
}
async function drawBroken() {
  const body = $x("#modBody"); if (!FB || !body) return; const { S, db } = FB;
  try {
    const snap = await S.getDocs(S.query(S.collection(db, "broken"), S.limit(300))), g = {};
    snap.docs.forEach(d => { const v = d.data(), k = v.movie + "|" + v.kind; (g[k] = g[k] || { movie: v.movie, kind: v.kind, ids: [] }).ids.push(d.id); });
    const L = Object.values(g).sort((a, b) => b.ids.length - a.ids.length);
    body.querySelector("#brokenBox")?.remove();
    body.insertAdjacentHTML("beforeend", '<div id="brokenBox"><h3 style="margin-top:18px">Video báo lỗi</h3>' + (L.length ? L.map(x => { const i = idxOf(x.movie); return '<div class="rep" data-bids="' + esc(x.ids.join(",")) + '"><b>' + esc(i >= 0 ? MOVIES[i].title : x.movie) + "</b> · " + KN[x.kind] + " · " + x.ids.length + ' người báo <button class="chip2" data-bfix>Đã xử lý</button></div>'; }).join("") : '<p class="note">Chưa có báo lỗi video.</p>') + '</div>');
  } catch { }
}
const _dm = drawMod; drawMod = async function () { await _dm(); await drawBroken(); };
$x("#modBody").addEventListener("click", async e => {
  const b = e.target.closest("[data-bfix]"); if (!b) return;
  try { const { S, db } = FB; await Promise.all(b.closest(".rep").dataset.bids.split(",").map(id => S.deleteDoc(S.doc(db, "broken", id)))); drawMod(); } catch { toast("Có lỗi khi xóa báo cáo."); }
});

// ---------- 8. Admin thêm phim bằng form ----------

// ---------- 8. Gửi đề xuất phim + Admin kiểm duyệt ----------

document.body.insertAdjacentHTML("beforeend", `<dialog id="addDlg" aria-label="Gửi đề xuất phim">
<button class="close" id="addX" aria-label="Đóng">×</button>
<h3>Gửi đề xuất phim</h3>
<p class="note">Đề xuất sẽ được gửi đến Admin để kiểm tra. Phim chỉ xuất hiện trên Rapflix sau khi được duyệt. Chỉ gửi phim bạn có quyền sử dụng.</p>

<form id="addForm">
<label>Link phim đầy đủ</label><input name="yt">
<div class="two">
<div><label>Link trailer</label><input name="trailer"></div>
<div><label>Link teaser</label><input name="teaser"></div>
</div>

<div class="two">
<div><label>Tên phim (gốc) *</label><input name="title" required maxlength="150"></div>
<div><label>Tên tiếng Việt</label><input name="viTitle" maxlength="150"></div>
</div>

<div class="two">
<div><label>Năm *</label><input name="year" type="number" min="1900" max="2100" required></div>
<div><label>Số phút (0 nếu phim bộ)</label><input name="min" type="number" min="0" max="999" value="0"></div>
</div>

<label>Thể loại (cách nhau bằng dấu phẩy)</label>
<input name="genre" maxlength="150" placeholder="Hoạt hình, Phiêu lưu">

<div class="two">
<div><label>Quốc gia</label><input name="country" maxlength="60"></div>
<div><label>Loại</label>
<select name="type"><option value="le">Phim lẻ</option><option value="bo">Phim bộ</option></select>
</div>
</div>

<div class="two">
<div><label>Chất lượng</label>
<select name="quality"><option value="">Không ghi</option><option>HD</option><option>4K</option><option>8K</option></select>
</div>
<div><label>Độ tuổi</label>
<select name="age"><option value="">Không ghi</option><option>13+</option><option>16+</option><option>18+</option></select>
</div>
</div>

<label>Mô tả</label><textarea name="desc" rows="3" maxlength="1500"></textarea>
<label>Nguồn / giấy phép (credit) *</label>
<input name="credit" required maxlength="300" placeholder="Tên phim © Tác giả, CC BY 4.0">
<label>Link tải chính thức (https, tùy chọn)</label>
<input name="download" maxlength="500">

<button class="btn main" type="submit">Gửi đề xuất</button>
<div id="addMsg" class="note"></div>
</form>
</dialog>`);

$x("#addX").addEventListener("click", () => $x("#addDlg").close());

function openSubmitForm() {
  if (!RF || !RF.cloud || !RF.cu || !RF.cu.email) {
    toast("Bạn cần đăng nhập tài khoản thành viên để gửi đề xuất.");
    if (RF && RF.openAcct) RF.openAcct("in");
    return;
  }

  $x("#addForm").reset();
  $x("#addMsg").textContent = "";
  $x("#addDlg").showModal();
}

async function submitMovie(e) {
  e.preventDefault();

  const msg = $x("#addMsg");

  if (!RF || !RF.cloud || !RF.cu || !RF.cu.email) {
    msg.textContent = "Bạn cần đăng nhập tài khoản thành viên.";
    return;
  }

  const v = Object.fromEntries(new FormData(e.target));
  const yt = ytId(v.yt), tr = ytId(v.trailer), te = ytId(v.teaser);

  if (!yt && !tr && !te) {
    msg.textContent = "Cần ít nhất một link YouTube hợp lệ.";
    return;
  }

  const doc = {
    title: v.title.trim(),
    viTitle: v.viTitle.trim(),
    yt,
    trailer: tr,
    teaser: te,
    year: +v.year,
    min: +v.min || 0,
    genre: v.genre.trim(),
    country: v.country.trim(),
    type: v.type,
    quality: v.quality,
    age: v.age,
    desc: v.desc.trim(),
    credit: v.credit.trim(),
    download: /^https:\/\//.test(v.download.trim()) ? v.download.trim() : "",
    added: new Date().toISOString().slice(0, 10)
  };

  if (!doc.title || !doc.year || !doc.credit) {
    msg.textContent = "Vui lòng điền đủ các trường bắt buộc.";
    return;
  }

  try {
    if (!await ensureFB()) throw 0;

    const { S, db } = FB;
    const ref = S.doc(S.collection(db, "submissions"));

    await S.setDoc(ref, {
      ...doc,
      uid: RF.cu.uid,
      name: String(RF.cu.name || RF.cu.email.split("@")[0]).slice(0, 30),
      status: "pending",
      at: S.serverTimestamp()
    });

    e.target.reset();
    msg.textContent = "Đã gửi đề xuất! Vui lòng chờ Admin kiểm duyệt.";
    toast("Đã gửi đề xuất phim.");
  } catch (err) {
    console.warn("Gửi đề xuất thất bại:", err);
    msg.textContent = "Không gửi được. Hãy kiểm tra đăng nhập và Firestore Rules.";
  }
}

$x("#addForm").addEventListener("submit", submitMovie);

// ---------- Danh sách phim đã được duyệt ----------

function drawAddList() {
  const box = $x("#r-grid");
  const L = MOVIES.filter(m => m.fromCatalog);

  box.innerHTML = L.length
    ? L.map(m =>
      '<div class="rep"><b>' + esc(m.title) + '</b> (' + m.year +
      ') <button class="chip2" data-adel="' + esc(m.fromCatalog) +
      '">Xóa</button></div>'
    ).join("")
    : '<p class="empty">Chưa có phim nào được thêm bằng hệ thống.</p>';
}

async function deleteCatalogMovie(id) {
  if (!confirm("Bạn muốn xóa phim này ra khỏi Rapflix?")) return;

  try {
    const { S, db } = FB;
    await S.deleteDoc(S.doc(db, "catalog", id));

    const i = MOVIES.findIndex(m => m.fromCatalog === id);
    if (i >= 0) MOVIES.splice(i, 1);

    rebuildHome();
    drawAddList();
    toast("Đã xóa phim.");
  } catch {
    toast("Không xóa được phim.");
  }
}

// ---------- Admin: hàng chờ kiểm duyệt ----------

async function drawSubmissions() {
  const box = $x("#r-grid");

  if (!RF || !RF.cloud || !RF.isAdmin()) {
    box.innerHTML = '<p class="empty">Bạn không có quyền truy cập khu vực này.</p>';
    return;
  }

  box.innerHTML = '<p class="note">Đang tải đề xuất...</p>';

  try {
    if (!await ensureFB()) throw 0;

    const { S, db } = FB;
    const snap = await S.getDocs(
      S.query(S.collection(db, "submissions"), S.limit(300))
    );

    const L = snap.docs
      .map(d => ({ id: d.id, ...d.data() }))
      .filter(x => x.status === "pending")
      .sort((a, b) => {
        const ta = a.at && a.at.toMillis ? a.at.toMillis() : 0;
        const tb = b.at && b.at.toMillis ? b.at.toMillis() : 0;
        return tb - ta;
      });

    box.innerHTML = L.length
      ? '<p class="note">Có ' + L.length + ' đề xuất đang chờ duyệt.</p>' +
      L.map(x => `
          <div class="rep" data-sub="${esc(x.id)}">
            <b>${esc(x.title)}</b> (${x.year || "?"})
            <p class="note">Tên Việt: ${esc(x.viTitle || "Chưa có")}</p>
            <p class="note">Người gửi: ${esc(x.name || "Thành viên")}</p>
            <p class="note">Thể loại: ${esc(x.genre || "Chưa ghi")} · ${esc(x.country || "")}</p>
            <p class="note">${esc(x.desc || "")}</p>
            <p class="note">Nguồn: ${esc(x.credit || "")}</p>
            <div class="actions">
              <button class="chip2" type="button" data-subapprove="${esc(x.id)}">✓ Duyệt</button>
              <button class="chip2" type="button" data-subreject="${esc(x.id)}">Từ chối</button>
            </div>
          </div>
        `).join("")
      : '<p class="empty">Không có đề xuất nào đang chờ duyệt.</p>';

  } catch (err) {
    console.warn("Không tải được đề xuất:", err);
    box.innerHTML = '<p class="empty">Không tải được hàng chờ kiểm duyệt.</p>';
  }
}

async function reviewSubmission(id, approve) {
  if (!RF || !RF.isAdmin()) {
    toast("Bạn không có quyền thực hiện thao tác này.");
    return;
  }

  const action = approve ? "duyệt" : "từ chối";
  if (!confirm("Bạn chắc chắn muốn " + action + " đề xuất này?")) return;

  try {
    const { S, db } = FB;
    const subRef = S.doc(db, "submissions", id);
    const snap = await S.getDoc(subRef);

    if (!snap.exists()) {
      toast("Đề xuất không còn tồn tại.");
      return drawSubmissions();
    }

    const v = snap.data();

    if (v.status !== "pending") {
      toast("Đề xuất này đã được xử lý.");
      return drawSubmissions();
    }

    if (approve) {
      const doc = {
        title: v.title,
        viTitle: v.viTitle || "",
        yt: v.yt || "",
        trailer: v.trailer || "",
        teaser: v.teaser || "",
        year: v.year,
        min: v.min || 0,
        genre: v.genre || "",
        country: v.country || "",
        type: v.type,
        quality: v.quality || "",
        age: v.age || "",
        desc: v.desc || "",
        credit: v.credit,
        download: v.download || "",
        added: v.added || new Date().toISOString().slice(0, 10)
      };

      const catalogId = slug(doc.title) + "-" + doc.year;
      const batch = S.writeBatch(db);

      batch.set(S.doc(db, "catalog", catalogId), {
        ...doc,
        at: S.serverTimestamp()
      });

      batch.update(subRef, {
        status: "approved",
        reviewedAt: S.serverTimestamp()
      });

      await batch.commit();

      const old = MOVIES.findIndex(m => m.fromCatalog === catalogId);
      if (old >= 0) MOVIES.splice(old, 1);

      MOVIES.push({ ...doc, fromCatalog: catalogId });
      rebuildHome();
      toast("Đã duyệt và đăng phim lên Rapflix.");

    } else {
      await S.updateDoc(subRef, {
        status: "rejected",
        reviewedAt: S.serverTimestamp()
      });

      toast("Đã từ chối đề xuất.");
    }

    drawSubmissions();

  } catch (err) {
    console.warn("Kiểm duyệt thất bại:", err);
    toast("Không xử lý được. Hãy kiểm tra quyền Firestore.");
  }
}

// ---------- Tab Thư Viện mới ----------

function showSubmitTab() {
  resetSearch();
  showList("Gửi thêm phim", [], "");
  libTabs("submit");

  $x("#r-grid").innerHTML = `
    <div class="stats" style="grid-column:1/-1">
      <h3>Đóng góp phim cho Rapflix</h3>
      <p>Gửi thông tin phim để Admin kiểm tra nguồn và nội dung trước khi đăng.</p>
      <button class="btn main" id="openSubmit" type="button">＋ Gửi đề xuất phim</button>
      <p class="note">Đề xuất chưa được duyệt sẽ không xuất hiện trong danh sách phim.</p>
    </div>
  `;

  scrollTo(0, 0);
}

function showReviewTab() {
  resetSearch();
  showList("Kiểm duyệt đề xuất", [], "");
  libTabs("review");
  drawSubmissions();
  scrollTo(0, 0);
}

// Nối thêm hai tab mà không làm mất các tab cũ
const _libTabsNew = libTabs;
libTabs = function (a) {
  _libTabsNew(a);

  const tools = $x("#r-tools");
  tools.insertAdjacentHTML("beforeend",
    '<button class="chip2 ' + (a === "submit" ? "on" : "") +
    '" data-lib="submit">＋ Gửi thêm phim</button>'
  );

  if (RF && RF.cloud && RF.isAdmin()) {
    tools.insertAdjacentHTML("beforeend",
      '<button class="chip2 ' + (a === "review" ? "on" : "") +
      '" data-lib="review">Duyệt phim đề xuất</button>'
    );
  }
};

// Bắt tab mới trước trình xử lý tab cũ
$x("#r-tools").addEventListener("click", e => {
  const b = e.target.closest('[data-lib="submit"], [data-lib="review"]');
  if (!b) return;

  e.preventDefault();
  e.stopPropagation();
  e.stopImmediatePropagation();

  showLib(b.dataset.lib);
}, true);

// Bắt sự kiện các tab Thư viện còn lại
$x("#r-tools").addEventListener("click", e => {
  const b = e.target.closest("[data-lib]");
  if (!b) return;

  const tab = b.dataset.lib;

  // submit và review đã được xử lý ở capture listener phía trên
  if (tab === "submit" || tab === "review") return;

  e.preventDefault();
  e.stopPropagation();
  showLib(tab);
});

// Mở form gửi đề xuất
$x("#r-grid").addEventListener("click", e => {
  if (e.target.closest("#openSubmit")) openSubmitForm();

  const del = e.target.closest("[data-adel]");
  if (del) deleteCatalogMovie(del.dataset.adel);

  const yes = e.target.closest("[data-subapprove]");
  if (yes) reviewSubmission(yes.dataset.subapprove, true);

  const no = e.target.closest("[data-subreject]");
  if (no) reviewSubmission(no.dataset.subreject, false);
});

// Nối với showLib hiện có
const _showLibNew = showLib;
showLib = function (tab = "fav") {
  if (tab === "submit") return showSubmitTab();
  if (tab === "review") return showReviewTab();
  return _showLibNew(tab);
};

// ---------- Nạp phim đã được duyệt từ máy chủ ----------

async function loadCatalog() {
  if (!RF || !RF.cloud || !await ensureFB()) return;

  try {
    const { S, db } = FB;
    const snap = await S.getDocs(
      S.query(S.collection(db, "catalog"), S.limit(300))
    );

    let n = 0;

    snap.docs.forEach(d => {
      const v = d.data();

      if (!v.title || MOVIES.some(m =>
        m.title === v.title && m.year == v.year
      )) return;

      const m = {
        ...v,
        yt: ytId(v.yt),
        trailer: ytId(v.trailer),
        teaser: ytId(v.teaser),
        type: String(v.type || "le").trim(),
        fromCatalog: d.id
      };

      delete m.at;
      MOVIES.push(m);
      n++;
    });

    if (n) rebuildHome();

  } catch (e) {
    console.warn("Không tải được phim từ máy chủ:", e.code || e);
  }
}

const waitCloud = setInterval(() => {
  if (RF && RF.cloud) {
    clearInterval(waitCloud);
    loadCatalog();
  }
}, 600);

setTimeout(() => clearInterval(waitCloud), 30000);


// ---------- Nối vào các chức năng có sẵn ----------
const _om3 = openMovie;
openMovie = function (i, k) {
  const a = String(MOVIES[i].age || "");
  if (/^18/.test(a)) { let ok = false; try { ok = sessionStorage.getItem("rf_18") === "1"; } catch { } if (!ok) { if (!confirm("Phim này dành cho người từ 18 tuổi trở lên. Bạn xác nhận mình đã đủ 18 tuổi?")) return; try { sessionStorage.setItem("rf_18", "1"); } catch { } } }
  _om3(i, k); setHash(); drawSimilar(); drawResume();
  if (a) $x("#m-meta").insertAdjacentHTML("afterbegin", '<span class="age">' + esc(a) + "</span>");
};
const _or = window.RFX.onRender;
window.RFX.onRender = function () {
  _or();
  drawContinue();
};
document.addEventListener("click", e => {
  const g = s => e.target.closest(s);
  if (g("[data-rnd]")) return randomMovie();
  if (g("#shareBtn")) return share();
  if (g("#brokenBtn")) return reportBroken();
  if (g("#resumeGo")) { const t = $x("#resume")._t || 0; ytCmd("seekTo", [t, true]); setTimeout(() => ytCmd("seekTo", [t, true]), 1500); $x("#resume").hidden = true; return; }
  if (g("#resumeNo")) { $x("#resume").hidden = true; return; }
  const s = g("[data-sim]"); if (s) { const i = +s.dataset.sim, k = s.dataset.k; $x("#modal").close(); openMovie(i, k); $x("#modal").scrollTop = 0; }
});
rebuildHome(); openFromHash();

// ----- Nút "Dùng thử với tư cách khách" -----
const acctBody = $x("#acctBody");

if (acctBody) {
  const addGuestButton = () => {
    const b = $x("#acctBody");

    if (!b || !RF || !RF.cloud || RF.cu) return;
    if (b.querySelector("#guestBtn")) return;
    if (!b.querySelector("#fIn, #fUp")) return;

    b.insertAdjacentHTML(
      "beforeend",
      '<button type="button" class="chip2" id="guestBtn" style="margin-top:12px">Dùng thử với tư cách khách</button>'
    );
  };

  new MutationObserver(addGuestButton).observe(acctBody, {
    childList: true,
    subtree: true
  });

  addGuestButton();
}

document.addEventListener("click", async e => {
  const btn = e.target.closest("#guestBtn");
  if (!btn) return;

  const say = m => (typeof toast === "function" ? toast : alert)(m);

  btn.disabled = true;

  try {
    await RF.cloud.loginGuest();
    const dlg = $x("#acctDlg");
    if (dlg) dlg.close();
    say("Bạn đang dùng tài khoản khách. Hãy đăng ký để giữ dữ liệu lâu dài.");
  } catch (x) {
    say(x.message || "Bạn không thể đăng nhập bằng tài khoản khách.");
    btn.disabled = false;
  }
});
