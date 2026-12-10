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
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        closeMenu();
        burger.focus();
      }
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", closeMenu);
  }

  // 3. Accurate subnav scrollspy + hide floating dock at footer
  const subLinks = Array.from(document.querySelectorAll(".muc-luc a[data-sec]"));
  const sections = subLinks
    .map((a) => ({ id: a.dataset.sec, el: document.getElementById(a.dataset.sec) }))
    .filter((s) => s.el);
  const afterOlympic = document.getElementById("du-an-khac");

  if (sections.length) {
    let raf = false;
    const syncNav = () => {
      raf = false;
      const line = 160;
      if (afterOlympic && afterOlympic.getBoundingClientRect().top <= line) {
        subLinks.forEach((a) => a.classList.remove("dang"));
        return;
      }
      let active = sections[0].id;
      for (const s of sections) {
        if (s.el.getBoundingClientRect().top <= line) active = s.id;
      }
      subLinks.forEach((a) => {
        if (a.classList.contains("ml-cta")) return;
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

  // 4. Native image zoom lightbox
  const dlg = document.querySelector("#img-dlg");
  if (dlg && typeof dlg.showModal === "function") {
    const dlgImg = dlg.querySelector("img");
    const dlgCap = dlg.querySelector("#dlg-cap");
    document.querySelectorAll("[data-zoom]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        dlgImg.src = a.dataset.zoom;
        dlgImg.alt = a.dataset.cap || "";
        dlgCap.textContent = a.dataset.cap || "";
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

  // 5. Clean 4-field consultation form -> 1-click copy + direct Zalo open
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
    return Promise.resolve(false);
  };

  // Prefill zone from 4-zone cards or other project cards
  document.querySelectorAll("[data-zone]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (zoneEl) {
        const val = trigger.dataset.zone;
        const match = Array.from(zoneEl.options).find((o) => o.value === val);
        if (match) zoneEl.value = val;
      }
      if (formCard) {
        formCard.classList.remove("is-flash");
        void formCard.offsetWidth;
        formCard.classList.add("is-flash");
        setTimeout(() => formCard.classList.remove("is-flash"), 1500);
      }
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
        "Nhờ chị gửi thông tin đối chiếu mới nhất về dự án giúp tôi."
      ].join("\n");

      // Synchronously open Zalo inside submit gesture so browsers never block it
      window.open(ZALO_URL, "_blank", "noopener,noreferrer");

      copyQuietly(message).then((copied) => {
        statusEl.textContent = copied
          ? "Đã mở Zalo Đàm Lương & sao chép sẵn nội dung — anh/chị chỉ cần Dán (Paste) gửi đi!"
          : "Đã mở Zalo Đàm Lương — anh/chị có thể nhắn trực tiếp ngay.";
      });
    });
  }
})();
