// =====================================================================
//  extras.js  –  Tính năng thêm (chạy cùng index.html, không cần sửa nhiều file)
//  Gồm: chế độ sáng/tối · tên tiếng Việt · thể loại 2 dòng · đếm phim ở chân trang ·
//       15 ảnh mẫu · lịch sử xem · danh sách phim riêng · tải về · bình luận
//       (sửa, trả lời, báo cáo, chống spam, bảng kiểm duyệt cho admin)
// =====================================================================
const V = "10.12.2";                      // phải trùng phiên bản trong cloud.js
const RF = window.RF;                     // cầu nối do index.html tạo ra
if (!RF) console.warn("extras.js: thiếu dòng window.RF trong index.html, hãy dán lại theo hướng dẫn.");
const $x = s => document.querySelector(s);

// ---------- CSS ----------
document.head.insertAdjacentHTML("beforeend", `<style id="rf-x">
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
  return h.replace(/<div class="cap"><b>([^<]*)<\/b><span>[^<]*<\/span><\/div>\s*<\/div>\s*<\/button>/,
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
  if (!RF || !$x("#modal").open) return;
  const t = $x('#tabs .tab[aria-selected="true"]'), kind = t ? t.dataset.tab : "full", key = movieKey(MOVIES[cur]), d = RF.data();
  d.hist = d.hist || []; const now = Date.now();
  if (d.hist[0] && d.hist[0].k === key && d.hist[0].t === kind && now - d.hist[0].at < 30 * 60 * 1000) return;  // cùng video trong 30 phút chỉ tính một lần
  d.hist.unshift({ k: key, t: kind, at: now }); d.hist = d.hist.slice(0, 200); RF.save(d);
}
addEventListener("message", e => {
  if (!/(^|\.)youtube(-nocookie)?\.com$/.test(String(e.origin).replace(/^https?:\/\//, ""))) return;
  let d = e.data; try { if (typeof d === "string") d = JSON.parse(d); } catch { return; }
  if (d && d.event === "onStateChange" && d.info === 1) logPlay();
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
  const chips = [["fav", "♥ Yêu thích"], ["seen", "Đã xem"], ["hist", "Lịch sử"], ["lists", "Danh sách"]];
  $x("#r-tools").innerHTML = chips.map(([k, l]) => '<button class="chip2 ' + (k === active ? "on" : "") + '" data-lib="' + k + '">' + l + "</button>").join("");
}
function showHist() {
  resetSearch(); showList("Lịch sử xem", [], ""); libTabs("hist");
  const h = (RF.data().hist || []).filter(x => idxOf(x.k) >= 0);
  $x("#r-grid").innerHTML = h.length ? h.map(x => '<div class="lwrap">' + cardHTML(idxOf(x.k), x.t) + '<span class="meta"><span class="kindtag">' + KN[x.t] + "</span> · " + dAgo(x.at) + "</span></div>").join("")
    + '<div class="lwrap"><button class="chip2" id="clrHist">Xóa lịch sử</button></div>' : '<p class="empty">Chưa có lịch sử. Phim, trailer, teaser bạn bấm phát sẽ hiện ở đây.</p>';
  scrollTo(0, 0);
}
let activeList = null;
function showLists() {
  resetSearch(); showList("Danh sách của tôi", [], ""); libTabs("lists");
  const d = RF.data(), L = d.lists || []; if (!L.find(l => l.id === activeList)) activeList = L[0] ? L[0].id : null;
  const cur2 = L.find(l => l.id === activeList);
  $x("#r-tools").insertAdjacentHTML("beforeend", '<span style="flex-basis:100%"></span>' + L.map(l => '<button class="chip2 ' + (l.id === activeList ? "on" : "") + '" data-lopen="' + l.id + '">' + esc(l.name) + " (" + l.items.length + ")</button>").join("") + '<button class="chip2" id="newList">＋ Tạo danh sách</button>');
  $x("#r-grid").innerHTML = !cur2 ? '<p class="empty">Chưa có danh sách nào. Bấm "＋ Tạo danh sách", hoặc mở một phim rồi bấm "＋ Danh sách".</p>'
    : '<div class="lwrap" style="grid-column:1/-1;display:flex;gap:10px"><button class="linkbtn" id="renList">Đổi tên</button><button class="linkbtn" id="delList">Xóa danh sách</button></div>'
    + (cur2.items.filter(k => idxOf(k) >= 0).map(k => '<div class="lwrap">' + cardHTML(idxOf(k), "full") + '<button class="linkbtn" data-lrm="' + esc(k) + '">Bỏ khỏi danh sách</button></div>').join("") || '<p class="empty">Danh sách trống.</p>');
  scrollTo(0, 0);
}
const _sl = showLib;
showLib = function (tab = "fav") { if (tab === "hist") return showHist(); if (tab === "lists") return showLists(); _sl(tab); libTabs(tab); };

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
    const [{ getApp }, S] = await Promise.all([import("https://www.gstatic.com/firebasejs/" + V + "/firebase-app.js"), import("https://www.gstatic.com/firebasejs/" + V + "/firebase-firestore.js")]);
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
  const { S, db } = FB, u = RF.cu, sample = /^s\d+$/.test(u.avatar), thumb = sample ? "" : await myThumb();
  const b = S.writeBatch(db);
  b.set(S.doc(colRef(key)), { movie: key, uid: u.uid, name: u.name, avatar: sample ? u.avatar : "up", thumb, text, parent: parent || "", reports: 0, at: S.serverTimestamp() });
  b.set(S.doc(db, "limits", u.uid), { last: S.serverTimestamp() });   // dùng để giới hạn tốc độ đăng bình luận
  await b.commit();
}
const perm = (e, m) => new Error(e && e.code === "permission-denied" ? m : "Có lỗi, hãy thử lại.");
const cav = c => '<div class="cav">' + (c.thumb ? '<img src="' + c.thumb + '" alt="">' : RF.av(c.avatar)) + "</div>";

async function renderCmts() {
  const box = $x("#cmts2"); if (!box || !$x("#modal").open) return;
  if (!RF || !RF.cloud) { box.innerHTML = '<h4>Bình luận</h4><p class="note">Bình luận sẽ bật khi trang được kết nối máy chủ (Firebase).</p>'; return; }
  const tok = ++tok2, key = movieKey(MOVIES[cur]), cu = RF.cu;
  const form = !cu ? '<p class="note">Hãy <button type="button" class="linkbtn" id="cLogin">đăng nhập</button> để bình luận.</p>'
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
      const mine = me && c.uid === me, hid = c.reports >= 3 && !mine && !adm;
      if (hid) return '<div class="cmt' + (isReply ? " reply" : "") + '"><p class="cmt-hidden">Bình luận đang chờ admin kiểm duyệt.</p></div>';
      const ok = cu && cu.verified;
      return '<div class="cmt' + (isReply ? " reply" : "") + '" data-cid="' + esc(c.id) + '">' + cav(c) + "<div><b>" + esc(c.name) + '</b> <span class="meta">' + ago(c.at) + (c.edited ? " · đã sửa" : "") + "</span>" + (adm && c.reports ? ' <span class="flag">⚑ ' + c.reports + " báo cáo</span>" : "")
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
  if (all && all.some(c => c.uid === RF.cu.uid && c.text === text)) return "Bạn đã đăng đúng nội dung này rồi.";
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
    const c = (cm._all || []).find(x => x.id === rp.dataset.report); const reason = (prompt("Lý do báo cáo (ví dụ: spam, quảng cáo, xúc phạm, spoil):", "Spam") || "").trim().slice(0, 100); if (!reason) return;
    try {
      const { S, db } = FB, u = RF.cu, b = S.writeBatch(db);
      b.set(S.doc(db, "reports", c.id + "__" + u.uid), { movie: key, cid: c.id, uid: u.uid, tuid: c.uid, cname: c.name, reason, text: c.text.slice(0, 200), at: S.serverTimestamp(), status: "open" });
      b.update(S.doc(colRef(key), c.id), { reports: S.increment(1) }); await b.commit(); say("Đã gửi báo cáo cho admin. Cảm ơn bạn!"); renderCmts();
    }
    catch (x) { say(perm(x, "Bạn đã báo cáo bình luận này rồi, hoặc email chưa xác minh.").message); }
  }
});

// ----- Bảng kiểm duyệt cho admin -----
document.body.insertAdjacentHTML("beforeend", '<dialog id="modDlg" aria-label="Kiểm duyệt"><button class="close" id="modX" aria-label="Đóng">×</button><h3>Báo cáo chờ xử lý</h3><div id="modBody"></div></dialog>');
$x("#bell").closest(".bellwrap").insertAdjacentHTML("beforebegin", '<button class="chip2" id="modBtn" type="button" hidden>Kiểm duyệt</button>');
$x("#modX").addEventListener("click", () => $x("#modDlg").close());
async function drawMod() {
  const body = $x("#modBody"); body.innerHTML = '<p class="note">Đang tải…</p>';
  try {
    if (!await ensureFB()) throw 0; const { S, db } = FB;
    const snap = await S.getDocs(S.query(S.collection(db, "reports"), S.where("status", "==", "open"), S.limit(100)));
    const R = snap.docs.map(d => ({ id: d.id, ...d.data(), at: ms(d.data().at) })).sort((a, b) => a.at - b.at);
    body.innerHTML = R.length ? R.map(r => {
      const i = idxOf(r.movie); return '<div class="rep" data-rid="' + esc(r.id) + '"><b>' + esc(i >= 0 ? MOVIES[i].title : r.movie) + "</b> · lý do: " + esc(r.reason) + " · " + ago(r.at) + "<p>“" + esc(r.text) + "” — " + esc(r.cname) + "</p>"
        + '<button class="chip2" data-m="del">Xóa bình luận</button><button class="chip2" data-m="ban">Xóa + cấm người này</button><button class="chip2" data-m="ok">Bỏ qua (bình luận ổn)</button></div>';
    }).join("") : '<p class="note">Không có báo cáo nào. 🎉</p>';
    body._R = R;
  } catch (e) { body.innerHTML = '<p class="note">Không tải được báo cáo (cần đăng nhập bằng Gmail admin đã xác minh).</p>'; }
}
$x("#modBtn").addEventListener("click", () => { $x("#modDlg").showModal(); drawMod(); });
$x("#modBody").addEventListener("click", async e => {
  const b = e.target.closest("[data-m]"); if (!b) return; const rid = b.closest(".rep").dataset.rid, r = $x("#modBody")._R.find(x => x.id === rid), { S, db } = FB;
  try {
    const cref = S.doc(S.collection(db, "movies", enc(r.movie), "comments"), r.cid);
    if (b.dataset.m === "ok") await S.updateDoc(cref, { reports: 0 }).catch(() => { });
    else { await S.deleteDoc(cref); if (b.dataset.m === "ban") await S.setDoc(S.doc(db, "banned", r.tuid), { at: S.serverTimestamp(), by: RF.cu.uid }); }
    await S.updateDoc(S.doc(db, "reports", rid), { status: b.dataset.m === "ok" ? "dismissed" : "removed" }); drawMod();
  } catch (x) { $x("#modBody").insertAdjacentHTML("afterbegin", '<p class="note">Có lỗi: ' + esc(x.code || "") + "</p>"); }
});

// ---------- Cầu nối với index.html ----------
window.RFX = {
  beforePlayerChange,

  onRender() {
    renderCmts();
    $x("#modBtn").hidden = !(RF && RF.cloud && RF.isAdmin());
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
