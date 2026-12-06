// 共通の描画処理(基本的に編集不要)
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// 動画のURL・サムネイルURLを作る(YouTube / ニコニコ / その他)
function videoUrl(w) {
  if (w.youtube) return `https://www.youtube.com/watch?v=${w.youtube}`;
  if (w.nico) return `https://www.nicovideo.jp/watch/${w.nico}`;
  return w.link || "";
}
function thumbUrl(w) {
  if (w.thumb) return w.thumb;
  if (w.youtube) return `https://i.ytimg.com/vi/${w.youtube}/hqdefault.jpg`;
  // ニコニコは外部からサムネを取れないので img/works/sm○○.jpg を置いておく
  if (w.nico) return `img/works/${w.nico}.jpg`;
  return "";
}
function placeholder(label) {
  return `<div class="ph"><span>${esc(label)}</span></div>`;
}
// 画像が読めなかったらプレースホルダーに差し替え
window.thumbFail = (img) => { img.outerHTML = placeholder(img.alt); };
function thumb(w) {
  const src = thumbUrl(w);
  return src ? `<img src="${esc(src)}" alt="${esc(w.title)}" loading="lazy" onerror="thumbFail(this)">` : placeholder(w.title);
}
function platform(w) {
  return w.youtube ? "YouTube" : w.nico ? "ニコニコ" : "";
}

// 非公開ページに直接アクセスされたらトップへ
if (SITE.pages[document.body.dataset.page] === false) location.replace("index.html");

// ヘッダー・フッター(全ページ共通)
function renderChrome() {
  const page = document.body.dataset.page;
  const h = $("#site-header");
  if (h) {
    // そのページに依頼欄があればページ内へ、なければトップの依頼欄へ
    const base = $("#request") ? "" : "index.html";
    h.innerHTML = `
      <a class="logo" href="index.html">${esc(SITE.en)}</a>
      <nav>
        <a href="works.html">Works</a>
        <a href="${base}#request">Request</a>
        <a href="${base}#contact">Contact</a>
      </nav>`;
  }
  const f = $("#site-footer");
  if (f) {
    const cur = (p) => (page === p ? 'aria-current="page"' : "");
    const extras = [
      { key: "music", label: "Music", sub: "自作曲" },
      { key: "photo", label: "Photo", sub: "写真" },
      { key: "recipe", label: "Recipe", sub: "レシピ" },
    ].filter((x) => SITE.pages[x.key]);
    const more = extras.length ? `
      <div class="more">
        <p class="more-label">もっと知りたい方へ</p>
        <div class="more-links">
          ${extras.map((x) => `<a href="${x.key}.html" ${cur(x.key)}>${x.label}<small>${x.sub}</small></a>`).join("")}
        </div>
      </div>` : "";
    const shops = (SITE.shops || []).length ? `
      <div class="shops">${SITE.shops.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}<small>${esc(s.sub)}</small></a>`).join("")}</div>` : "";
    f.innerHTML = `${more}${shops}
      <div class="sns">${SITE.sns.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("")}</div>
      <p class="copy">© ${new Date().getFullYear()} ${esc(SITE.name)}</p>`;
  }
}

// 実績カード1枚分
function workCard(w) {
  const url = videoUrl(w);
  const inner = `
    <div class="thumb">${thumb(w)}${url ? '<span class="play">▶</span>' : ""}</div>
    <div class="meta">
      <h3>${esc(w.title)}</h3>
      <p class="sub">${esc(w.sub)}</p>
    </div>`;
  return url
    ? `<a class="work" href="${esc(url)}" target="_blank" rel="noopener" ${embedAttr(w)}>${inner}</a>`
    : `<div class="work">${inner}</div>`;
}

// ---- サイト内再生(ポップアップ)----
// YouTube / ニコニコの作品はクリックするとページ上で再生する
function embedAttr(w) {
  if (w.youtube) return `data-yt="${esc(w.youtube)}" data-title="${esc(w.title)}"`;
  if (w.nico) return `data-nico="${esc(w.nico)}" data-title="${esc(w.title)}"`;
  return "";
}
function openPlayer(a) {
  const yt = a.dataset.yt, nico = a.dataset.nico;
  const src = yt
    ? `https://www.youtube.com/embed/${yt}?autoplay=1&rel=0`
    : `https://embed.nicovideo.jp/watch/${nico}?autoplay=1`;
  const m = document.createElement("div");
  m.className = "player";
  m.innerHTML = `
    <div class="player-box" role="dialog" aria-modal="true" aria-label="${esc(a.dataset.title)}">
      <button type="button" class="player-close" aria-label="閉じる">×</button>
      <div class="player-frame"><iframe src="${src}" title="${esc(a.dataset.title)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe></div>
      <div class="player-foot">
        <span>${esc(a.dataset.title)}</span>
        <a href="${esc(a.href)}" target="_blank" rel="noopener">${yt ? "YouTube" : "ニコニコ"}で見る ↗</a>
      </div>
    </div>`;
  const close = () => { m.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  m.addEventListener("click", (e) => { if (e.target === m || e.target.closest(".player-close")) close(); });
  document.addEventListener("keydown", onKey);
  document.body.appendChild(m);
  document.body.style.overflow = "hidden";
  m.querySelector(".player-close").focus();
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a.work[data-yt], a.work[data-nico]");
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; // Ctrlクリックなどは通常どおり別タブ
  e.preventDefault();
  openPlayer(a);
});

// トップのPick Up:最新の自作曲1本+残りを新しい順に
function pickupWorks() {
  const own = WORKS.find((w) => w.cat === "自作曲");
  const rest = WORKS.filter((w) => w !== own);
  return (own ? [own, ...rest] : rest).slice(0, PICKUP_COUNT);
}

// Worksページ:全件+絞り込み
let currentCat = "すべて";
function renderAllWorks() {
  const list = WORKS.filter((w) => currentCat === "すべて" || w.cat === currentCat);
  $("#all-works").innerHTML = list.map(workCard).join("");
  document.querySelectorAll("#works-filter button").forEach((b) => b.classList.toggle("on", b.dataset.cat === currentCat));
}
function renderWorksPage() {
  if (!$("#all-works")) return;
  $("#works-count").textContent = "これまでに制作したMV";
  $("#works-filter").innerHTML = CATEGORIES.map((c) => `<button type="button" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  $("#works-filter").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    currentCat = b.dataset.cat;
    renderAllWorks();
  });
  renderAllWorks();
}

function renderHome() {
  const hero = $("#hero");
  if (!hero) return;
  const initial = esc(SITE.en.charAt(0));
  hero.innerHTML = `
    <div class="icon"><img src="${esc(SITE.icon)}" alt="" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${initial}'}))"></div>
    <h1>${esc(SITE.name)}<span>${esc(SITE.en)}</span></h1>
    <p class="catch">${esc(SITE.catch)}</p>
    <p class="role">${esc(SITE.role)}</p>
    <a class="btn" href="#request">ご依頼について</a>`;

  // Pick Up
  $("#works-list").innerHTML = pickupWorks().map(workCard).join("");
  $("#works-more").textContent = "すべての実績を見る";

  $("#about-text").innerHTML = SITE.profile.map((p) => `<p>${esc(p)}</p>`).join("");
}

// ご依頼・お問い合わせ(トップとWorksページの両方で使う)
function renderRequest() {
  if (!$("#plans")) return;
  // 料金
  $("#plans").innerHTML = PLANS.map((p) => {
    const ex = p.example && WORKS.find((w) => w.title === p.example);
    const exLink = ex ? `<a class="ex" href="${esc(videoUrl(ex))}" target="_blank" rel="noopener">参考:${esc(ex.title)} →</a>` : "";
    return `
    <div class="plan">
      <div><h3>${esc(p.name)}</h3><p>${esc(p.note)}</p>${exLink}</div>
      <p class="price">${esc(p.price)}</p>
    </div>`;
  }).join("");

  const card = (b, extra = "") => `
    <div class="req-card">
      <h3>${esc(b.title)}</h3>
      <ul>${b.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${b.note ? `<p class="req-note">${esc(b.note)}</p>` : ""}
    </div>`;
  $("#plans").insertAdjacentHTML("afterend", `
    <ul class="points">${PLAN_POINTS.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <div class="req-grid">${card(MATERIALS)}${card(CAN_DO)}</div>
    <h3 class="notes-title">注意事項</h3>`);

  // カメラ演出の説明
  const c = CAMERA_EXPLAIN;
  $("#camera").hidden = !c.show;
  if (c.show) $("#camera").innerHTML = `
    <h3>${esc(c.title)}</h3>
    ${c.text.map((t) => `<p>${esc(t)}</p>`).join("")}
    <div class="figs">${c.figures.map((f) => `
      <figure>${f.image ? `<img src="${esc(f.image)}" alt="${esc(f.caption)}" loading="lazy">` : `<div class="ph"><span>図を準備中</span></div>`}
        <figcaption>${esc(f.caption)}</figcaption></figure>`).join("")}
    </div>
    <p class="cam-note">${esc(c.note)}</p>`;

  $("#request-notes").innerHTML = REQUEST_NOTES.map((n) => `<li>${esc(n)}</li>`).join("");
  if (!$("#contact-body")) return;

  $("#contact-body").innerHTML = `
    <p>ご依頼は、依頼フォームからお送りください。<br>3日以内にご返信いたします(返信がない場合は、お手数ですが再度ご連絡ください)。</p>
    <a class="btn btn-lg" href="${esc(SITE.form)}" target="_blank" rel="noopener">依頼フォームから申し込む</a>
    <p class="contact-sub">ご相談のみ・ちょっとしたご質問は、XのDMやメールでお気軽にどうぞ。</p>
    <div class="contact-btns">
      <a class="btn ghost" href="${esc(SITE.dm)}" target="_blank" rel="noopener">XでDMする</a>
      <a class="btn ghost" href="mailto:${esc(SITE.mail)}">メールで連絡</a>
    </div>`;
}

function renderMusic() {
  const el = $("#music-list");
  if (!el) return;
  $("#music-count").textContent = `自作曲 全${MUSIC.length}曲`;
  el.innerHTML = MUSIC.map((m) => {
    const url = videoUrl(m);
    const tag = url ? "a" : "div";
    const info = [m.vocal, m.year].filter(Boolean).join(" ・ ");
    return `<${tag} class="work" ${url ? `href="${esc(url)}" target="_blank" rel="noopener" ${embedAttr(m)}` : ""}>
      <div class="thumb">${thumb(m)}${url ? '<span class="play">▶</span>' : ""}</div>
      <div class="meta"><h3>${esc(m.title)}</h3><p class="sub">${esc(info)}</p></div>
    </${tag}>`;
  }).join("");
}

function renderPhoto() {
  const el = $("#photo-list");
  if (!el) return;
  el.innerHTML = PHOTOS.map((p) => `
    <figure>${p.src ? `<img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy">` : placeholder(p.caption)}
      <figcaption>${esc(p.caption)}</figcaption></figure>`).join("");
}

function renderRecipe() {
  const el = $("#recipe-list");
  if (!el) return;
  el.innerHTML = RECIPES.map((r) => `
    <details class="recipe">
      <summary><span>${esc(r.title)}</span><small>${esc(r.time)}</small></summary>
      ${r.img ? `<img src="${esc(r.img)}" alt="" loading="lazy">` : ""}
      <h4>材料</h4><ul>${r.ingredients.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      <h4>作り方</h4><ol>${r.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
    </details>`).join("");
}

renderChrome();
renderHome();
renderWorksPage();
renderRequest();
renderMusic();
renderPhoto();
renderRecipe();
