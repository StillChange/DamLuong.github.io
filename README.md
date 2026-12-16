# Đàm Lương — Vinhomes Olympic & Personal Property Adviser Website

Updated 2026-12-16. Static Vietnamese website; no build step or package installation is required.

## Visual System, Contrast & Brand Identity (2026-12-16)

Clean, WCAG AA/AAA-verified real estate advisory layout using Deep Navy (`#0E2A31`), Teal (`#2DBDB6` / `#177F7A` / `#136B67`), Warm Gold CTA with Deep Navy ink (`#FBC455 → #F4A825 → #E5920D` + `#0E2A31` text, `~7.5:1` AAA), crisp white (`#FFFFFF`), soft ice-tinted (`#F7FAFA`) alternating bands, and `Be Vietnam Pro` (400–900) typography built specifically for razor-sharp Vietnamese diacritics.

- **Brand Icon & Multi-Platform Favicons**: Custom geometric architectural pavilion-and-horizon emblem (`assets/img/favicon.svg`) rendered into `favicon.ico` (16/32/48px), `assets/img/favicon-32x32.png`, `assets/img/apple-touch-icon.png` (180×180 full-bleed), `assets/img/icon-192.png`, `assets/img/icon-512.png`, and `site.webmanifest`.
- **Real 5-Page Đàm Lương PDF Dossier**: Print-ready A4 reference brief (`assets/docs/bo-thong-tin-vinhomes-olympic-dam-luong.pdf`, also copied to `../Bo-thong-tin-Vinhomes-Olympic-Dam-Luong.pdf` for direct Zalo sharing) containing the cover, 4-zone map & breakdown, GPMB/stadium progress & `16.093 ha vs 9.171 ha` guide, 10-point printable buyer checklist, 15 verified sources, and Đàm Lương's direct contact card.

### Sections
1. **Topbar, Sticky Header, Quick Subnav & Reading Progress Bar**: Direct phone (`0332 610 703`), Zalo/Facebook shortcuts, primary nav with dynamic scrollspy, `44×44px` mobile touch targets, non-truncating mobile header tagline (`Tư vấn BĐS Vinhomes`), auto-centering horizontal mobile subnav pills, and a 2px reading progress bar.
2. **Hero (`#top`)**: Vinhomes Olympic (*Khu đô thị thể thao Quốc tế Hà Nội*) headline, 4 key metrics (`9.171 ha`, `~751.000`, `135.000`, `Chưa mở bán`), direct Zalo link, framed sports complex aerial render, and white lead card featuring the 5-page PDF offer + above-the-fold Đàm Lương adviser trust strip.
3. **4 Phân khu A B C D (`#bon-khu`)**: Interactive `A / B / C / D` map pins overlaid on the click-to-zoom 1/500 master map, cross-synced with both the 4 zone cards AND the interactive proportional area/population bar chart (`750.741` total), plus a dark-navy Zalo CTA banner.
4. **Dự án đang ở đâu (`#hien-tai`)**: 2 visual progress meters (`84,7%` GPMB, `>70%` stadium foundation/L1), 4 equal status cards (`7/2027`, `411 ha`, `Chưa`, `2030–2035`), 4-stage legal & construction milestone timeline, and 11 southern Hanoi communes + 4 infrastructure axes.
5. **16.093 ha hay 9.171 ha & 4 Tên gọi (`#hai-con-so`)**: 3-tier scale comparison cards, outdated Sept 2025 figure warning, and 4-row project naming clarification table.
6. **Góc nhìn tư vấn Đàm Lương & Interactive Checklist (`#goc-nhin`)**: Dark navy perspective band with 5 long-term milestones, Đàm Lương's portrait, and an expandable 10-point Buyer Checklist with `localStorage` persistence, live progress bar, `(0/10)` counter, and 1-click **"Gửi mục cần hỏi cho Lương qua Zalo"** composer.
7. **Hỏi đáp & 15 Nguồn đối chiếu (`#hoi-dap`)**: 6 honest FAQs (backed by `FAQPage` JSON-LD structured data) + collapsible list of 15 official/press sources.
8. **Bộ thông tin PDF & Phiếu tư vấn Zalo (`#lien-he`)**: Interactive 3-page fanned brochure showcase (click left to zoom map, right to open checklist, center to focus form) paired with an elevated sticky consultation form that opens `https://zalo.me/84332610703`, displays an inline confirmation box with formatted message preview + 1-tap Copy + Zalo fallback link, AND reveals an instant download button for the real 5-page PDF dossier.
9. **Dự án khác & Về Đàm Lương (`#du-an-khac`, `#ve-toi`)**: Vinhomes Global Gate, LUMIÈRE SpringBay, 3 advisory services, 2 approved client cases, 5 original supplied photographs (unchanged bytes), Japanese interpretation credential, and collective MH26.1 award.

## Files & Deployment

- `index.html`, `favicon.ico`, `site.webmanifest`, `assets/css/styles.css`, `assets/js/main.js`, `assets/docs/bo-thong-tin-vinhomes-olympic-dam-luong.pdf`, `assets/img/`, `assets/img/olympic/`.
- Live repo: `StillChange/DamLuong.github.io` (`main` branch → https://damluong.com/).
- Previous version backed up at `../site-backup-before-olympic-redesign-2026-12-10/`.
- Local preview: `python -m http.server 8765 --bind 127.0.0.1` → `http://127.0.0.1:8765/`.
