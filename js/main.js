/* =========================================================
   Jesucristo · La Luz del Mundo — Interactividad
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Almacenamiento seguro (favoritos) ---------- */
  const store = {
    get(key, def) {
      try { return JSON.parse(localStorage.getItem(key)) ?? def; } catch { return def; }
    },
    set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* sin almacenamiento */ }
    }
  };
  let favorites = new Set(store.get("favoritos", []));

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 2200);
  }

  /* ---------- Chispas de luz ---------- */
  function sparks(x, y, n = 18) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      const a = Math.random() * Math.PI * 2;
      const d = 60 + Math.random() * 120;
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.setProperty("--dx", Math.cos(a) * d + "px");
      s.style.setProperty("--dy", Math.sin(a) * d + "px");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1300);
    }
  }

  /* =========================================================
     NAV, progreso y cursor
     ========================================================= */
  const nav = $("#nav");
  const progress = $("#progress");
  const sections = $$("section[id]");

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";

    let current = "";
    sections.forEach(s => { if (y >= s.offsetTop - 200) current = s.id; });
    $$(".nav__links a").forEach(a =>
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + current));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = $("#navToggle");
  const links = $("#navLinks");
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("is-open");
    links.classList.toggle("is-open");
  });
  $$("a", links).forEach(a => a.addEventListener("click", () => {
    toggle.classList.remove("is-open");
    links.classList.remove("is-open");
  }));

  const glow = $("#cursorGlow");
  addEventListener("pointermove", e => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });

  /* =========================================================
     HERO: letras, texto escrito y partículas
     ========================================================= */
  $$(".hero__title span").forEach((s, i) => (s.style.animationDelay = 0.3 + i * 0.08 + "s"));

  (function typewriter() {
    const el = $("#typed");
    let p = 0, c = 0, deleting = false;
    function tick() {
      const phrase = TYPED_PHRASES[p];
      c += deleting ? -1 : 1;
      el.textContent = phrase.slice(0, c);
      let delay = deleting ? 35 : 75;
      if (!deleting && c === phrase.length) { deleting = true; delay = 2000; }
      else if (deleting && c === 0) { deleting = false; p = (p + 1) % TYPED_PHRASES.length; delay = 400; }
      setTimeout(tick, delay);
    }
    setTimeout(tick, 1400);
  })();

  (function particles() {
    const canvas = $("#particles");
    const ctx = canvas.getContext("2d");
    let w, h, dots = [];
    const mouse = { x: -999, y: -999 };

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(140, Math.floor((w * h) / 9000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.4,
        vy: -(Math.random() * 0.35 + 0.08),
        vx: (Math.random() - 0.5) * 0.15,
        a: Math.random() * Math.PI * 2
      }));
    }
    canvas.parentElement.addEventListener("pointermove", e => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    canvas.parentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.a += 0.02;
        d.x += d.vx + Math.sin(d.a) * 0.1;
        d.y += d.vy;
        const dx = d.x - mouse.x, dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) { d.x += dx / dist * 1.4; d.y += dy / dist * 1.4; }
        if (d.y < -5) { d.y = h + 5; d.x = Math.random() * w; }
        if (d.x < -5) d.x = w + 5; if (d.x > w + 5) d.x = -5;

        const alpha = 0.35 + Math.sin(d.a) * 0.3;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 220, 140, ${alpha})`;
        ctx.shadowColor = "rgba(245,199,107,.9)";
        ctx.shadowBlur = 8;
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    addEventListener("resize", resize);
    resize();
    draw();
  })();

  /* =========================================================
     Revelado al hacer scroll
     ========================================================= */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  const observeReveal = el => io.observe(el);
  $$(".reveal").forEach(observeReveal);

  /* =========================================================
     Lectura en voz alta (con resaltado de palabras)
     ========================================================= */
  const synth = window.speechSynthesis;
  function pickVoice() {
    if (!synth) return null;
    const voices = synth.getVoices();
    return voices.find(v => /es[-_](CO|MX|US|419)/i.test(v.lang)) ||
           voices.find(v => /^es/i.test(v.lang)) || null;
  }
  function speak(text, { onWord, onEnd } = {}) {
    if (!synth) { toast("Tu navegador no soporta lectura en voz alta"); return; }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "es-ES";
    const v = pickVoice(); if (v) u.voice = v;
    u.rate = 0.92;
    u.onboundary = e => { if (e.name === "word" || e.name === undefined) onWord?.(e.charIndex); };
    u.onend = () => onEnd?.();
    synth.speak(u);
  }
  if (synth) synth.onvoiceschanged = () => {};

  /* =========================================================
     Tarjetas de versículos
     ========================================================= */
  const grid = $("#versesGrid");

  function renderCards() {
    grid.innerHTML = "";
    VERSES.forEach((v, i) => {
      const card = document.createElement("article");
      card.className = "vcard reveal" + (v.id === "efe6" ? " vcard--featured" : "");
      card.dataset.id = v.id;
      card.dataset.tema = v.tema;
      card.tabIndex = 0;
      card.style.transitionDelay = i * 0.07 + "s";
      card.innerHTML = `
        <div class="vcard__icon">${v.icon}</div>
        <h3 class="vcard__ref">${v.ref}</h3>
        <p class="vcard__short">${v.short}</p>
        <p class="vcard__text">“${v.text}”</p>
        <div class="vcard__foot">
          <span>Leer completo →</span>
          <span class="vcard__fav">${favorites.has(v.id) ? "★" : ""}</span>
        </div>`;
      card.addEventListener("click", () => openModal(v));
      card.addEventListener("keydown", e => { if (e.key === "Enter") openModal(v); });

      // efecto 3D + brillo que sigue al cursor
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");
        const rx = ((y / r.height) - 0.5) * -8;
        const ry = ((x / r.width) - 0.5) * 8;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });

      grid.appendChild(card);
      observeReveal(card);
    });
  }
  renderCards();

  let currentFilter = "todos";
  function applyFilter() {
    $$(".vcard", grid).forEach(c => {
      const show =
        currentFilter === "todos" ||
        (currentFilter === "favoritos" ? favorites.has(c.dataset.id) : c.dataset.tema === currentFilter);
      c.classList.toggle("is-hidden", !show);
    });
    if (currentFilter === "favoritos" && favorites.size === 0) toast("Aún no tienes favoritos ★");
  }
  $("#filters").addEventListener("click", e => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    $$(".chip").forEach(c => c.classList.remove("is-active"));
    btn.classList.add("is-active");
    currentFilter = btn.dataset.filter;
    applyFilter();
  });

  /* =========================================================
     Modal
     ========================================================= */
  const modal = $("#modal");
  let modalVerse = null;
  let lastFocus = null;

  function wrapWords(text, offset = 0) {
    // Devuelve spans con el índice del caracter, para resaltar durante la lectura
    let html = "", idx = 0;
    text.split(/(\s+)/).forEach(part => {
      if (/^\s+$/.test(part) || part === "") html += part;
      else html += `<span class="w" data-i="${offset + idx}">${part}</span>`;
      idx += part.length;
    });
    return html;
  }

  function openModal(v) {
    modalVerse = v;
    lastFocus = document.activeElement;
    $("#modalTema").textContent = v.temaLabel;
    $("#modalRef").textContent = v.ref;

    let html = "", offset = 0;
    if (v.verses) {
      v.verses.forEach(([n, t], i) => {
        html += `<sup>${n}</sup>${wrapWords(t, offset)} `;
        offset += t.length + 1; // +1 por el espacio del join
      });
    } else {
      html = "“" + wrapWords(v.text) + "”";
    }
    $("#modalText").innerHTML = html;
    $("#modalReflection").textContent = v.reflection;
    updateFavBtn();

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => $(".modal__close").focus(), 50);
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    synth?.cancel();
    $$(".w.is-reading").forEach(w => w.classList.remove("is-reading"));
    lastFocus?.focus();
  }

  modal.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal(); });

  $("#modalSpeak").addEventListener("click", () => {
    const words = $$("#modalText .w");
    speak(modalVerse.ref + ". " + modalVerse.text, {
      onWord(charIndex) {
        const i = charIndex - (modalVerse.ref.length + 2);
        words.forEach(w => w.classList.remove("is-reading"));
        let target = null;
        for (const w of words) { if (+w.dataset.i <= i) target = w; else break; }
        target?.classList.add("is-reading");
      },
      onEnd() { words.forEach(w => w.classList.remove("is-reading")); }
    });
  });

  $("#modalCopy").addEventListener("click", async () => {
    const txt = `“${modalVerse.text}” — ${modalVerse.ref} (RV1909)`;
    try {
      await navigator.clipboard.writeText(txt);
      toast("Versículo copiado ✓");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("Versículo copiado ✓"); } catch { toast("No se pudo copiar"); }
      ta.remove();
    }
  });

  function updateFavBtn() {
    $("#modalFav").textContent = favorites.has(modalVerse.id) ? "★ En favoritos" : "☆ Favorito";
  }
  $("#modalFav").addEventListener("click", e => {
    if (favorites.has(modalVerse.id)) {
      favorites.delete(modalVerse.id);
      toast("Quitado de favoritos");
    } else {
      favorites.add(modalVerse.id);
      toast("Guardado en favoritos ★");
      sparks(e.clientX, e.clientY, 14);
    }
    store.set("favoritos", [...favorites]);
    updateFavBtn();
    const star = $(`.vcard[data-id="${modalVerse.id}"] .vcard__fav`);
    if (star) star.textContent = favorites.has(modalVerse.id) ? "★" : "";
    applyFilter();
  });

  /* =========================================================
     Armadura de Dios
     ========================================================= */
  const piecesWrap = $("#armorPieces");
  const detail = $("#armorDetail");
  const bar = $("#armorBar");
  const ring = $(".armor__ring");
  const CIRC = 2 * Math.PI * 54;
  const equipped = new Set();

  ARMOR.forEach(p => {
    const b = document.createElement("button");
    b.className = "piece";
    b.dataset.id = p.id;
    b.innerHTML = `
      <svg viewBox="0 0 48 48" aria-hidden="true">${p.svg}</svg>
      <span><strong>${p.nombre}</strong><small>${p.ref}</small></span>`;
    b.addEventListener("click", e => equip(p, b, e));
    piecesWrap.appendChild(b);
  });

  function setDetail(html) {
    detail.style.animation = "none";
    void detail.offsetWidth; // reinicia la animación
    detail.style.animation = "";
    detail.innerHTML = html;
  }

  function equip(p, btn, e) {
    if (!equipped.has(p.id)) {
      equipped.add(p.id);
      btn.classList.add("is-on");
      sparks(e.clientX, e.clientY, 12);
    }
    setDetail(`
      <h3>${p.nombre}</h3>
      <p>“${p.cita}”</p>
      <p class="meaning">${p.sentido}</p>
      <span class="ref">${p.ref.toUpperCase()}</span>`);
    updateArmor();
  }

  function updateArmor() {
    const n = equipped.size;
    $("#armorCount").textContent = n;
    bar.style.strokeDashoffset = CIRC - (n / ARMOR.length) * CIRC;
    if (n === ARMOR.length && !ring.classList.contains("is-complete")) {
      ring.classList.add("is-complete");
      setTimeout(() => {
        setDetail(`
          <h3>¡Armadura completa!</h3>
          <p>“Orando en todo tiempo con toda deprecación y súplica en el Espíritu…”</p>
          <p class="meaning">Ya estás listo. Y recuerda: la armadura se viste con oración.</p>
          <span class="ref">EFESIOS 6:18</span>`);
        const r = ring.getBoundingClientRect();
        sparks(r.left + r.width / 2, r.top + r.height / 2, 40);
        toast("¡Estás firme en el Señor! ⚔");
      }, 900);
    }
  }
  bar.style.strokeDasharray = CIRC;
  bar.style.strokeDashoffset = CIRC;

  $("#armorReset").addEventListener("click", () => {
    equipped.clear();
    $$(".piece").forEach(p => p.classList.remove("is-on"));
    ring.classList.remove("is-complete");
    updateArmor();
    setDetail(`
      <h3>Fortalécete en el Señor</h3>
      <p>“Por lo demás, hermanos míos, confortaos en el Señor, y en la potencia de su fortaleza.”</p>
      <span class="ref">EFESIOS 6:10</span>`);
  });

  /* =========================================================
     Versículo para hoy
     ========================================================= */
  const todayPool = [
    ...VERSES.filter(v => !v.verses).map(v => ({ text: v.text, ref: v.ref })),
    ...VERSES.find(v => v.verses).verses
      .filter(([n]) => [10, 11, 16].includes(n))
      .map(([n, t]) => ({ text: t, ref: `Efesios 6:${n}` }))
  ];
  let lastToday = -1;
  let todayCurrent = null;

  $("#todayBtn").addEventListener("click", e => {
    let i;
    do { i = Math.floor(Math.random() * todayPool.length); } while (i === lastToday && todayPool.length > 1);
    lastToday = i;
    todayCurrent = todayPool[i];
    const card = $("#todayCard");
    card.classList.remove("is-flipping");
    void card.offsetWidth;
    card.classList.add("is-flipping");
    setTimeout(() => {
      $("#todayText").textContent = `“${todayCurrent.text}”`;
      $("#todayRef").textContent = todayCurrent.ref.toUpperCase();
    }, 400);
    sparks(e.clientX, e.clientY, 10);
  });
  $("#todaySpeak").addEventListener("click", () => {
    if (!todayCurrent) { toast("Primero recibe un versículo"); return; }
    speak(`${todayCurrent.ref}. ${todayCurrent.text}`);
  });

  /* =========================================================
     Reto de memorización
     ========================================================= */
  const select = $("#quizSelect");
  const level = $("#quizLevel");
  const quizText = $("#quizText");
  const result = $("#quizResult");
  const normalize = s => s.toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zñ0-9]/g, "");

  VERSES.forEach(v => {
    const o = document.createElement("option");
    o.value = v.id;
    o.textContent = v.ref;
    select.appendChild(o);
  });

  function buildQuiz() {
    const v = VERSES.find(x => x.id === select.value);
    const text = v.verses ? v.verses.slice(0, 4).map(x => x[1]).join(" ") : v.text;
    const tokens = text.split(/(\s+)/);
    const candidates = tokens
      .map((t, i) => ({ t, i }))
      .filter(({ t }) => normalize(t).length >= 4);
    const ratio = [0.18, 0.32, 0.5][level.value - 1];
    const count = Math.max(1, Math.round(candidates.length * ratio));
    const chosen = new Set(
      candidates.sort(() => Math.random() - 0.5).slice(0, count).map(c => c.i)
    );

    quizText.innerHTML = tokens.map((t, i) => {
      if (!chosen.has(i)) return t;
      const word = t.match(/^([^\wáéíóúñü]*)([\wáéíóúñüÁÉÍÓÚÑÜ]+)(.*)$/i);
      if (!word) return t;
      const [, pre, core, post] = word;
      const width = Math.max(60, core.length * 13) + "px";
      return `${pre}<input class="blank" style="--w:${width}" data-answer="${core}" aria-label="Palabra faltante" autocomplete="off">${post}`;
    }).join("");
    result.textContent = "";
    result.style.color = "";
  }

  $("#quizCheck").addEventListener("click", e => {
    const blanks = $$(".blank", quizText);
    let ok = 0;
    blanks.forEach(b => {
      const good = normalize(b.value) === normalize(b.dataset.answer);
      b.classList.remove("ok", "bad");
      void b.offsetWidth;
      b.classList.add(good ? "ok" : "bad");
      if (good) ok++;
    });
    if (ok === blanks.length) {
      result.textContent = `¡Perfecto! ${ok}/${blanks.length} — Esta palabra ya está en tu corazón 🙌`;
      result.style.color = "#5be39b";
      sparks(e.clientX, e.clientY, 30);
    } else {
      result.textContent = `Llevas ${ok}/${blanks.length}. ¡Sigue intentando, tú puedes!`;
      result.style.color = "var(--gold)";
    }
  });
  quizText.addEventListener("keydown", e => {
    if (e.key === "Enter") $("#quizCheck").click();
  });
  $("#quizNew").addEventListener("click", buildQuiz);
  select.addEventListener("change", buildQuiz);
  level.addEventListener("input", buildQuiz);
  buildQuiz();
})();
