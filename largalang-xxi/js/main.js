/* LARGALANG XXI — site behaviour. Content lives in js/data.js. */
(function () {
  "use strict";
  const D = window.SITE_DATA;
  const $ = (sel, root = document) => root.querySelector(sel);

  // Escape text before inserting into HTML (data may come from the committee).
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    flag: '<path d="M4 22V3"/><path d="M4 4h12l-2 4 2 4H4"/>',
    medkit: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M12 11v5M9.5 13.5h5"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h1V4z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-1V4z"/>',
    tent: '<path d="M3 20L12 4l9 16z"/><path d="M12 20v-7"/>',
    rope: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    megaphone: '<path d="M3 10v4h4l9 5V5L7 10z"/><path d="M19 9a4 4 0 0 1 0 6"/>',
    group: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M15 20a5 5 0 0 1 6-4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    camera: '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3z"/>'
  };
  const icon = (name) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.target}</svg>`;

  const fmtDate = (iso) => {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00+07:00");
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
  };
  const todayJakarta = () => new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));

  /* ---------- Categories ---------- */
  function renderCategories() {
    const grid = $("#cat-grid");
    if (!grid) return;
    grid.innerHTML = D.categories.map((c, i) => `
      <button class="cat-card reveal" type="button" data-cat="${esc(c.id)}" aria-haspopup="dialog">
        <div class="cat-icon">${icon(c.icon)}</div>
        <div class="cat-num">MATA LOMBA ${String(i + 1).padStart(2, "0")}</div>
        <span class="cat-name">${esc(c.name)}</span>
        <span class="cat-more">Lihat detail →</span>
      </button>`).join("");

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-card");
      if (!btn) return;
      const cat = D.categories.find((c) => c.id === btn.dataset.cat);
      if (cat) openCategory(cat, btn);
    });
  }

  let lastFocus = null;
  function openCategory(cat, trigger) {
    lastFocus = trigger;
    const notice = "akan diumumkan panitia";
    const modal = document.createElement("div");
    modal.className = "modal open";
    modal.innerHTML = `
      <div class="modal-backdrop" data-close></div>
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="m-title">
        <button class="modal-close" type="button" aria-label="Tutup" data-close>×</button>
        <div class="cat-icon">${icon(cat.icon)}</div>
        <h3 id="m-title">${esc(cat.name)}</h3>
        <h4>Deskripsi</h4>
        <p class="${cat.description ? "" : "placeholder"}">${cat.description ? esc(cat.description) : "Deskripsi " + notice + "."}</p>
        <h4>Ketentuan Teknis</h4>
        <p class="${cat.rules ? "" : "placeholder"}">${cat.rules ? esc(cat.rules) : "Ketentuan teknis " + notice + "."}</p>
        <h4>Panduan Lomba</h4>
        ${cat.guide
          ? `<a class="btn btn-gold btn-small" href="${esc(cat.guide)}" download>Unduh Panduan (PDF)</a>`
          : `<span class="btn btn-ghost btn-small is-disabled" aria-disabled="true">Panduan belum tersedia</span>`}
      </div>`;
    document.body.appendChild(modal);
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    closeBtn.focus();

    const close = () => {
      modal.remove();
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
      document.removeEventListener("keydown", onKey);
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    modal.addEventListener("click", (e) => { if (e.target.hasAttribute("data-close")) close(); });
    document.addEventListener("keydown", onKey);
  }

  /* ---------- Awards ---------- */
  function renderAwards() {
    const list = $("#award-list");
    if (!list) return;
    list.innerHTML = D.awards.map((a) => `<li>${esc(a)}</li>`).join("");
  }

  /* ---------- Registration ---------- */
  function renderRegistration() {
    const E = D.event;
    const period = $("#reg-period");
    const fee = $("#reg-fee");
    if (period) period.textContent = E.registrationPeriodText;
    if (fee) fee.textContent = `${E.fee} ${E.feeNote}`;

    const btn = $("#reg-btn");
    const box = $("#qr-box");
    if (E.registrationUrl) {
      btn.href = E.registrationUrl;
      btn.target = "_blank";
      btn.rel = "noopener";
      btn.textContent = "Daftar Sekarang";
      box.innerHTML = `<a class="btn btn-gold" href="${esc(E.registrationUrl)}" target="_blank" rel="noopener">Buka Tautan Pendaftaran</a>`;
    }
    // Every "Daftar" CTA on the page points here (sticky nav + hero).
  }

  /* ---------- Timeline ---------- */
  function renderTimeline() {
    const ol = $("#timeline");
    if (!ol) return;
    const today = todayJakarta();
    today.setHours(0, 0, 0, 0);
    ol.innerHTML = D.schedule.map((s) => {
      let badge = "";
      if (s.date) {
        const d = new Date(s.date + "T00:00:00");
        if (d < today) badge = `<span class="badge done">Selesai</span>`;
        else if (d.getTime() === today.getTime()) badge = `<span class="badge live">Hari ini</span>`;
      }
      const dateText = s.date ? fmtDate(s.date) + (s.time ? " · " + esc(s.time) : "") : "Akan diumumkan";
      return `
        <li class="reveal">
          <div class="t-date">${dateText}${badge}</div>
          <div class="t-title">${esc(s.title)}</div>
          <p class="t-note ${s.note ? "" : "placeholder"}">${esc(s.note || "Akan diumumkan panitia.")}</p>
        </li>`;
    }).join("");
  }

  /* ---------- Sponsors ---------- */
  function renderSponsors() {
    const slots = $("#sponsor-list");
    if (slots) {
      slots.innerHTML = D.sponsors.length
        ? D.sponsors.map((s) => `
            <a class="sponsor-logo" href="${esc(s.url || "#sponsor")}" ${s.url ? 'target="_blank" rel="noopener"' : ""} aria-label="${esc(s.name)}">
              <img src="${esc(s.logo)}" alt="${esc(s.name)}" loading="lazy">
            </a>`).join("")
        : `<div class="sponsor-slot">Who'll be our sponsor?</div>
           <div class="sponsor-slot">Ruang sponsor tersedia</div>`;
    }
    const partners = $("#partner-list");
    if (partners) {
      partners.innerHTML = D.mediaPartners.map((p) => `
        <div class="partner-tile" title="${esc(p.name)}">
          <img src="${esc(p.logo)}" alt="${esc(p.name)}" loading="lazy">
        </div>`).join("");
    }
  }

  /* ---------- News ---------- */
  function renderNews() {
    const list = $("#news-list");
    if (!list) return;
    if (!D.news.length) {
      list.innerHTML = `
        <div class="empty-state">
          <p>Belum ada pengumuman resmi.</p>
          <p class="small">Pantau terus Instagram <a href="https://instagram.com/largalangofficial" target="_blank" rel="noopener">@largalangofficial</a> dan TikTok <a href="https://www.tiktok.com/@largalang_21" target="_blank" rel="noopener">@largalang_21</a>.</p>
        </div>`;
      return;
    }
    list.innerHTML = D.news.map((n) => `
      <article class="news-item reveal">
        <time datetime="${esc(n.date)}">${fmtDate(n.date)}</time>
        <h3>${esc(n.title)}</h3>
        <p>${esc(n.body)}</p>
      </article>`).join("");
  }

  /* ---------- FAQ ---------- */
  function renderFaq() {
    const list = $("#faq-list");
    if (!list) return;
    list.innerHTML = D.faq.map((f, i) => `
      <div class="faq-item">
        <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">${esc(f.q)}</button>
        <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
          <p class="${f.a ? "" : "placeholder"}">${f.a ? esc(f.a) : "Jawaban akan diumumkan panitia."}</p>
        </div>
      </div>`).join("");
    list.addEventListener("click", (e) => {
      const q = e.target.closest(".faq-q");
      if (!q) return;
      const item = q.parentElement;
      const open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    const C = D.contact;
    const committee = $("#committee-list");
    if (committee) {
      committee.innerHTML = C.committee.map((p) => {
        const wa = "https://wa.me/" + p.phone.replace(/\D/g, "");
        return `<li><span class="who">${esc(p.name)}</span>
          <a href="tel:${esc(p.phone.replace(/\s|-/g, ""))}">${esc(p.phone)}</a>
          <a class="wa" href="${wa}" target="_blank" rel="noopener">WhatsApp ↗</a></li>`;
      }).join("");
    }
    const social = $("#social-list");
    if (social) {
      social.innerHTML = `
        <li><a href="${C.instagram.url}" target="_blank" rel="noopener">Instagram: ${esc(C.instagram.label)}</a></li>
        <li><a href="${C.tiktok.url}" target="_blank" rel="noopener">TikTok: ${esc(C.tiktok.label)}</a></li>
        <li><a href="mailto:${esc(C.email)}">Email: ${esc(C.email)}</a></li>`;
    }
  }

  /* ---------- Hero countdown ---------- */
  function startCountdown() {
    const target = new Date(D.event.startISO).getTime();
    const el = {
      d: $("#cd-days"), h: $("#cd-hours"), m: $("#cd-mins"), s: $("#cd-secs"),
      status: $("#cd-status"), box: document.querySelector(".countdown")
    };
    if (!el.d) return;
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        el.box.hidden = true;
        el.status.hidden = false;
        el.status.textContent = "LARGALANG XXI sedang berlangsung!";
        clearInterval(timer);
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      el.d.textContent = days;
      el.h.textContent = pad(hours);
      el.m.textContent = pad(mins);
      el.s.textContent = pad(secs);
    };
    const timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------- Navigation ---------- */
  function setupNav() {
    const toggle = $(".nav-toggle");
    const nav = $("#nav-menu");
    if (!toggle || !nav) return;
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- Reveal on scroll ---------- */
  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach((i) => i.classList.add("visible")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach((i) => io.observe(i));
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    try {
      renderCategories();
      renderAwards();
      renderRegistration();
      renderTimeline();
      renderSponsors();
      renderNews();
      renderFaq();
      renderContact();
      startCountdown();
      setupNav();
      setupReveal();
      const y = $("#year");
      if (y) y.textContent = new Date().getFullYear();
    } catch (err) {
      console.error("LARGALANG: gagal memuat konten.", err);
      const main = $("#konten");
      if (main) main.insertAdjacentHTML("afterbegin",
        `<p class="noscript">Sebagian konten gagal dimuat. Silakan muat ulang halaman.</p>`);
    }
  });
})();
