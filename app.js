/**
 * ============================================================================
 * POETRY PIXEL — APP LOGIC (Swiss Editorial Gallery Portfolio)
 * Reads works from window.PORTFOLIO_CONFIG (portfolio-data.js).
 * Renders 5 discipline sections: kinetic divider + intro spread + flush mosaic.
 * ============================================================================
 */

(() => {
  const CONFIG = window.PORTFOLIO_CONFIG;
  if (!CONFIG) return;

  /* ---------------------------------------------------------------------------
   * 0. BILINGUAL DICTIONARY (TH / EN) — display headings stay Swiss English
   * ------------------------------------------------------------------------- */
  const I18N = {
    th: {
      "hero.caption": "งานกราฟิก โมชัน และตัดต่อวิดีโอ — คัดสรรผลงานจริง",

      "sec.01.desc": "ภาพสินค้า แบนเนอร์ แบรนด์ดิ้ง และกราฟิกคุมโทนแบรนด์",
      "sec.01.campaignsLabel": "(01a) ผลงานออกแบบแอดล่าสุด — คลินิก · อสังหาฯ · เกษตร & โซลาร์",
      "sec.01.cAll": "ทั้งหมด",
      "sec.01.cClinic": "คลินิก",
      "sec.01.cRealEstate": "อสังหาฯ",
      "sec.01.cAgriSolar": "เกษตร & โซลาร์",
      "sec.01.overviewLabel": "(01b) ภาพรวมบริการออกแบบกราฟิก",
      "sec.01.boardsLabel": "(01c) ผลงานกราฟิกเพิ่มเติม — แบรนด์ดิ้ง โฆษณา & อินโฟกราฟิก",
      "sec.01.bAll": "ทั้งหมด",
      "sec.01.bBrand": "Branding & Packaging",
      "sec.01.bAds": "Ads & Key Visual",
      "sec.01.bInfo": "Clinic & Infographic",
      "sec.02.desc": "คลิปคลินิก รีวิวเคส และคอนเทนต์ความรู้สุขภาพ",
      "sec.02.archiveLabel": "(02b) คลังงานคลินิกเพิ่มเติม",
      "sec.03.desc": "ตัดต่อโฆษณา มิวสิกวิดีโอ และสารคดี",
      "sec.03.fAll": "ทั้งหมด",
      "sec.03.fCommercial": "โฆษณา",
      "sec.03.fFilm": "หนัง & MV",
      "sec.04.desc": "ตัดต่อคลิปแนวตั้งสำหรับ Reels, TikTok และ Shorts",
      "sec.04.tiktokLabel": "(04b) คลัง TikTok",
      "sec.04.archiveLabel": "(04b) คลังงาน Short Content & TikTok ลูกค้า",
      "archive.all": "ทั้งหมด",
      "archive.reels": "คลิปสั้นลูกค้า",
      "archive.tiktok": "TikTok",
      "archive.showMore": "+ ดูคลังผลงานทั้งหมด",
      "archive.showLess": "− ย่อรายการ",
      "sec.05.desc": "ภาพนิ่งขยับได้ อินโทร และโมชันประกอบคลิป",
      "sec.05.archiveLabel": "(05b) คลังงาน Motion ลูกค้า",

      "sec.less": "− ย่อลง",
      "toast.copyLink": "คัดลอกลิงก์แล้ว",
    },
    en: {
      "hero.caption": "Selected graphic, motion, and video works — scroll to explore.",

      "sec.01.desc": "Product visuals, branding, ad key visuals, and infographics.",
      "sec.01.campaignsLabel": "(01a) Latest Campaign Ads — Clinic · Real Estate · Agri & Solar",
      "sec.01.cAll": "All",
      "sec.01.cClinic": "Clinic",
      "sec.01.cRealEstate": "Real Estate",
      "sec.01.cAgriSolar": "Agri & Solar",
      "sec.01.overviewLabel": "(01b) Graphic Design Service Showcase",
      "sec.01.boardsLabel": "(01c) Selected Team Boards — Branding, Ads & Infographics",
      "sec.01.bAll": "All",
      "sec.01.bBrand": "Branding & Packaging",
      "sec.01.bAds": "Ads & Key Visual",
      "sec.01.bInfo": "Clinic & Infographic",
      "sec.02.desc": "Clinic edits, case reviews, and health content.",
      "sec.02.archiveLabel": "(02b) Clinic Reel Archive",
      "sec.03.desc": "Brand commercials, music videos, and documentaries.",
      "sec.03.fAll": "All",
      "sec.03.fCommercial": "Commercial",
      "sec.03.fFilm": "Film & MV",
      "sec.04.desc": "Vertical edits for Reels, TikTok, and Shorts.",
      "sec.04.tiktokLabel": "(04b) TikTok Archive",
      "sec.04.archiveLabel": "(04b) Client Production & TikTok Archive",
      "archive.all": "All",
      "archive.reels": "Client Reels",
      "archive.tiktok": "TikTok",
      "archive.showMore": "+ Expand archive",
      "archive.showLess": "− Collapse archive",
      "sec.05.desc": "Motion graphics, intros, and moving visuals.",
      "sec.05.archiveLabel": "(05b) Client Motion Archive",

      "sec.less": "− Show fewer",
      "toast.copyLink": "Link copied",
    },
  };

  let currentLang = "th";

  /* ---------------------------------------------------------------------------
   * 1. SECTION DEFINITIONS — Graphic -> Clinic -> Commercial -> Short -> Motion
   * ------------------------------------------------------------------------- */
  const SECTIONS = [
    { id: "s01", num: "01", title: "Graphic Design.", titleLines: ["Graphic", "Design."], mainCats: ["graphics"], widget: "peek" },
    { id: "s02", num: "02", title: "Clinic Reels.", titleLines: ["Clinic", "Reels."], mainCats: ["clinic"], widget: "spread" },
    { id: "s03", num: "03", title: "Commercial & Film.", titleLines: ["Commercial", "& Film."], mainCats: ["commercial", "film"], widget: "cinema" },
    { id: "s04", num: "04", title: "Short Content.", titleLines: ["Short", "Content."], mainCats: ["shortform"], tiktok: true, widget: "stack" },
    { id: "s05", num: "05", title: "Motion Graphic.", titleLines: ["Motion", "Graphic."], mainCats: ["motion"], widget: "motion" },
  ];

  const showAllButtons = [];

  /* ---------------------------------------------------------------------------
   * 2. SMALL HELPERS
   * ------------------------------------------------------------------------- */
  function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text != null) e.textContent = text;
    return e;
  }

  function pad(i) {
    return String(i + 1).padStart(2, "0");
  }

  function extractYouTubeId(url) {
    try {
      const parsed = new URL(url);
      if (parsed.hostname.includes("youtu.be")) return parsed.pathname.slice(1).split("/")[0];
      if (parsed.pathname.startsWith("/shorts/")) return parsed.pathname.split("/")[2];
      return parsed.searchParams.get("v");
    } catch {
      return null;
    }
  }

  function extractDriveId(url) {
    const idParam = url.match(/[?&]id=([-\w]{20,})/);
    if (idParam) return idParam[1];
    const fileMatch = url.match(/\/d\/([-\w]{20,})/);
    if (fileMatch) return fileMatch[1];
    const fallback = url.match(/[-\w]{25,}/);
    return fallback ? fallback[0] : null;
  }

  function normalizeItem(raw, cat, index) {
    const obj = typeof raw === "string" ? { url: raw } : { ...raw };
    const url = obj.url || "";
    let platform = "web";
    let platformLabel = "Project";
    let mediaType = obj.type || cat.defaultType || "video";
    let aspect = obj.aspect || cat.defaultAspect || "16:9";
    let poster = obj.poster || "";
    let isAnimated = Boolean(poster && /\.webp(\?.*)?$/i.test(url));
    let thumb = poster || obj.thumb || "";
    let embedUrl = "";

    if (/\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i.test(url) || /drive\.google\.com\/thumbnail/.test(url) || /lh3\.googleusercontent/.test(url)) {
      mediaType = "image";
      platform = "image";
      platformLabel = isAnimated ? "Motion" : "Graphic";
      thumb = poster || obj.thumb || url;
      if (!obj.aspect) aspect = "1:1";
    } else if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) {
      mediaType = "video";
      platform = "video";
      platformLabel = obj.tag || "HD Video";
      thumb = poster || obj.thumb || "";
    } else if (/youtu\.be|youtube\.com/.test(url)) {
      const id = extractYouTubeId(url);
      const isShorts = /\/shorts\//.test(url);
      platform = isShorts ? "shorts" : "youtube";
      platformLabel = isShorts ? "YT Shorts" : "YouTube";
      if (isShorts && !obj.aspect) aspect = "9:16";
      thumb = obj.thumb || (id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : "");
      embedUrl = id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : "";
    } else if (/drive\.google\.com/.test(url)) {
      const id = extractDriveId(url);
      platform = "drive";
      platformLabel = "Drive";
      thumb = obj.thumb || (id ? `https://drive.google.com/thumbnail?id=${id}&sz=w900` : "");
      embedUrl = id ? `https://drive.google.com/file/d/${id}/preview` : "";
    } else if (/tiktok\.com/.test(url)) {
      platform = "tiktok";
      platformLabel = "TikTok";
      aspect = "9:16";
    }

    const num = String(index + 1).padStart(2, "0");
    const defaultTitle = mediaType === "image" ? `Visual Design #${num}` : `${obj.tag || cat.labelEn || "Project"} #${num}`;

    return {
      url,
      title: obj.title || defaultTitle,
      tag: obj.tag || cat.labelEn || "Project",
      category: cat.id,
      platform,
      platformLabel,
      mediaType,
      aspect,
      thumb,
      poster,
      isAnimated,
      archive: Boolean(obj.archive),
      curated: Boolean(obj.curated),
      campaign: Boolean(obj.campaign),
      series: obj.series || "",
      board: Boolean(obj.board),
      group: obj.group || "",
      layout: obj.layout || "",
      embedUrl,
    };
  }

  function catItems(ids) {
    const out = [];
    (CONFIG.categories || []).forEach((cat) => {
      if (!ids.includes(cat.id)) return;
      (cat.items || []).forEach((raw, i) => out.push(normalizeItem(raw, cat, i)));
    });
    return out;
  }

  function withList(list) {
    list.forEach((it) => { it._list = list; });
    return list;
  }

  function buildLists(section) {
    const lists = { main: withList(catItems(section.mainCats)) };
    if (section.tiktok) lists.tiktok = withList(catItems(["tiktok"]));
    return lists;
  }

  function cursorFor(item) {
    if (item.platform === "tiktok") return "OPEN";
    if (item.mediaType === "image") return "VIEW";
    return "PLAY";
  }

  function imageSrcFor(item, size) {
    const id = extractDriveId(item.url);
    if (id && (/drive\.google\.com/.test(item.url) || /lh3\.googleusercontent/.test(item.url))) {
      return `https://lh3.googleusercontent.com/d/${id}=w${size}`;
    }
    return item.url;
  }

  /* ---------------------------------------------------------------------------
   * 3. MEDIA / TILE PRIMITIVES (with Swiss paper fallback)
   * ------------------------------------------------------------------------- */
  function paperTileEl(item, index, cta) {
    const p = el("span", "paper-tile");
    const idxText =
      typeof index === "number"
        ? `(${String(index + 1).padStart(2, "0")})`
        : index
          ? `(${index})`
          : "";
    p.appendChild(el("span", "paper-index", idxText));
    p.appendChild(el("span", "paper-label", item.title || ""));
    p.appendChild(el("span", "paper-cta", cta));
    return p;
  }

  function veilEl(item) {
    const v = el("span", "tile-veil");
    v.appendChild(el("span", "tile-icon", item.mediaType === "image" ? "+" : "▶"));
    if ((item.board || item.campaign) && item.title) {
      const meta = el("span", "board-hover-meta");
      if (item.tag) meta.appendChild(el("span", "board-hover-tag", item.tag));
      meta.appendChild(el("span", "board-hover-title", item.title));
      v.appendChild(meta);
    }
    return v;
  }

  function wireImgFallback(img, item, indexLabel, container) {
    let retried = false;
    const ytId = /youtu\.be|youtube\.com/.test(item.url) ? extractYouTubeId(item.url) : null;

    // YouTube returns a 120x90 gray placeholder when maxresdefault doesn't exist — swap to sharper hqdefault
    if (ytId) {
      img.addEventListener("load", () => {
        if (!retried && img.naturalWidth <= 120 && /maxresdefault/.test(img.src)) {
          retried = true;
          img.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
        }
      });
    }

    img.addEventListener("error", () => {
      if (img.dataset.dead) return;
      if (!retried && ytId) {
        retried = true;
        img.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
        return;
      }
      if (!retried && /drive\.google\.com/.test(item.url)) {
        const id = extractDriveId(item.url);
        if (id) {
          retried = true;
          img.src = `https://lh3.googleusercontent.com/d/${id}=w900`;
          return;
        }
      }
      img.dataset.dead = "1";
      img.remove();
      container.appendChild(paperTileEl(item, indexLabel, item.mediaType === "image" ? "VIEW ↗" : "PLAY ↗"));
    });
  }

  function mountImageTile(container, item, indexLabel, autoplay = false) {
    const img = document.createElement("img");
    img.className = "tile-img";
    img.alt = item.title || "";
    img.loading = "lazy";
    img.decoding = "async";
    const initialSrc = autoplay && item.isAnimated ? item.url : item.thumb;
    if (initialSrc) img.src = initialSrc;
    container.appendChild(img);
    wireImgFallback(img, item, indexLabel, container);
  }

  function setCardMedia(container, item, indexLabel) {
    container.querySelectorAll(".tile-img, .paper-tile, .tile-veil").forEach((n) => n.remove());
    if (item.platform === "tiktok") {
      container.appendChild(paperTileEl(item, indexLabel, "OPEN ↗"));
      return;
    }
    container.appendChild(veilEl(item));
    mountImageTile(container, item, indexLabel);
  }

  function syncFrontAnimation(cards, deck, activeIdx) {
    cards.forEach((c, i) => {
      const item = deck[i];
      if (!item || !item.isAnimated) return;
      const img = c.querySelector(".tile-img");
      if (!img) return;
      const targetSrc = i === activeIdx ? item.url : item.poster;
      if (targetSrc && img.getAttribute("src") !== targetSrc) {
        img.src = targetSrc;
      }
      c.classList.toggle("is-playing", i === activeIdx);
    });
  }

  function bindHoverToPlay(targetEl, item) {
    if (!item || !item.isAnimated) return;
    targetEl.classList.add("is-motion-tile");
    const pill = el("span", "motion-pill");
    const dot = el("span", "motion-dot");
    const pillLabel = el("span", "motion-pill-text", item.aspect === "9:16" ? "REEL" : "MOTION");
    pill.append(dot, pillLabel);
    targetEl.appendChild(pill);

    const startPlay = () => {
      const img = targetEl.querySelector(".tile-img");
      if (img && img.getAttribute("src") !== item.url) img.src = item.url;
      targetEl.classList.add("is-playing");
      pillLabel.textContent = "PLAYING";
    };
    const stopPlay = () => {
      const img = targetEl.querySelector(".tile-img");
      if (img && item.poster && img.getAttribute("src") !== item.poster) img.src = item.poster;
      targetEl.classList.remove("is-playing");
      pillLabel.textContent = item.aspect === "9:16" ? "REEL" : "MOTION";
    };

    targetEl.addEventListener("pointerenter", startPlay);
    targetEl.addEventListener("focus", startPlay);
    targetEl.addEventListener("pointerleave", stopPlay);
    targetEl.addEventListener("blur", stopPlay);
  }

  function tile(item, index, opts = {}) {
    const t = el("button", "media-tile");
    t.type = "button";
    if (item.curated) t.classList.add("is-curated");
    if (item.campaign) t.classList.add("is-campaign");
    if (item.board) t.classList.add("is-board");
    if (item.layout === "strip") t.classList.add("is-board-strip");
    if (opts.aspectOverride) t.style.aspectRatio = opts.aspectOverride;
    else if (opts.aspect !== false) t.style.aspectRatio = (item.aspect || "16:9").replace(":", " / ");
    t.setAttribute("aria-label", item.title || "Project");
    t.dataset.cursor = cursorFor(item);
    if (item.platform === "tiktok") {
      t.appendChild(paperTileEl(item, index, "OPEN ↗"));
    } else {
      const autoplayMotion = item.isAnimated && item.category === "motion";
      t.appendChild(veilEl(item));
      mountImageTile(t, item, index, autoplayMotion);
      if (!autoplayMotion) bindHoverToPlay(t, item);
    }
    t.addEventListener("click", () => openFromTile(item));
    return t;
  }

  function row(cols, tiles) {
    const r = el("div", `flush-grid flush-row row-${cols}`);
    tiles.forEach((t) => r.appendChild(t));
    return r;
  }

  function showAllButton(i18nKey, total) {
    const btn = el("button", "show-all");
    btn.type = "button";
    btn.dataset.i18nKey = i18nKey;
    btn.dataset.total = String(total);
    btn.dataset.expanded = "0";
    return btn;
  }

  function refreshShowAll(btn) {
    const expanded = btn.dataset.expanded === "1";
    const total = btn.dataset.total;
    const more = I18N[currentLang][btn.dataset.i18nKey] || "";
    const less = I18N[currentLang]["sec.less"] || "";
    btn.textContent = expanded ? less : `${more} (${total})`;
  }

  function makeToggle(moreEl, btn) {
    btn.addEventListener("click", () => {
      const open = moreEl.classList.toggle("open");
      btn.dataset.expanded = open ? "1" : "0";
      refreshShowAll(btn);
    });
  }

  /* ---------------------------------------------------------------------------
   * 4. INTRO WIDGETS
   * ------------------------------------------------------------------------- */
  function introLeft(section) {
    const left = el("div", "intro-left");
    left.appendChild(el("span", "intro-index", `(${section.num})`));
    const title = el("h3", "intro-title");
    title.appendChild(el("span", "", section.titleLines[0]));
    title.appendChild(el("span", "", section.titleLines[1]));
    left.appendChild(title);
    const copy = el("p", "intro-paragraph");
    copy.dataset.i18n = `sec.${section.num}.desc`;
    left.appendChild(copy);
    return left;
  }

  function deckControls(section, total) {
    const ctrl = el("div", "deck-controls");
    const prev = el("button", "deck-btn", section.widget === "peek" ? "↑" : "←");
    const counter = el("span", "deck-counter", `01 / ${String(total).padStart(2, "0")}`);
    const next = el("button", "deck-btn", section.widget === "peek" ? "↓" : "→");
    prev.type = "button";
    next.type = "button";
    ctrl.append(prev, counter, next);
    return {
      ctrl,
      prev,
      next,
      setCounter(n) { counter.textContent = `${String(n + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`; },
    };
  }

  function buildFilter(section, onChange) {
    const filter = el("div", "filter");
    const defs = [
      { key: "all", i18n: `sec.${section.num}.fAll` },
      { key: "commercial", i18n: `sec.${section.num}.fCommercial` },
      { key: "film", i18n: `sec.${section.num}.fFilm` },
    ];
    const buttons = [];
    defs.forEach((d, i) => {
      if (i > 0) filter.appendChild(el("span", "filter-sep", "·"));
      const b = el("button", "filter-btn" + (i === 0 ? " active" : ""));
      b.type = "button";
      b.dataset.filterKey = d.key;
      b.dataset.i18n = d.i18n;
      buttons.push(b);
      filter.appendChild(b);
    });
    buttons.forEach((b) =>
      b.addEventListener("click", () => {
        buttons.forEach((x) => x.classList.toggle("active", x === b));
        onChange(b.dataset.filterKey);
      })
    );
    return { filter };
  }

  /* Viewport-aware calm auto-cycle helper (pauses on hover & off-screen) */
  function attachAutoCycle(targetEl, onTick, intervalMs = 3400) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return { reset() {} };
    }
    let timer = null;
    let inView = false;
    let paused = false;

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      stop();
      if (!inView || paused) return;
      timer = setInterval(() => {
        if (!document.hidden && inView && !paused) onTick();
      }, intervalMs);
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          inView = en.isIntersecting;
          if (inView) start();
          else stop();
        });
      },
      { threshold: 0.35 }
    );
    io.observe(targetEl);

    targetEl.addEventListener("mouseenter", () => { paused = true; stop(); });
    targetEl.addEventListener("mouseleave", () => { paused = false; start(); });
    targetEl.addEventListener("focusin", () => { paused = true; stop(); });
    targetEl.addEventListener("focusout", () => { paused = false; start(); });

    return {
      reset() {
        if (inView && !paused) start();
      },
    };
  }

  function buildStack(deck, onFrontChange) {
    const wrap = el("div", "card-stack");
    const N = deck.length;
    const cards = deck.map((item, di) => {
      const c = el("button", "stack-card");
      c.type = "button";
      c.dataset.cursor = cursorFor(item);
      setCardMedia(c, item, pad(di));
      wrap.appendChild(c);
      return c;
    });

    let front = 0;
    let hasAnimated = false;

    function applySlots() {
      cards.forEach((c, i) => {
        const rel = (i - front + N) % N;
        const prevSlot = c.dataset.slot || "";
        const nextSlot =
          rel === 0 ? "front" :
          rel === 1 ? "mid" :
          rel === 2 ? "back" :
          hasAnimated && rel === N - 1 ? "exit" : "hidden";

        // Teleport silently when recycling off-screen from exit -> hidden (no backward fly-through)
        const teleport = (prevSlot === "exit" && nextSlot === "hidden") || (prevSlot === "hidden" && nextSlot === "exit");
        c.classList.toggle("no-anim", teleport);
        c.classList.toggle("dim-1", nextSlot === "mid");
        c.classList.toggle("dim-2", nextSlot === "back");
        c.dataset.slot = nextSlot;

        if (nextSlot === "front") {
          c.style.transform = "translate3d(-50%, calc(-50% + 24px), 0) scale(1) rotate(0deg)";
          c.style.opacity = "1";
          c.style.zIndex = "6";
          c.style.pointerEvents = "auto";
        } else if (nextSlot === "mid") {
          c.style.transform = "translate3d(-50%, calc(-50% - 18px), 0) scale(0.91) rotate(0deg)";
          c.style.opacity = "1";
          c.style.zIndex = "5";
          c.style.pointerEvents = "auto";
        } else if (nextSlot === "back") {
          c.style.transform = "translate3d(-50%, calc(-50% - 56px), 0) scale(0.82) rotate(0deg)";
          c.style.opacity = "1";
          c.style.zIndex = "4";
          c.style.pointerEvents = "auto";
        } else if (nextSlot === "exit") {
          c.style.transform = "translate3d(-50%, calc(-50% - 148px), 0) scale(1.03) rotate(-1.5deg)";
          c.style.opacity = "0";
          c.style.zIndex = "7";
          c.style.pointerEvents = "none";
        } else {
          c.style.transform = "translate3d(-50%, calc(-50% - 76px), 0) scale(0.76) rotate(0deg)";
          c.style.opacity = "0";
          c.style.zIndex = "1";
          c.style.pointerEvents = "none";
        }

        if (teleport) {
          requestAnimationFrame(() => c.classList.remove("no-anim"));
        }
      });
      syncFrontAnimation(cards, deck, front);
      onFrontChange && onFrontChange(front);
    }

    function setFront(target) {
      hasAnimated = true;
      front = ((target % N) + N) % N;
      applySlots();
    }

    cards.forEach((c, i) => {
      c.addEventListener("click", () => {
        if (i === front) openFromTile(deck[i]);
        else {
          setFront(i);
          auto.reset();
        }
      });
    });

    applySlots();
    const auto = attachAutoCycle(wrap, () => setFront(front + 1), 3200);
    return {
      wrap,
      cycle: (dir) => {
        setFront(front + dir);
        auto.reset();
      },
    };
  }

  function buildSpread(deck, onFrontChange) {
    const wrap = el("div", "spread-deck");
    const N = deck.length;
    const cards = deck.map((item, di) => {
      const c = el("button", "spread-card");
      c.type = "button";
      c.dataset.cursor = cursorFor(item);
      setCardMedia(c, item, pad(di));
      wrap.appendChild(c);
      return c;
    });

    let center = 0;
    function idx(x) { return ((x % N) + N) % N; }

    function applySlots() {
      cards.forEach((c, i) => {
        const rel = (i - center + N) % N;
        const prev = c.dataset.slot || "";
        const next =
          rel === 0 ? "is-center" :
          rel === N - 1 ? "is-left" :
          rel === 1 ? "is-right" :
          rel === N - 2 ? "is-exit-left" :
          rel === 2 ? "is-stage-right" : "is-hidden";
        const teleport =
          (prev === "is-exit-left" && (next === "is-hidden" || next === "is-stage-right")) ||
          ((prev === "is-hidden" || prev === "is-stage-right") && next === "is-exit-left");
        c.className = `spread-card ${next}${teleport ? " no-anim" : ""}`;
        c.dataset.slot = next;
        if (teleport) requestAnimationFrame(() => c.classList.remove("no-anim"));
      });
      onFrontChange && onFrontChange(center);
    }

    cards.forEach((c, i) => {
      c.addEventListener("click", () => {
        if (i === center) openFromTile(deck[i]);
        else {
          center = i;
          applySlots();
          auto.reset();
        }
      });
    });

    applySlots();
    const auto = attachAutoCycle(wrap, () => {
      center = idx(center + 1);
      applySlots();
    }, 3500);

    return {
      wrap,
      cycle: (dir) => {
        center = idx(center + dir);
        applySlots();
        auto.reset();
      },
    };
  }

  function buildCinema(list) {
    const wrap = el("div", "cinema-frame");
    const back = el("div", "cinema-sheet cinema-sheet--back");
    const mid = el("div", "cinema-sheet cinema-sheet--mid");
    const front = el("div", "cinema-sheet cinema-sheet--front");
    const media = el("div", "cinema-media");
    const play = el("div", "cinema-play", "▶");
    front.appendChild(media);
    front.appendChild(play);
    wrap.append(back, mid, front);
    wrap.dataset.cursor = "PLAY";

    let items = list.slice(0, 6);
    let cur = 0;
    let activeSlide = null;

    function showSlide(item, animate) {
      const slide = el("div", "cinema-slide");
      setCardMedia(slide, item, pad(cur));

      if (animate && activeSlide) {
        const outgoing = activeSlide;
        outgoing.classList.remove("is-entering");
        outgoing.classList.add("is-leaving");
        slide.classList.add("is-entering");
        media.appendChild(slide);
        setTimeout(() => outgoing.remove(), 860);
      } else {
        media.innerHTML = "";
        media.appendChild(slide);
      }
      activeSlide = slide;
    }

    showSlide(items[0], false);

    const auto = attachAutoCycle(wrap, () => {
      if (items.length <= 1) return;
      cur = (cur + 1) % items.length;
      showSlide(items[cur], true);
    }, 3800);

    wrap.addEventListener("click", () => openFromTile(items[cur]));

    return {
      wrap,
      setList(nextList) {
        items = (nextList && nextList.length ? nextList : list).slice(0, 6);
        cur = 0;
        showSlide(items[0], true);
        auto.reset();
      },
    };
  }

  function buildMotion(deck, onFrontChange) {
    const wrap = el("div", "motion-deck");
    const N = deck.length;
    const cards = deck.map((item, di) => {
      const c = el("button", "motion-card");
      c.type = "button";
      c.dataset.cursor = cursorFor(item);
      setCardMedia(c, item, pad(di));
      wrap.appendChild(c);
      return c;
    });

    let center = 0;
    function idx(x) { return ((x % N) + N) % N; }

    function applySlots() {
      cards.forEach((c, i) => {
        const rel = (i - center + N) % N;
        const prev = c.dataset.slot || "";
        const next =
          rel === 0 ? "is-center" :
          rel === N - 1 ? "is-left" :
          rel === 1 ? "is-right" :
          rel === N - 2 ? "is-exit-left" :
          rel === 2 ? "is-stage-right" : "is-hidden";
        const teleport =
          (prev === "is-exit-left" && (next === "is-hidden" || next === "is-stage-right")) ||
          ((prev === "is-hidden" || prev === "is-stage-right") && next === "is-exit-left");
        c.className = `motion-card ${next}${teleport ? " no-anim" : ""}`;
        c.dataset.slot = next;
        if (teleport) requestAnimationFrame(() => c.classList.remove("no-anim"));
      });
      syncFrontAnimation(cards, deck, center);
      onFrontChange && onFrontChange(center);
    }

    cards.forEach((c, i) => {
      c.addEventListener("click", () => {
        if (i === center) openFromTile(deck[i]);
        else {
          center = i;
          applySlots();
          auto.reset();
        }
      });
    });

    if (window.matchMedia("(pointer: fine)").matches) {
      wrap.addEventListener("mousemove", (e) => {
        const r = wrap.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) / r.width;
        const dy = (e.clientY - r.top - r.height / 2) / r.height;
        cards.forEach((c, i) => {
          const isCenter = i === center;
          const multX = isCenter ? -10 : 16;
          const multY = isCenter ? -8 : 12;
          c.style.setProperty("--px", `${(dx * multX).toFixed(1)}px`);
          c.style.setProperty("--py", `${(dy * multY).toFixed(1)}px`);
        });
      });
      wrap.addEventListener("mouseleave", () => {
        cards.forEach((c) => {
          c.style.removeProperty("--px");
          c.style.removeProperty("--py");
        });
      });
    }

    applySlots();
    const auto = attachAutoCycle(wrap, () => {
      center = idx(center + 1);
      applySlots();
    }, 3600);

    return {
      wrap,
      cycle: (dir) => {
        center = idx(center + dir);
        applySlots();
        auto.reset();
      },
    };
  }

  function buildPeek(deck, onFrontChange) {
    const wrap = el("div", "peek-wrap");
    const stage = el("div", "peek");
    const N = deck.length;
    const cards = deck.map((item, di) => {
      const c = el("button", "peek-card");
      c.type = "button";
      c.dataset.cursor = cursorFor(item);
      setCardMedia(c, item, pad(di));
      stage.appendChild(c);
      return c;
    });

    const maskTop = el("div", "peek-mask-top");
    const maskBottom = el("div", "peek-mask-bottom");
    stage.append(maskTop, maskBottom);

    const arrows = el("div", "peek-arrows");
    const up = el("button", "peek-arrow", "↑");
    const down = el("button", "peek-arrow", "↓");
    up.type = "button";
    down.type = "button";
    arrows.append(up, down);
    wrap.append(stage, arrows);

    let cur = 0;
    function idx(x) { return ((x % N) + N) % N; }

    function applySlots() {
      cards.forEach((c, i) => {
        const rel = (i - cur + N) % N;
        const prev = c.dataset.slot || "";
        const next =
          rel === 0 ? "is-center" :
          rel === N - 1 ? "is-top" :
          rel === 1 ? "is-bottom" :
          rel === N - 2 ? "is-exit-top" :
          rel === 2 ? "is-stage-bottom" : "is-hidden";
        const teleport =
          (prev === "is-exit-top" && (next === "is-hidden" || next === "is-stage-bottom")) ||
          ((prev === "is-hidden" || prev === "is-stage-bottom") && next === "is-exit-top");
        c.className = `peek-card ${next}${teleport ? " no-anim" : ""}`;
        c.dataset.slot = next;
        if (teleport) requestAnimationFrame(() => c.classList.remove("no-anim"));
      });
      onFrontChange && onFrontChange(cur);
    }

    function move(dir) {
      cur = idx(cur + dir);
      applySlots();
      auto.reset();
    }

    cards.forEach((c, i) => {
      c.addEventListener("click", () => {
        if (i === cur) openFromTile(deck[i]);
        else {
          cur = i;
          applySlots();
          auto.reset();
        }
      });
    });

    up.addEventListener("click", () => move(-1));
    down.addEventListener("click", () => move(1));

    applySlots();
    const auto = attachAutoCycle(wrap, () => {
      cur = idx(cur + 1);
      applySlots();
    }, 3400);

    return { wrap, cycle: move };
  }

  function buildIntro(section, lists, onCommercialFilter) {
    const intro = el("div", "intro spread");
    const left = introLeft(section);
    const right = el("div", "intro-right");

    if (section.widget === "cinema") {
      const cinema = buildCinema(lists.main);
      right.appendChild(cinema.wrap);
      const filter = buildFilter(section, (key) => {
        const filtered =
          key === "all"
            ? lists.main
            : lists.main.filter((it) => it.category === key);
        cinema.setList(filtered);
        onCommercialFilter && onCommercialFilter(key);
      });
      left.appendChild(filter.filter);
    } else {
      let deck;
      if (section.widget === "stack") {
        // Feature the 4 latest client TVC/Reels + 2 flagship reels
        deck = [
          lists.main[0], // CORNER MOBILE Brand TVC
          lists.main[1], // CORNER GO Launch TVC
          lists.main[2], // CORNER MOBILE iPhone Duo (P'First)
          lists.main[3], // CORNER GO P'Gun Campaign
          lists.main[9], // SUMI GRILL Crafted
          lists.main[4], // Authentic Flavors
        ].filter(Boolean);
      } else if (section.widget === "peek") {
        // Showcase 6 newest 1:1 studio campaign ads interleaved across brands + 2 signature covers
        const squareCampaigns = lists.main.filter((it) => it.campaign && it.aspect === "1:1");
        const orderedPeek = [
          squareCampaigns[0], // LUMIÈRE 01
          squareCampaigns[2], // AURELLE 01
          squareCampaigns[4], // TAWAN SOLAR 01
          squareCampaigns[1], // LUMIÈRE 02
          squareCampaigns[3], // AURELLE 02
          squareCampaigns[5], // TAWAN SOLAR 02
        ].filter(Boolean);
        const signature = lists.main.filter((it) => !it.campaign && !it.board);
        const extras = [signature[0], signature[6]].filter(Boolean);
        deck = [...orderedPeek, ...extras];
      } else if (section.widget === "motion") {
        // Top 6 diverse flagship Motion Graphics (only center card animates)
        deck = [
          lists.main[0],  // LUMÈA Botanical
          lists.main[6],  // Brand Opener
          lists.main[7],  // Product Spec HUD
          lists.main[8],  // UI Micro-Motion
          lists.main[4],  // Swiss Kinetic Type
          lists.main[10], // Clinical Glass
        ].filter(Boolean);
      } else {
        deck = lists.main.slice(0, Math.min(6, lists.main.length));
      }
      const ctrl = deckControls(section, deck.length);
      let widget;
      if (section.widget === "stack") widget = buildStack(deck, (n) => ctrl.setCounter(n));
      else if (section.widget === "spread") widget = buildSpread(deck, (n) => ctrl.setCounter(n));
      else if (section.widget === "motion") widget = buildMotion(deck, (n) => ctrl.setCounter(n));
      else widget = buildPeek(deck, (n) => ctrl.setCounter(n));
      ctrl.prev.addEventListener("click", () => widget.cycle(-1));
      ctrl.next.addEventListener("click", () => widget.cycle(1));
      right.appendChild(widget.wrap);
      left.appendChild(ctrl.ctrl);
    }

    left.classList.add("reveal");
    right.classList.add("reveal");
    intro.append(left, right);
    return intro;
  }

  /* ---------------------------------------------------------------------------
   * 5. GALLERY BUILDERS — Show ALL works directly in flowing Behance rhythm (zero hidden!)
   * ------------------------------------------------------------------------- */
  function appendRhythmicRows(container, items, pattern, tileOpts = {}) {
    let cursor = 0;
    let p = 0;
    while (cursor < items.length) {
      const remaining = items.length - cursor;
      let count = pattern[p % pattern.length];
      if (remaining < count) count = remaining;
      // Avoid lonely 1-item tail row by balancing with previous or using exact count
      const slice = items.slice(cursor, cursor + count);
      container.appendChild(row(count, slice.map((it, i) => tile(it, cursor + i, tileOpts))));
      cursor += count;
      p++;
    }
  }

  const archiveToggles = [];

  function refreshArchiveToggle(btn) {
    const expanded = btn.dataset.expanded === "1";
    const remaining = btn.dataset.remaining || "";
    const moreText = I18N[currentLang]["archive.showMore"] || "+ Expand";
    const lessText = I18N[currentLang]["archive.showLess"] || "− Collapse";
    btn.textContent = expanded ? lessText : `${moreText} (+${remaining})`;
  }

  function buildArchiveIndex(items, opts = {}) {
    const wrap = el("div", "archive-wrap");
    if (!items.length) return wrap;

    const head = el("div", "archive-head");
    const label = el("div", "group-label");
    label.dataset.i18n = opts.labelKey;
    head.appendChild(label);

    let activeTab = "all";
    let expanded = false;
    const initialVisible = opts.initialVisible || 6;

    const listEl = el("div", "archive-list");
    let toggleBtn = null;

    function filteredItems() {
      if (!opts.tabs || activeTab === "all") return items;
      if (activeTab === "tiktok") return items.filter((it) => it.platform === "tiktok");
      return items.filter((it) => it.platform !== "tiktok");
    }

    function renderRows() {
      listEl.innerHTML = "";
      const visibleList = filteredItems();
      const lightboxGroup = withList(visibleList.filter((it) => it.platform !== "tiktok"));

      visibleList.forEach((item, idx) => {
        const btn = el("button", "archive-row");
        btn.type = "button";
        btn.dataset.cursor = cursorFor(item);
        if (!expanded && idx >= initialVisible) btn.classList.add("is-hidden");

        btn.appendChild(el("span", "archive-idx", String(idx + 1).padStart(2, "0")));
        btn.appendChild(el("span", "archive-title", item.title || "Project"));
        btn.appendChild(el("span", "archive-tag", item.tag || ""));
        btn.appendChild(el("span", "archive-meta", `${item.platformLabel} · ${item.aspect}`));
        btn.appendChild(el("span", "archive-cta", item.platform === "tiktok" ? "OPEN ↗" : "PLAY ↗"));

        btn.addEventListener("click", () => {
          if (item.platform !== "tiktok") item._list = lightboxGroup;
          openFromTile(item);
        });
        listEl.appendChild(btn);
      });

      if (toggleBtn) {
        const extra = visibleList.length - initialVisible;
        if (extra > 0) {
          toggleBtn.style.display = "inline-block";
          toggleBtn.dataset.remaining = String(extra);
          toggleBtn.dataset.expanded = expanded ? "1" : "0";
          refreshArchiveToggle(toggleBtn);
        } else {
          toggleBtn.style.display = "none";
        }
      }
    }

    if (opts.tabs) {
      const tabsEl = el("div", "archive-tabs");
      const tabDefs = [
        { key: "all", i18n: "archive.all" },
        { key: "reels", i18n: "archive.reels" },
        { key: "tiktok", i18n: "archive.tiktok" },
      ];
      const tabBtns = [];
      tabDefs.forEach((td, ti) => {
        const tb = el("button", "archive-tab" + (ti === 0 ? " is-active" : ""));
        tb.type = "button";
        tb.dataset.i18n = td.i18n;
        tb.addEventListener("click", () => {
          activeTab = td.key;
          expanded = false;
          tabBtns.forEach((x) => x.classList.toggle("is-active", x === tb));
          renderRows();
        });
        tabBtns.push(tb);
        tabsEl.appendChild(tb);
      });
      head.appendChild(tabsEl);
    }

    wrap.appendChild(head);
    wrap.appendChild(listEl);

    toggleBtn = el("button", "archive-toggle");
    toggleBtn.type = "button";
    toggleBtn.addEventListener("click", () => {
      expanded = !expanded;
      renderRows();
    });
    archiveToggles.push(toggleBtn);
    wrap.appendChild(toggleBtn);

    renderRows();
    return wrap;
  }

  function buildGalleryShort(section, lists) {
    const g = el("div", "gallery gallery-band");
    const visual = lists.main.filter((it) => !it.archive);
    const archived = lists.main.filter((it) => it.archive);
    withList(visual);

    // 4 latest client TVC/Reels + 8 flagship reels -> 4 + 5 + 3 = 12
    appendRhythmicRows(g, visual, [4, 5, 3]);

    const archivePool = [...archived, ...lists.tiktok];
    if (archivePool.length) {
      g.appendChild(buildArchiveIndex(archivePool, { labelKey: "sec.04.archiveLabel", tabs: true, initialVisible: 6 }));
    }

    return g;
  }

  function buildGalleryClinic(section, lists) {
    const g = el("div", "gallery gallery-band");
    const visual = lists.main.filter((it) => !it.archive);
    const archived = lists.main.filter((it) => it.archive);
    withList(visual);

    // 8 cleanest uniform 9:16 portrait clinic reels -> 5 + 3
    appendRhythmicRows(g, visual, [5, 3]);

    if (archived.length) {
      g.appendChild(buildArchiveIndex(archived, { labelKey: "sec.02.archiveLabel", initialVisible: 7 }));
    }
    return g;
  }

  function populateCommercialGallery(g, main) {
    g.innerHTML = "";
    if (main.length >= 2) {
      const asym = el("div", "flush-grid flush-row cinema-asym");
      main.slice(0, 2).forEach((it, i) => asym.appendChild(tile(it, i, { aspect: false })));
      g.appendChild(asym);
    }
    const rest = main.length >= 2 ? main.slice(2) : main;
    // Show ALL remaining commercial/film items in clean 3-up / 4-up rows (no hidden items!)
    let cursor = 0;
    while (cursor < rest.length) {
      const rem = rest.length - cursor;
      const count = rem === 4 ? 4 : rem === 2 ? 2 : Math.min(3, rem);
      const slice = rest.slice(cursor, cursor + count);
      g.appendChild(row(count, slice.map((it, i) => tile(it, 2 + cursor + i, { aspectOverride: "16 / 9" }))));
      cursor += count;
    }
  }

  function buildGalleryCommercial(section, lists) {
    const g = el("div", "gallery gallery-band");
    populateCommercialGallery(g, lists.main);
    return g;
  }

  function buildGalleryMotion(section, lists) {
    const g = el("div", "gallery gallery-band");
    const visual = lists.main.filter((it) => !it.archive);
    const archived = lists.main.filter((it) => it.archive);
    withList(visual);

    // 12 flagship motion loops + 3 clean 16:9 studio motion videos -> 5 clean 3-up rows
    appendRhythmicRows(g, visual, [3, 3, 3, 3, 3], { aspectOverride: "16 / 9" });

    if (archived.length) {
      g.appendChild(buildArchiveIndex(archived, { labelKey: "sec.05.archiveLabel", initialVisible: 6 }));
    }
    return g;
  }

  function buildGalleryGraphics(section, lists) {
    const g = el("div", "gallery gallery-band");
    const campaigns = lists.main.filter((it) => it.campaign);
    const signature = lists.main.filter((it) => !it.campaign && !it.board);
    const boards = lists.main.filter((it) => it.board);

    // Part (01a): Latest Campaign Ads — 3 brand series (5fr 5fr 4fr equal-height rows: 1:1 + 1:1 + 4:5, zero crop!)
    if (campaigns.length) {
      const cWrap = el("div", "campaigns-wrap");
      const cHead = el("div", "boards-head");
      const cLabel = el("div", "group-label");
      cLabel.dataset.i18n = "sec.01.campaignsLabel";
      cHead.appendChild(cLabel);

      const cTabsEl = el("div", "archive-tabs boards-tabs");
      const cTabDefs = [
        { key: "all", i18n: "sec.01.cAll" },
        { key: "clinic", i18n: "sec.01.cClinic" },
        { key: "realestate", i18n: "sec.01.cRealEstate" },
        { key: "agrisolar", i18n: "sec.01.cAgriSolar" },
      ];
      let activeSeries = "all";
      const cGridEl = el("div", "campaigns-grid");

      function renderCampaigns() {
        cGridEl.innerHTML = "";
        const seriesOrder = ["clinic", "realestate", "agrisolar"];
        const visibleSeries = activeSeries === "all" ? seriesOrder : [activeSeries];
        const orderedAll = [];

        visibleSeries.forEach((sKey) => {
          const group = campaigns.filter((it) => it.series === sKey);
          if (!group.length) return;
          group.forEach((it) => orderedAll.push(it));
          const r = el("div", "flush-grid flush-row row-campaign");
          group.forEach((it, idx) => r.appendChild(tile(it, orderedAll.length - group.length + idx)));
          cGridEl.appendChild(r);
        });
        withList(orderedAll);
      }

      const cTabBtns = [];
      cTabDefs.forEach((td, ti) => {
        const tb = el("button", "archive-tab" + (ti === 0 ? " is-active" : ""));
        tb.type = "button";
        tb.dataset.i18n = td.i18n;
        tb.addEventListener("click", () => {
          activeSeries = td.key;
          cTabBtns.forEach((x) => x.classList.toggle("is-active", x === tb));
          renderCampaigns();
        });
        cTabBtns.push(tb);
        cTabsEl.appendChild(tb);
      });

      cHead.appendChild(cTabsEl);
      cWrap.append(cHead, cGridEl);
      renderCampaigns();
      g.appendChild(cWrap);
    }

    // Part (01b): Cohesive 1:1 signature graphic overview slides -> 4 + 4
    if (signature.length) {
      withList(signature);
      const oWrap = el("div", "overview-wrap");
      const oLabel = el("div", "group-label");
      oLabel.dataset.i18n = "sec.01.overviewLabel";
      oWrap.appendChild(oLabel);
      appendRhythmicRows(oWrap, signature, [4, 4]);
      g.appendChild(oWrap);
    }

    // Part (01c): Curated Team Boards (Branding, Ads & Key Visual, Clinic & Infographic)
    if (boards.length) {
      const wrap = el("div", "boards-wrap");
      const head = el("div", "boards-head");
      const label = el("div", "group-label");
      label.dataset.i18n = "sec.01.boardsLabel";
      head.appendChild(label);

      const tabsEl = el("div", "archive-tabs boards-tabs");
      const tabDefs = [
        { key: "all", i18n: "sec.01.bAll" },
        { key: "brand", i18n: "sec.01.bBrand" },
        { key: "ads", i18n: "sec.01.bAds" },
        { key: "info", i18n: "sec.01.bInfo" },
      ];
      let activeGroup = "all";
      const gridEl = el("div", "boards-grid");

      function renderBoards() {
        gridEl.innerHTML = "";
        const visible = activeGroup === "all" ? boards : boards.filter((b) => b.group === activeGroup);
        const std = visible.filter((b) => b.layout !== "strip");
        const strips = visible.filter((b) => b.layout === "strip");
        withList([...std, ...strips]);

        if (std.length) {
          const stdPattern =
            std.length === 1 ? [1] :
            std.length === 8 ? [2, 3, 3] :
            std.length === 4 || std.length === 2 ? [2, 2] : [3, 3, 3];
          const stdAspect = std.length === 1 ? "3 / 2" : "16 / 10";
          appendRhythmicRows(gridEl, std, stdPattern, { aspectOverride: stdAspect });
        }
        if (strips.length) {
          appendRhythmicRows(gridEl, strips, [2, 2, 2], { aspectOverride: "47 / 20" });
        }
      }

      const tabBtns = [];
      tabDefs.forEach((td, ti) => {
        const tb = el("button", "archive-tab" + (ti === 0 ? " is-active" : ""));
        tb.type = "button";
        tb.dataset.i18n = td.i18n;
        tb.addEventListener("click", () => {
          activeGroup = td.key;
          tabBtns.forEach((x) => x.classList.toggle("is-active", x === tb));
          renderBoards();
        });
        tabBtns.push(tb);
        tabsEl.appendChild(tb);
      });

      head.appendChild(tabsEl);
      wrap.append(head, gridEl);
      renderBoards();
      g.appendChild(wrap);
    }

    return g;
  }

  function buildGallery(section, lists) {
    if (section.widget === "peek") return buildGalleryGraphics(section, lists);
    if (section.widget === "motion") return buildGalleryMotion(section, lists);
    if (section.widget === "stack") return buildGalleryShort(section, lists);
    if (section.widget === "spread") return buildGalleryClinic(section, lists);
    return buildGalleryCommercial(section, lists);
  }

  /* ---------------------------------------------------------------------------
   * 6. SECTION ASSEMBLY
   * ------------------------------------------------------------------------- */
  function buildSection(section) {
    const sec = el("section", "section");
    sec.id = section.id;
    sec.dataset.num = section.num;

    const kinetic = el("div", "kinetic gallery-band");
    kinetic.dataset.kinetic = "";
    const kStar = el("span", "kinetic-star", "✳");
    const kTitle = el("h2", "kinetic-title", section.title);
    const kPlus = el("span", "kinetic-plus", "+");
    kinetic.append(kStar, kTitle, kPlus);
    sec.appendChild(kinetic);

    const lists = buildLists(section);
    const galleryEl = buildGallery(section, lists);
    const onFilter =
      section.widget === "cinema"
        ? (key) => {
            const filtered =
              key === "all"
                ? lists.main
                : lists.main.filter((it) => it.category === key);
            populateCommercialGallery(galleryEl, filtered);
          }
        : null;
    sec.appendChild(buildIntro(section, lists, onFilter));
    sec.appendChild(galleryEl);

    return sec;
  }

  function renderSections() {
    const root = document.getElementById("sections");
    root.innerHTML = "";
    SECTIONS.forEach((section) => root.appendChild(buildSection(section)));
  }

  /* ---------------------------------------------------------------------------
   * 7. CINEMA LIGHTBOX
   * ------------------------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxExternal = document.getElementById("lightboxExternal");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCount = document.getElementById("lightboxCount");
  const lightboxMedia = document.getElementById("lightboxMedia");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let lightboxList = [];
  let lightboxIndex = -1;

  function renderLightbox() {
    const item = lightboxList[lightboxIndex];
    if (!item) return;
    lightboxTitle.textContent = item.title || "Project";
    lightboxCount.textContent = `${String(lightboxIndex + 1).padStart(2, "0")} / ${String(lightboxList.length).padStart(2, "0")}`;
    lightboxExternal.href = item.url || "#";
    lightboxMedia.classList.toggle("is-portrait", item.aspect === "9:16");
    lightboxMedia.innerHTML = "";

    if (item.mediaType === "image") {
      const img = document.createElement("img");
      img.src = imageSrcFor(item, 2000);
      img.alt = item.title || "";
      lightboxMedia.appendChild(img);
    } else if (item.platform === "video") {
      const vid = document.createElement("video");
      vid.controls = true;
      vid.autoplay = true;
      vid.playsInline = true;
      vid.preload = "auto";
      if (item.poster) vid.poster = item.poster;
      const srcEl = document.createElement("source");
      srcEl.src = item.url;
      srcEl.type = "video/mp4";
      vid.appendChild(srcEl);
      lightboxMedia.appendChild(vid);
    } else if (item.embedUrl) {
      const iframe = document.createElement("iframe");
      iframe.src = item.embedUrl;
      iframe.title = item.title || "";
      iframe.setAttribute("allow", "autoplay; fullscreen; picture-in-picture");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      lightboxMedia.appendChild(iframe);
    } else {
      window.open(item.url, "_blank", "noopener,noreferrer");
      closeLightbox();
      return;
    }

    const showNav = lightboxList.length > 1;
    lightboxPrev.style.display = showNav ? "flex" : "none";
    lightboxNext.style.display = showNav ? "flex" : "none";
  }

  function openLightbox(item) {
    const list = item._list || [item];
    lightboxList = list;
    lightboxIndex = Math.max(0, list.indexOf(item));
    renderLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxMedia.querySelectorAll("video").forEach((v) => {
      try { v.pause(); } catch {}
    });
    lightboxMedia.innerHTML = "";
    document.body.style.overflow = "";
  }

  function stepLightbox(dir) {
    if (lightboxList.length <= 1) return;
    lightboxIndex = (lightboxIndex + dir + lightboxList.length) % lightboxList.length;
    renderLightbox();
  }

  function openFromTile(item) {
    if (item.platform === "tiktok") {
      window.open(item.url, "_blank", "noopener,noreferrer");
      return;
    }
    openLightbox(item);
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxBackdrop?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
  lightboxNext?.addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  /* ---------------------------------------------------------------------------
   * 8. LANGUAGE SWITCHER
   * ------------------------------------------------------------------------- */
  const langToggle = document.getElementById("langToggle");

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    langToggle?.querySelectorAll(".lang-opt").forEach((p) => {
      p.classList.toggle("active", p.dataset.lang === lang);
    });
    document.querySelectorAll("[data-i18n]").forEach((elEl) => {
      const value = I18N[lang]?.[elEl.dataset.i18n];
      if (value != null) elEl.textContent = value;
    });
    showAllButtons.forEach(refreshShowAll);
    archiveToggles.forEach(refreshArchiveToggle);
  }

  langToggle?.addEventListener("click", () => {
    applyLanguage(currentLang === "th" ? "en" : "th");
  });

  /* ---------------------------------------------------------------------------
   * 9. HEADER / MENU / DOSSIER / STATIC BINDINGS
   * ------------------------------------------------------------------------- */
  const siteHeader = document.getElementById("siteHeader");
  function onScroll() {
    siteHeader?.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  function closeMobileDrawer() {
    if (!mobileDrawer?.classList.contains("open")) return;
    mobileDrawer.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
  }
  menuToggle?.addEventListener("click", () => {
    const open = mobileDrawer.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
  });
  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileDrawer);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileDrawer();
  });
  document.addEventListener("click", (e) => {
    if (
      mobileDrawer?.classList.contains("open") &&
      !e.target.closest("#mobileDrawer") &&
      !e.target.closest("#menuToggle")
    ) {
      closeMobileDrawer();
    }
  });

  const dossier = document.getElementById("dossier");
  const dossierPop = document.getElementById("dossierPop");
  const dossierNum = document.getElementById("dossierNum");
  dossier?.addEventListener("click", () => {
    const open = dossierPop.classList.toggle("open");
    dossier.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (e) => {
    if (
      dossierPop.classList.contains("open") &&
      !e.target.closest("#dossier") &&
      !e.target.closest("#dossierPop")
    ) {
      dossierPop.classList.remove("open");
      dossier.setAttribute("aria-expanded", "false");
    }
  });

  function buildDossier() {
    const list = el("ul", "dossier-list");
    const entries = [
      { num: "00", label: "Cover", href: "#top" },
      { num: "01", label: "Graphic Design", href: "#s01" },
      { num: "02", label: "Clinic Reels", href: "#s02" },
      { num: "03", label: "Commercial & Film", href: "#s03" },
      { num: "04", label: "Short Content", href: "#s04" },
      { num: "05", label: "Motion Graphic", href: "#s05" },
      { num: "→", label: "Contact", href: "#contact" },
    ];
    entries.forEach((ent) => {
      const a = el("a", "dossier-item");
      a.href = ent.href;
      a.appendChild(el("span", "dossier-item-num", ent.num));
      a.appendChild(el("span", "", ent.label));
      a.addEventListener("click", () => {
        dossierPop.classList.remove("open");
        dossier.setAttribute("aria-expanded", "false");
      });
      list.appendChild(a);
    });
    dossierPop.appendChild(list);
  }

  function observeDossier() {
    const heroEl = document.querySelector(".hero");
    const targets = [
      { el: heroEl, num: "00" },
      { el: document.getElementById("s01"), num: "01" },
      { el: document.getElementById("s02"), num: "02" },
      { el: document.getElementById("s03"), num: "03" },
      { el: document.getElementById("s04"), num: "04" },
      { el: document.getElementById("s05"), num: "05" },
      { el: document.getElementById("contact"), num: "06" },
    ].filter((t) => t.el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const t = targets.find((x) => x.el === en.target);
          if (t && dossierNum) dossierNum.textContent = t.num;
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    targets.forEach((t) => io.observe(t.el));
  }

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  const copyLinkBtn = document.getElementById("copyLinkBtn");
  copyLinkBtn?.addEventListener("click", async () => {
    const url = CONFIG.studio.facebookUrl || window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(I18N[currentLang]["toast.copyLink"]);
  });

  function playShowreel() {
    const url = CONFIG.studio.showreelUrl || "https://youtu.be/7pFDqp_cQQY";
    const id = extractYouTubeId(url);
    openLightbox({
      url,
      title: "Poetry Pixel — Studio Showreel",
      platform: "youtube",
      platformLabel: "Showreel",
      mediaType: "video",
      aspect: "16:9",
      thumb: "",
      embedUrl: id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : "",
      _list: null,
    });
  }
  document.getElementById("watchShowreel")?.addEventListener("click", playShowreel);

  /* ---------------------------------------------------------------------------
   * 10. DEMAND-DRIVEN SPRING CURSOR (ZERO IDLE RAF BURN DURING SCROLL)
   * ------------------------------------------------------------------------- */
  function initCursor() {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cursor = document.getElementById("cursor");
    const cursorLabel = document.getElementById("cursorLabel");
    if (!fine || !cursor) return;

    document.body.classList.add("has-cursor");
    let cx = -100, cy = -100, tx = -100, ty = -100;
    let rafId = null;

    const tick = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - cx) > 0.25 || Math.abs(ty - cy) > 0.25) {
        rafId = requestAnimationFrame(tick);
      } else {
        cx = tx;
        cy = ty;
        cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
        rafId = null;
      }
    };

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (cx < -50) { cx = tx; cy = ty; }
      if (!rafId) rafId = requestAnimationFrame(tick);
    }, { passive: true });

    // Smooth anchor navigation without overriding native trackpad momentum scroll
    document.addEventListener("click", (e) => {
      const a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });

    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest ? e.target.closest("[data-cursor]") : null;
      if (t) {
        cursorLabel.textContent = t.dataset.cursor || "";
        cursor.classList.add("is-pill");
      } else {
        cursor.classList.remove("is-pill");
        cursorLabel.textContent = "";
      }
    });
    document.addEventListener("mouseout", (e) => {
      const next = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest("[data-cursor]") : null;
      if (!next) {
        cursor.classList.remove("is-pill");
        cursorLabel.textContent = "";
      }
    });
  }

  /* ---------------------------------------------------------------------------
   * 11. HERO INLINE VISUAL WINDOW, BKK CLOCK & VELOCITY VERTICAL MOTION BLUR
   * ------------------------------------------------------------------------- */
  function initHeroExtras() {
    // Live Bangkok studio clock (HH:MM)
    const clockEl = document.getElementById("bkkClock");
    if (clockEl) {
      const updateClock = () => {
        try {
          clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Bangkok",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date());
        } catch {
          clockEl.textContent = "12:00";
        }
      };
      updateClock();
      setInterval(updateClock, 30000);
    }

    // Inline cycling artwork window inside Hero headline (cycles Graphic + Motion stills)
    const track = document.getElementById("heroInlineTrack");
    const frameBtn = document.getElementById("heroInlineFrame");
    if (!track || !frameBtn) return;

    const gfx = catItems(["graphics"]);
    const mot = catItems(["motion"]);
    const sht = catItems(["shortform"]);
    const sphereBoard = gfx.find((it) => /the-sphere-campaign/.test(it.url));
    const laysBoard = gfx.find((it) => /lays-stax-keyvisual/.test(it.url));
    const maeAoi = gfx.find((it) => /mae-aoi-signage/.test(it.url));
    const slidesData = [
      { ...mot[0], src: mot[0]?.thumb },         // LUMÈA Botanical Poster (16:9, zero clipped text)
      sphereBoard && { ...sphereBoard, src: sphereBoard.thumb }, // THE SPHERE Campaign Board
      laysBoard && { ...laysBoard, src: laysBoard.thumb },       // LAY'S STAX Key Visual
      maeAoi && { ...maeAoi, src: maeAoi.url },  // Mae Aoi Signage Mockup
      { ...mot[6], src: mot[6]?.thumb },         // BRAND OPENER Poster
      { ...sht[9], src: sht[9]?.thumb },         // SUMI GRILL Poster
    ].filter((it) => it && (it.src || it.thumb));
    if (!slidesData.length) return;

    const imgs = slidesData.map((item, idx) => {
      const img = document.createElement("img");
      img.className = "hero-inline-slide" + (idx === 0 ? " is-active" : "");
      img.src = item.src || item.thumb;
      img.alt = item.title || "Selected work";
      img.decoding = "async";
      track.appendChild(img);
      return img;
    });

    let cur = 0;
    const step = () => {
      const prev = cur;
      cur = (cur + 1) % imgs.length;
      imgs.forEach((im, i) => {
        im.classList.toggle("is-active", i === cur);
        im.classList.toggle("is-prev", i === prev);
      });
    };

    attachAutoCycle(frameBtn, step, 2600);
    frameBtn.addEventListener("click", () => {
      const sec01 = document.getElementById("s01");
      if (sec01) sec01.scrollIntoView({ behavior: "smooth" });
    });
  }

  function initScrollMotionBlur() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Continuous Cinema Rack-Focus: blocks softly unblur as they enter from bottom,
    // stay 100% razor-sharp in the middle sweet spot, and gently soften as they exit top.
    const blocks = Array.from(
      document.querySelectorAll(".kinetic, .intro-left, .flush-row, .group-label, .archive-wrap, .contact-pair")
    );
    blocks.forEach((b) => b.classList.add("focus-block"));

    const visibleSet = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) visibleSet.add(en.target);
          else {
            visibleSet.delete(en.target);
            // Reset off-screen blocks cleanly so returning to them reveals smoothly
            en.target.style.filter = "";
            en.target.style.opacity = "";
            en.target.style.transform = "";
          }
        });
        scheduleUpdate();
      },
      { rootMargin: "160px 0px 160px 0px", threshold: 0 }
    );
    blocks.forEach((b) => io.observe(b));

    let rafId = null;

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function updateFocus() {
      rafId = null;
      const vh = window.innerHeight || 900;
      const enterStart = vh * 1.04; // just entering bottom
      const enterEnd = vh * 0.68;   // fully sharp once 32% up from bottom
      const exitStart = vh * 0.14;  // starts gently softening near top edge
      const exitEnd = -vh * 0.12;   // soft fade as leaving top

      visibleSet.forEach((elNode) => {
        const rect = elNode.getBoundingClientRect();
        // Use element's upper focal band for tall blocks (intro spreads) and center for rows/dividers
        const anchorY = rect.height > vh * 0.45 ? rect.top + Math.min(rect.height * 0.35, 220) : rect.top + rect.height * 0.5;
        const exitAnchorY = rect.bottom;

        let blur = 0;
        let opacity = 1;
        let shiftY = 0;
        let scale = 1;

        if (anchorY > enterEnd) {
          // Entering from bottom -> rack-focus from dreamy blur into sharp focus
          const raw = Math.min(1, Math.max(0, (anchorY - enterEnd) / (enterStart - enterEnd)));
          const p = raw * raw; // smooth progressive unblur
          blur = p * 12;
          opacity = 1 - p * 0.72;
          shiftY = p * 26;
          scale = 1 - p * 0.025;
        } else if (exitAnchorY < exitStart) {
          // Exiting off top edge -> subtle cinema depth-of-field recede
          const raw = Math.min(1, Math.max(0, (exitStart - exitAnchorY) / (exitStart - exitEnd)));
          const p = easeOutCubic(raw);
          blur = p * 7;
          opacity = 1 - p * 0.55;
          shiftY = -p * 12;
          scale = 1 - p * 0.015;
        }

        if (blur < 0.12 && opacity > 0.99) {
          if (elNode.style.filter) elNode.style.filter = "";
          if (elNode.style.opacity) elNode.style.opacity = "";
          if (elNode.style.transform) elNode.style.transform = "";
        } else {
          elNode.style.filter = `blur(${blur.toFixed(2)}px)`;
          elNode.style.opacity = opacity.toFixed(3);
          elNode.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        }
      });
    }

    function scheduleUpdate() {
      if (!rafId) rafId = requestAnimationFrame(updateFocus);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    scheduleUpdate();
  }


  /* ---------------------------------------------------------------------------
   * 11b. SCROLL-SCRUBBED DECK ASSEMBLE — cards start as ONE pile, tilt up and
   *      deal out into their slots (1 -> 3) as the section scrolls into view.
   * ------------------------------------------------------------------------- */
  function initDeckAssemble() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const decks = Array.from(
      document.querySelectorAll(".card-stack, .spread-deck, .motion-deck, .peek, .cinema-frame")
    );
    if (!decks.length) return;

    const state = new Map();
    const visible = new Set();
    let rafId = null;

    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    function targetFor(deck) {
      const host = deck.closest(".intro-right") || deck.parentElement;
      const r = host.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const cy = r.top + r.height / 2;
      // Pile while the deck sits low in the viewport, fully dealt by ~52% height
      return clamp01((vh * 1.0 - cy) / (vh * 0.48));
    }

    function apply(deck, p) {
      const isCinema = deck.classList.contains("cinema-frame");
      const done = p >= 0.999;
      deck.classList.toggle("is-assembling", !done);

      // Whole deck: rises, tilts back to flat, scales up
      if (done) {
        deck.style.transform = "";
      } else {
        const w = easeOutCubic(clamp01(p / 0.75));
        deck.style.transform =
          `perspective(1400px) translate3d(0, ${((1 - w) * 80).toFixed(1)}px, 0) ` +
          `rotateX(${((1 - w) * 16).toFixed(2)}deg) scale(${(0.86 + 0.14 * w).toFixed(4)})`;
      }

      if (isCinema) {
        const f = easeInOutCubic(clamp01((p - 0.2) / 0.8));
        if (done) deck.style.removeProperty("--fan");
        else deck.style.setProperty("--fan", f.toFixed(3));
        return;
      }

      const cards = Array.from(deck.children).filter((n) => /-card\b/.test(n.className));
      if (done) {
        cards.forEach((c) => {
          c.style.removeProperty("--gx");
          c.style.removeProperty("--gy");
        });
        return;
      }

      // Read each card's resting slot offset from the wrap centre (live, so it follows auto-cycle)
      const offs = cards.map((c) => {
        const m = new DOMMatrixReadOnly(getComputedStyle(c).transform);
        return { x: m.m41 + c.offsetWidth / 2, y: m.m42 + c.offsetHeight / 2 };
      });
      const maxD = Math.max(1, ...offs.map((o) => Math.hypot(o.x, o.y)));

      cards.forEach((c, i) => {
        const o = offs[i];
        // Farther cards deal out slightly later -> staggered fan-out
        const delay = 0.22 * (Math.hypot(o.x, o.y) / maxD);
        const local = easeInOutCubic(clamp01((p - 0.15 - delay) / (0.85 - delay)));
        const k = 1 - local;
        c.style.setProperty("--gx", `${(-o.x * k).toFixed(1)}px`);
        c.style.setProperty("--gy", `${(-o.y * k).toFixed(1)}px`);
      });
    }

    function tick() {
      rafId = null;
      let moving = false;
      visible.forEach((deck) => {
        const st = state.get(deck);
        st.target = targetFor(deck);
        const diff = st.target - st.cur;
        // Inertial lerp so wheel steps feel like a continuous glide
        st.cur = Math.abs(diff) < 0.0015 ? st.target : st.cur + diff * 0.12;
        if (st.cur !== st.target) moving = true;
        if (st.cur !== st.applied) {
          apply(deck, st.cur);
          st.applied = st.cur;
        }
      });
      if (moving) schedule();
    }

    function schedule() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    decks.forEach((deck) => {
      deck.classList.add("deck-assemble");
      const t = targetFor(deck);
      state.set(deck, { cur: t, target: t, applied: t });
      apply(deck, t);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) visible.add(en.target);
          else visible.delete(en.target);
        });
        schedule();
      },
      { rootMargin: "200px 0px 200px 0px", threshold: 0 }
    );
    decks.forEach((d) => io.observe(d));

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
  }


  /* ---------------------------------------------------------------------------
   * 12. OBSERVERS & BOOT
   * ------------------------------------------------------------------------- */
  function observeKinetic() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );
    document.querySelectorAll("[data-kinetic]").forEach((n) => io.observe(n));
  }

  function observeReveal() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
  }

  renderSections();
  buildDossier();
  initHeroExtras();
  observeKinetic();
  observeReveal();
  observeDossier();
  initScrollMotionBlur();
  initDeckAssemble();
  applyLanguage("th");
  initCursor();
  onScroll();
})();
