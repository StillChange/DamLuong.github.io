"use strict";

(() => {
  const ZALO_URL = "https://zalo.me/84332610703";
  document.documentElement.classList.add("js");

  // 1. Dynamic footer year
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2. Mobile navigation menu
  const menuBtn = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector("#main-nav");
  if (menuBtn && mainNav) {
    const closeMenu = () => {
      menuBtn.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("is-open");
    };

    menuBtn.addEventListener("click", () => {
      const next = menuBtn.getAttribute("aria-expanded") !== "true";
      menuBtn.setAttribute("aria-expanded", String(next));
      mainNav.classList.toggle("is-open", next);
    });

    mainNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuBtn.focus();
      }
    });

    window.matchMedia("(min-width: 921px)").addEventListener("change", closeMenu);
  }

  // 3. Accessible image lightbox dialog
  const dialog = document.querySelector(".image-dialog");
  if (dialog && typeof dialog.showModal === "function") {
    const dialogImg = dialog.querySelector("img");
    const dialogCaption = dialog.querySelector("#image-caption");
    const closeBtn = dialog.querySelector(".dialog-close");

    document.querySelectorAll("[data-image]").forEach((trigger) => {
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        dialogImg.src = trigger.dataset.image;
        dialogImg.alt = trigger.dataset.caption || "";
        dialogCaption.textContent = trigger.dataset.caption || "";
        dialog.showModal();
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;
      if (event.target === dialog && outside) dialog.close();
    });
  }

  // 4. Interactive 4-Zone filter tabs (A / B / C / D)
  const zoneTabs = Array.from(document.querySelectorAll("[data-zone-filter]"));
  const zoneCards = Array.from(document.querySelectorAll("#zone-cards .zone-card"));
  if (zoneTabs.length && zoneCards.length) {
    const applyFilter = (zone) => {
      zoneTabs.forEach((tab) => {
        const active = tab.dataset.zoneFilter === zone;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      zoneCards.forEach((card) => {
        const show = zone === "all" || card.dataset.zone === zone;
        card.hidden = !show;
        card.classList.toggle("is-single", zone !== "all" && show);
      });
    };

    zoneTabs.forEach((tab) => {
      tab.addEventListener("click", () => applyFilter(tab.dataset.zoneFilter));
    });
  }

  // 5. Subnav active section highlight (accurate scrollspy) + hide desktop dock near footer
  const subnavPills = Array.from(document.querySelectorAll(".subnav-pill[data-section]"));
  const trackedSections = subnavPills
    .map((pill) => ({ id: pill.dataset.section, el: document.getElementById(pill.dataset.section) }))
    .filter((item) => item.el);
  const postOlympicSection = document.getElementById("ve-dam-luong");

  if (trackedSections.length) {
    let ticking = false;
    const syncActiveSubnav = () => {
      ticking = false;
      const anchorLine = 175;
      if (postOlympicSection && postOlympicSection.getBoundingClientRect().top <= anchorLine) {
        subnavPills.forEach((pill) => pill.classList.remove("is-active"));
        return;
      }
      let activeId = trackedSections[0].id;
      for (const item of trackedSections) {
        if (item.el.getBoundingClientRect().top <= anchorLine) {
          activeId = item.id;
        }
      }
      subnavPills.forEach((pill) => {
        pill.classList.toggle("is-active", pill.dataset.section === activeId);
      });
    };

    const requestSync = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(syncActiveSubnav);
      }
    };

    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", requestSync, { passive: true });
    subnavPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        subnavPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      });
    });
    syncActiveSubnav();
  }

  const dock = document.querySelector("#floating-dock");
  const footer = document.querySelector("#site-footer");
  if (dock && footer && "IntersectionObserver" in window) {
    const dockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          dock.classList.toggle("is-hidden", entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );
    dockObserver.observe(footer);
  }

  // 6. Interactive 10-point Buyer Checklist
  const checklistEl = document.querySelector("#buyer-checklist");
  const checklistCount = document.querySelector("#checklist-count");
  const checklistSendBtn = document.querySelector("#checklist-send-btn");

  const getChecklistState = () => {
    if (!checklistEl) return { checked: [], unchecked: [] };
    const boxes = Array.from(checklistEl.querySelectorAll('input[type="checkbox"]'));
    return {
      checked: boxes.filter((b) => b.checked).map((b) => b.value),
      unchecked: boxes.filter((b) => !b.checked).map((b) => b.value),
      total: boxes.length,
    };
  };

  if (checklistEl && checklistCount) {
    const updateCount = () => {
      const { checked, total } = getChecklistState();
      checklistCount.textContent = `${checked.length} / ${total}`;
    };
    checklistEl.addEventListener("change", updateCount);
    updateCount();
  }

  // 7. Consultation Form — Live Preview, Blur Validation & 1-Click Zalo Open
  const form = document.querySelector("#consult-form");
  const formCard = document.querySelector("#consult-card");
  const previewEl = document.querySelector("#message-preview");
  const statusEl = document.querySelector("#form-status");
  const phoneInput = document.querySelector("#lead-phone");
  const phoneError = document.querySelector("#phone-error");
  const copyOnlyBtn = document.querySelector("#copy-only-btn");

  const copyTextQuietly = (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
    }
    try {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(helper);
      return Promise.resolve(ok);
    } catch {
      return Promise.resolve(false);
    }
  };

  const validatePhone = () => {
    if (!phoneInput || !phoneError) return true;
    const raw = phoneInput.value.trim();
    if (!raw) {
      phoneInput.removeAttribute("aria-invalid");
      phoneError.hidden = true;
      return true;
    }
    const digits = raw.replace(/[\s.\-()+]/g, "");
    const valid = /^(0|84)?\d{9,10}$/.test(digits);
    if (!valid) {
      phoneInput.setAttribute("aria-invalid", "true");
      phoneError.textContent = "Số điện thoại chưa đúng định dạng (ví dụ: 0912 345 678).";
      phoneError.hidden = false;
      return false;
    }
    phoneInput.removeAttribute("aria-invalid");
    phoneError.hidden = true;
    return true;
  };

  const buildInquiryMessage = () => {
    if (!form) return "Chào chị Lương, tôi muốn tìm hiểu thông tin dự án Vinhomes Olympic.";
    const purpose = form.querySelector('input[name="purpose"]:checked')?.value || "Tìm hiểu dự án Vinhomes Olympic";
    const zones = Array.from(form.querySelectorAll('input[name="zone"]:checked')).map((el) => el.value);
    const name = form.elements.namedItem("name")?.value.trim() || "";
    const phone = form.elements.namedItem("phone")?.value.trim() || "";
    const budget = form.querySelector('input[name="budget"]:checked')?.value || "";
    const note = form.elements.namedItem("note")?.value.trim() || "";

    const lines = ["Chào chị Lương,"];
    if (name) lines.push(`Tôi là: ${name}${phone ? ` (${phone})` : ""}.`);
    else if (phone) lines.push(`SĐT/Zalo: ${phone}.`);
    lines.push(`Nhu cầu: ${purpose}.`);
    if (zones.length) lines.push(`Quan tâm: ${zones.join(", ")}.`);
    if (budget) lines.push(`Tầm tài chính dự kiến: ${budget}.`);
    if (note) lines.push(`Ghi chú thêm: ${note}`);
    lines.push("Nhờ chị gửi thông tin đối chiếu mới nhất giúp tôi.");
    return lines.join("\n");
  };

  const refreshPreview = () => {
    if (previewEl) previewEl.textContent = buildInquiryMessage();
  };

  const highlightFormCard = () => {
    if (!formCard) return;
    formCard.classList.remove("is-highlighted");
    void formCard.offsetWidth;
    formCard.classList.add("is-highlighted");
    window.setTimeout(() => formCard.classList.remove("is-highlighted"), 1800);
  };

  if (form) {
    refreshPreview();

    form.addEventListener("input", () => {
      refreshPreview();
      if (statusEl) statusEl.textContent = "";
    });
    form.addEventListener("change", () => {
      refreshPreview();
      if (statusEl) statusEl.textContent = "";
    });

    if (phoneInput) {
      phoneInput.addEventListener("blur", validatePhone);
    }

    if (copyOnlyBtn) {
      copyOnlyBtn.addEventListener("click", async () => {
        const msg = buildInquiryMessage();
        const copied = await copyTextQuietly(msg);
        if (statusEl) {
          statusEl.textContent = copied
            ? "Đã sao chép nội dung! Anh/chị có thể dán trực tiếp vào Zalo chị Lương."
            : "Vui lòng chọn nội dung trong khung trên để sao chép thủ công.";
        }
      });
    }

    // 1-Click Submit: synchronously open Zalo in user gesture + copy message
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validatePhone()) {
        phoneInput.focus();
        return;
      }

      const msg = buildInquiryMessage();
      // Open Zalo synchronously inside click/submit gesture so popup blockers never block it
      window.open(ZALO_URL, "_blank", "noopener,noreferrer");

      copyTextQuietly(msg).then((copied) => {
        if (!statusEl) return;
        statusEl.textContent = copied
          ? "Đã mở Zalo chị Lương & sao chép sẵn nội dung — anh/chị chỉ cần Dán (Paste) gửi đi!"
          : "Đã mở Zalo chị Lương. Nếu chưa tự sao chép, anh/chị bấm nút Sao chép ở khung trên rồi dán vào Zalo.";
      });
    });

    // Contextual prefill links throughout the page (Zone cards, Global Gate, SpringBay, Services)
    document.querySelectorAll("[data-zone-select], [data-purpose]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const targetPurpose = trigger.dataset.purpose;
        const targetZone = trigger.dataset.zoneSelect;

        if (targetPurpose) {
          const radio = form.querySelector(`input[name="purpose"][value="${CSS.escape(targetPurpose)}"]`);
          if (radio) radio.checked = true;
        }
        if (targetZone) {
          form.querySelectorAll('input[name="zone"]').forEach((cb) => {
            cb.checked = cb.value === targetZone;
          });
        }
        refreshPreview();
        highlightFormCard();
      });
    });

    // Checklist button -> opens Zalo directly with summary + copies text
    if (checklistSendBtn) {
      checklistSendBtn.addEventListener("click", () => {
        const { checked, unchecked } = getChecklistState();
        const noteField = form.elements.namedItem("note");
        const summary =
          checked.length > 0 && unchecked.length > 0
            ? `Đã kiểm tra ${checked.length}/10 mục trong Checklist Olympic, nhờ chị tư vấn thêm ${unchecked.length} mục còn lại.`
            : "Nhờ chị Lương rà soát giúp Checklist 10 việc trước khi xuống tiền tại Vinhomes Olympic.";
        if (noteField) noteField.value = summary;
        refreshPreview();
        const msg = buildInquiryMessage();
        window.open(ZALO_URL, "_blank", "noopener,noreferrer");
        copyTextQuietly(msg).then((copied) => {
          if (statusEl) {
            statusEl.textContent = copied
              ? "Đã mở Zalo & sao chép sẵn nội dung Checklist — anh/chị chỉ cần Dán gửi chị Lương!"
              : "Đã mở Zalo chị Lương.";
          }
        });
      });
    }
  }
})();
