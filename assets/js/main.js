"use strict";

(() => {
  const ZALO_URL = "https://zalo.me/84332610703";
  const CHK_STORAGE_KEY = "damluong_olympic_chk_v1";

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

  // 3. Interactive Map Pins (A, B, C, D) synced with Zone Cards AND Proportional Scale Chart
  const pins = Array.from(document.querySelectorAll("[data-pin]"));
  const zoneCards = Array.from(document.querySelectorAll("[data-zone-card]"));
  const zoneBars = Array.from(document.querySelectorAll("[data-zone-bar]"));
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
      zoneBars.forEach((b) => {
        b.classList.toggle("is-selected", b.dataset.zoneBar === code);
      });
    };
    pins.forEach((pin) => {
      pin.addEventListener("click", () => selectZone(pin.dataset.pin, true));
      pin.addEventListener("mouseenter", () => selectZone(pin.dataset.pin, false));
    });
    zoneCards.forEach((card) => {
      card.addEventListener("mouseenter", () => selectZone(card.dataset.zoneCard, false));
    });
    zoneBars.forEach((bar) => {
      bar.addEventListener("click", () => selectZone(bar.dataset.zoneBar, false));
      bar.addEventListener("mouseenter", () => selectZone(bar.dataset.zoneBar, false));
      bar.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectZone(bar.dataset.zoneBar, false);
        }
      });
    });
  }

  // 4. Interactive 10-point Buyer Checklist (localStorage persistence + progress bar + Zalo export)
  const chkPanel = document.querySelector("#chk-panel");
  const chkList = document.querySelector("#chk-list");
  const chkCount = document.querySelector("#chk-count");
  const chkProgFill = document.querySelector("#chk-prog-fill");
  const chkSendBtn = document.querySelector("#chk-send-zalo");
  const chkStatus = document.querySelector("#chk-status");

  if (chkList && chkCount) {
    const boxes = Array.from(chkList.querySelectorAll('input[type="checkbox"]'));
    try {
      const saved = JSON.parse(localStorage.getItem(CHK_STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) {
        boxes.forEach((b) => {
          if (saved.includes(b.dataset.chkId)) b.checked = true;
        });
      }
    } catch { /* ignore storage restrictions */ }

    const syncChk = () => {
      const checkedIds = boxes.filter((b) => b.checked).map((b) => b.dataset.chkId);
      const count = checkedIds.length;
      chkCount.textContent = `(${count}/${boxes.length})`;
      if (chkProgFill) chkProgFill.style.width = `${(count / boxes.length) * 100}%`;
      try { localStorage.setItem(CHK_STORAGE_KEY, JSON.stringify(checkedIds)); } catch { /* ignore */ }
    };
    chkList.addEventListener("change", syncChk);
    syncChk();

    if (chkSendBtn) {
      chkSendBtn.addEventListener("click", () => {
        const unchecked = boxes
          .filter((b) => !b.checked)
          .map((b) => b.parentElement?.querySelector("span")?.textContent?.trim())
          .filter(Boolean);
        const lines = [
          "Chào chị Lương,",
          "Tôi đang xem Checklist 10 việc Vinhomes Olympic trên damluong.com."
        ];
        if (unchecked.length > 0 && unchecked.length < boxes.length) {
          lines.push("Nhờ chị kiểm tra & tư vấn giúp tôi các mục tôi chưa rõ sau:");
          unchecked.forEach((item) => lines.push(`- ${item}`));
        } else {
          lines.push("Nhờ chị kiểm tra giúp tôi các mốc pháp lý 1/500, tiến độ và phương án chọn phân khu phù hợp.");
        }
        const msg = lines.join("\n");
        window.open(ZALO_URL, "_blank", "noopener,noreferrer");
        copyQuietly(msg).then((copied) => {
          if (chkStatus) {
            chkStatus.textContent = copied
              ? "Đã mở Zalo Đàm Lương & sao chép sẵn danh sách mục cần hỏi — anh/chị chỉ cần Dán (Paste) gửi đi!"
              : "Đã mở Zalo Đàm Lương — anh/chị có thể nhắn trực tiếp cho Lương ngay.";
          }
        });
      });
    }
  }

  // Open checklist automatically when clicking right fanned card in #lien-he
  document.querySelectorAll("[data-open-chk]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (chkPanel) chkPanel.open = true;
    });
  });

  // 5. Scrollspy + Auto-centering horizontal mobile subnav + Reading Progress Bar + Floating Dock hide
  const subBar = document.querySelector(".muc-luc-in");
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
  const readBarFill = document.getElementById("read-bar-fill");

  if (sections.length) {
    let raf = false;
    let lastActiveSub = "";
    const syncNav = () => {
      raf = false;
      const line = 160;

      // Update reading progress bar
      if (readBarFill) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        readBarFill.style.width = `${pct.toFixed(1)}%`;
      }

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

      // Sync Olympic subnav pills + auto-scroll active pill into horizontal view
      if (afterOlympic && afterOlympic.getBoundingClientRect().top <= line) {
        subLinks.forEach((a) => a.classList.remove("dang"));
        lastActiveSub = "";
        return;
      }
      let active = sections[0].id;
      for (const s of sections) {
        if (s.el.getBoundingClientRect().top <= line) active = s.id;
      }
      subLinks.forEach((a) => {
        const hit = a.dataset.sec === active;
        a.classList.toggle("dang", hit);
        if (hit && active !== lastActiveSub && subBar && subBar.scrollWidth > subBar.clientWidth) {
          const targetLeft = a.offsetLeft - (subBar.clientWidth - a.offsetWidth) / 2;
          subBar.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
        }
      });
      lastActiveSub = active;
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

  // 7. Consultation form -> Synchronous Zalo open + Visible Copy Box + Instant 5-Page PDF Download
  const form = document.querySelector("#ol-form");
  const formCard = document.querySelector("#qx-form-card");
  const nameEl = document.querySelector("#f-name");
  const phoneEl = document.querySelector("#f-phone");
  const zoneEl = document.querySelector("#f-zone");
  const errName = document.querySelector("#err-name");
  const errPhone = document.querySelector("#err-phone");
  const resultBox = document.querySelector("#f-result");
  const statusEl = document.querySelector("#f-status");
  const msgPreviewEl = document.querySelector("#f-msg-preview");
  const copyBtn = document.querySelector("#f-copy-btn");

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

  let lastMessage = "";

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      if (!lastMessage) return;
      copyQuietly(lastMessage).then((ok) => {
        copyBtn.textContent = ok ? "Đã sao chép ✓" : "Chọn đoạn tin bên trên để copy";
        setTimeout(() => { copyBtn.textContent = "Sao chép lại tin nhắn"; }, 2200);
      });
    });
  }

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
      lastMessage = [
        "Chào chị Lương,",
        `Tôi là ${nameEl.value.trim()} (${phoneEl.value.trim()}).`,
        `Nhu cầu: ${intent}.`,
        `Quan tâm: ${zone}.`,
        "Nhờ chị gửi cập nhật mới nhất về quy hoạch & thời điểm mở bán dự án giúp tôi."
      ].join("\n");

      window.open(ZALO_URL, "_blank", "noopener,noreferrer");

      if (msgPreviewEl) msgPreviewEl.textContent = lastMessage;
      if (resultBox) resultBox.hidden = false;

      copyQuietly(lastMessage).then((copied) => {
        if (statusEl) {
          statusEl.textContent = copied
            ? "Đã mở Zalo Đàm Lương & sao chép sẵn nội dung — anh/chị chỉ cần Dán (Paste) gửi đi, hoặc tải ngay bản PDF 5 trang bên dưới:"
            : "Đã mở Zalo Đàm Lương — anh/chị bấm nút Sao chép bên dưới để dán vào Zalo, hoặc tải ngay bản PDF 5 trang:";
        }
      });
    });
  }
})();
