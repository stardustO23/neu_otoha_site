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
  if (w.nico) { const n = w.nico.replace(/^sm/, ""); return `https://nicovideo.cdn.nimg.jp/thumbnails/${n}/${n}`; }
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

// ヘッダー・フッター(全ページ共通)
function renderChrome() {
  const page = document.body.dataset.page;
  const h = $("#site-header");
  if (h) {
    h.innerHTML = `
      <a class="logo" href="index.html">${esc(SITE.en)}</a>
      <nav>
        <a href="works.html">Works</a>
        <a href="index.html#request">Request</a>
        <a href="index.html#contact">Contact</a>
      </nav>`;
  }
  const f = $("#site-footer");
  if (f) {
    const cur = (p) => (page === p ? 'aria-current="page"' : "");
    f.innerHTML = `
      <div class="more">
        <p class="more-label">もっと知りたい方へ</p>
        <div class="more-links">
          <a href="music.html" ${cur("music")}>Music<small>自作曲</small></a>
          <a href="photo.html" ${cur("photo")}>Photo<small>写真</small></a>
          <a href="recipe.html" ${cur("recipe")}>Recipe<small>レシピ</small></a>
        </div>
      </div>
      <div class="sns">${SITE.sns.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("")}</div>
      <p class="copy">© ${new Date().getFullYear()} ${esc(SITE.name)}</p>`;
  }
}

// 実績カード1枚分
function workCard(w) {
  const url = videoUrl(w);
  const tags = [w.cat, w.role, platform(w)].filter(Boolean);
  const inner = `
    <div class="thumb">${thumb(w)}${url ? '<span class="play">▶</span>' : ""}</div>
    <div class="meta">
      <h3>${esc(w.title)}</h3>
      <p class="sub">${esc(w.sub)}</p>
      <p class="tags">${tags.map((t) => `<span>${esc(t)}</span>`).join("")}</p>
    </div>`;
  return url
    ? `<a class="work" href="${esc(url)}" target="_blank" rel="noopener">${inner}</a>`
    : `<div class="work">${inner}</div>`;
}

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
  $("#works-count").textContent = `MV制作実績 全${WORKS.length}件`;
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
    <p class="role">MV制作 / After Effects ・ 制作実績 ${WORKS.length}件</p>
    <a class="btn" href="#request">ご依頼について</a>`;

  // Pick Up
  $("#works-list").innerHTML = pickupWorks().map(workCard).join("");
  $("#works-more").textContent = `すべての実績を見る(${WORKS.length}件)`;

  $("#about-text").innerHTML = SITE.profile.map((p) => `<p>${esc(p)}</p>`).join("");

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

  // カメラ演出の説明
  const c = CAMERA_EXPLAIN;
  $("#camera").innerHTML = `
    <h3>${esc(c.title)}</h3>
    ${c.text.map((t) => `<p>${esc(t)}</p>`).join("")}
    <div class="figs">${c.figures.map((f) => `
      <figure>${f.image ? `<img src="${esc(f.image)}" alt="${esc(f.caption)}" loading="lazy">` : `<div class="ph"><span>図を準備中</span></div>`}
        <figcaption>${esc(f.caption)}</figcaption></figure>`).join("")}
    </div>
    <p class="cam-note">${esc(c.note)}</p>`;

  $("#request-notes").innerHTML = REQUEST_NOTES.map((n) => `<li>${esc(n)}</li>`).join("");

  $("#contact-body").innerHTML = `
    <p>ご依頼・ご相談はX(旧Twitter)のDMが一番早く返信できます。</p>
    <div class="contact-btns">
      <a class="btn" href="${esc(SITE.dm)}" target="_blank" rel="noopener">XでDMする</a>
      <a class="btn ghost" href="mailto:${esc(SITE.mail)}">メールで連絡</a>
    </div>`;
}

function renderMusic() {
  const el = $("#music-list");
  if (!el) return;
  el.innerHTML = MUSIC.map((m) => {
    const url = videoUrl(m);
    const tag = url ? "a" : "div";
    const info = [m.vocal, m.year].filter(Boolean).join(" ・ ");
    return `<${tag} class="song" ${url ? `href="${esc(url)}" target="_blank" rel="noopener"` : ""}>
      <div class="thumb">${thumb(m)}</div>
      <div><h3>${esc(m.title)}</h3><p class="sub">${esc(info)}</p>${m.note ? `<p>${esc(m.note)}</p>` : ""}</div>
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
renderMusic();
renderPhoto();
renderRecipe();
