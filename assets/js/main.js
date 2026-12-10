"use strict";

(() => {
  const ZALO_URL = "https://zalo.me/84332610703";

  // 1. Dynamic copyright year
  const yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = String(new Date().getFullYear());

  // 2. Mobile hamburger menu
  const burger = document.querySelector(".burger");
  const menu = document.querySelector("#main-menu");
  if (burger && menu) {
    const closeMenu = () => {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    };
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("click", (e) => {
      if (menu.classList.contains("open") && !menu.contains(e.target) && !burger.contains(e.target)) {
        closeMenu();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        closeMenu();
        burger.focus();
      }
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", closeMenu);
  }

  // 3. Interactive Map Pins (A, B, C, D) synced with 4 Zone Cards
  const pins = Array.from(document.querySelectorAll("[data-pin]"));
  const zoneCards = Array.from(document.querySelectorAll("[data-zone-card]"));
  if (pins.length && zoneCards.length) {
    const selectZone = (code, shouldScroll = false) => {
      pins.forEach((p) => {
        const hit = p.dataset.pin === code;
        p.classList.toggle("is-active", hit);
        p.setAttribute("aria-pressed", String(hit));
      });
      zoneCards.forEach((c) => {
        const hit = c.dataset.zoneCard === code;
        c.classList.toggle("is-selected", hit);
        if (hit && shouldScroll && window.innerWidth <= 1024) {
          c.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    };
    pins.forEach((pin) => {
      pin.addEventListener("click", () => selectZone(pin.dataset.pin, true));
      pin.addEventListener("mouseenter", () => selectZone(pin.dataset.pin, false));
    });
    zoneCards.forEach((card) => {
      card.addEventListener("mouseenter", () => selectZone(card.dataset.zoneCard, false));
    });
  }

  // 4. Interactive 10-point Buyer Checklist counter
  const chkList = document.querySelector("#chk-list");
  const chkCount = document.querySelector("#chk-count");
  if (chkList && chkCount) {
    const syncChk = () => {
      const boxes = chkList.querySelectorAll('input[type="checkbox"]');
      const checked = Array.from(boxes).filter((b) => b.checked).length;
      chkCount.textContent = `(${checked}/${boxes.length})`;
    };
    chkList.addEventListener("change", syncChk);
    syncChk();
  }

  // 5. Accurate primary nav & subnav scrollspy + hide floating dock at footer
  const subLinks = Array.from(document.querySelectorAll(".muc-luc a[data-sec]"));
  const sections = subLinks
    .map((a) => ({ id: a.dataset.sec, el: document.getElementById(a.dataset.sec) }))
    .filter((s) => s.el);
  const topNavItems = Array.from(document.querySelectorAll("#main-menu li"))
    .map((li) => {
      const a = li.querySelector('a[href^="#"]');
      const id = a ? a.getAttribute("href").slice(1) : "";
      return { li, id, el: id ? document.getElementById(id) : null };
    })
    .filter((item) => item.el);
  const afterOlympic = document.getElementById("du-an-khac");

  if (sections.length) {
    let raf = false;
    const syncNav = () => {
      raf = false;
      const line = 160;

      // Sync primary top nav item
      if (topNavItems.length) {
        let activeTop = topNavItems[0].id;
        for (const item of topNavItems) {
          if (item.el.getBoundingClientRect().top <= line) activeTop = item.id;
        }
        topNavItems.forEach((item) => {
          item.li.classList.toggle("current-menu-item", item.id === activeTop);
        });
      }

      // Sync Olympic subnav pills
      if (afterOlympic && afterOlympic.getBoundingClientRect().top <= line) {
        subLinks.forEach((a) => a.classList.remove("dang"));
        return;
      }
      let active = sections[0].id;
      for (const s of sections) {
        if (s.el.getBoundingClientRect().top <= line) active = s.id;
      }
      subLinks.forEach((a) => {
        a.classList.toggle("dang", a.dataset.sec === active);
      });
    };
    const onScroll = () => {
      if (!raf) {
        raf = true;
        requestAnimationFrame(syncNav);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    syncNav();
  }

  const dock = document.querySelector("#tl-cum");
  const footer = document.querySelector("#site-footer");
  if (dock && footer && "IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => entries.forEach((e) => dock.classList.toggle("is-hidden", e.isIntersecting)),
      { threshold: 0.1 }
    ).observe(footer);
  }

  // 6. Native image zoom lightbox
  const dlg = document.querySelector("#img-dlg");
  if (dlg && typeof dlg.showModal === "function") {
    const dlgImg = dlg.querySelector("img");
    const dlgCap = dlg.querySelector("#dlg-cap");
    document.querySelectorAll("[data-zoom]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        dlgImg.src = trigger.dataset.zoom;
        dlgImg.alt = trigger.dataset.cap || "";
        dlgCap.textContent = trigger.dataset.cap || "";
        dlg.showModal();
      });
    });
    dlg.querySelector(".dlg-close")?.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => {
      const r = dlg.getBoundingClientRect();
      if (e.target === dlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) {
        dlg.close();
      }
    });
  }

  // 7. Clean 4-field consultation form -> 1-click copy + synchronous Zalo open
  const form = document.querySelector("#ol-form");
  const formCard = document.querySelector("#qx-form-card");
  const nameEl = document.querySelector("#f-name");
  const phoneEl = document.querySelector("#f-phone");
  const zoneEl = document.querySelector("#f-zone");
  const errName = document.querySelector("#err-name");
  const errPhone = document.querySelector("#err-phone");
  const statusEl = document.querySelector("#f-status");

  const copyQuietly = (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return Promise.resolve(ok);
    } catch {
      return Promise.resolve(false);
    }
  };

  const flashFormCard = () => {
    if (!formCard) return;
    formCard.classList.remove("is-flash");
    void formCard.offsetWidth;
    formCard.classList.add("is-flash");
    setTimeout(() => formCard.classList.remove("is-flash"), 1500);
  };

  document.querySelectorAll("[data-zone]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (zoneEl) {
        const val = trigger.dataset.zone;
        const match = Array.from(zoneEl.options).find((o) => o.value === val);
        if (match) zoneEl.value = val;
      }
      flashFormCard();
    });
  });

  document.querySelectorAll("[data-flash-form]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      flashFormCard();
      setTimeout(() => nameEl?.focus({ preventScroll: true }), 350);
    });
  });

  if (form) {
    const checkName = () => {
      const ok = nameEl.value.trim().length > 0;
      nameEl.setAttribute("aria-invalid", String(!ok));
      errName.textContent = ok ? "" : "Vui lòng nhập họ tên để Lương tiện xưng hô.";
      errName.hidden = ok;
      return ok;
    };

    const checkPhone = () => {
      const digits = phoneEl.value.trim().replace(/[\s.\-()+]/g, "");
      const ok = /^(0|84)?\d{9,10}$/.test(digits);
      phoneEl.setAttribute("aria-invalid", String(!ok));
      errPhone.textContent = ok ? "" : "Số điện thoại chưa đúng (ví dụ: 0912 345 678).";
      errPhone.hidden = ok;
      return ok;
    };

    nameEl.addEventListener("blur", checkName);
    phoneEl.addEventListener("blur", checkPhone);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const okName = checkName();
      const okPhone = checkPhone();
      if (!okName) { nameEl.focus(); return; }
      if (!okPhone) { phoneEl.focus(); return; }

      const intent = form.querySelector('input[name="quan_tam"]:checked')?.value || "Tìm hiểu dự án Vinhomes Olympic";
      const zone = zoneEl?.value || "Vinhomes Olympic";
      const message = [
        "Chào chị Lương,",
        `Tôi là ${nameEl.value.trim()} (${phoneEl.value.trim()}).`,
        `Nhu cầu: ${intent}.`,
        `Quan tâm: ${zone}.`,
        "Nhờ chị gửi bộ thông tin đối chiếu mới nhất về dự án giúp tôi."
      ].join("\n");

      window.open(ZALO_URL, "_blank", "noopener,noreferrer");

      copyQuietly(message).then((copied) => {
        statusEl.textContent = copied
          ? "Đã mở Zalo Đàm Lương & sao chép sẵn nội dung — anh/chị chỉ cần Dán (Paste) gửi đi!"
          : "Đã mở Zalo Đàm Lương — anh/chị có thể nhắn trực tiếp ngay.";
      });
    });
  }
})();
