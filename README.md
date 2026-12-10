# Đàm Lương — Vinhomes Olympic & Personal Property Adviser Website

Updated 2026-12-10. Static Vietnamese website; no build step or package installation is required.

## Visual System & Brand Identity (2026-12-10)

Clean, high-contrast real estate advisory layout using Deep Navy (`#0E2A31`), Teal (`#2DBDB6` / `#177F7A`), Glossy Amber CTA (`#F8B13C → #EE9414 → #DC7A08`), crisp white (`#FFFFFF`), soft ice-tinted (`#F7FAFA`) alternating bands, and `Montserrat` (400–900) typography.

- **Brand Icon & Multi-Platform Favicons**: Custom geometric architectural pavilion-and-horizon emblem (`assets/img/favicon.svg`) matching the site palette, rendered into `favicon.ico` (16/32/48px), `assets/img/favicon-32x32.png`, `assets/img/apple-touch-icon.png` (180×180 full-bleed), `assets/img/icon-192.png`, `assets/img/icon-512.png`, and `site.webmanifest`. Shared directly in the header and footer for 100% visual consistency across tabs, bookmarks, and home screens.

### Sections
1. **Topbar, Sticky Header & Quick Subnav**: Direct phone (`0332 610 703`), Zalo/Facebook shortcuts, primary nav with dynamic scrollspy, amber consultation CTA, click-outside mobile menu, and single-row Olympic quick-jump pills.
2. **Hero (`#top`)**: Vinhomes Olympic (*Khu đô thị thể thao Quốc tế Hà Nội*) headline, 4 key metrics (`9.171 ha`, `~751.000`, `135.000`, `Chưa mở bán`), direct Zalo link, framed sports complex aerial render, and single-focus white lead card with mini fanned preview + independence bar.
3. **4 Phân khu A B C D (`#bon-khu`)**: Interactive `A / B / C / D` map pins overlaid on the click-to-zoom 1/500 master map, synced with 4 zone cards (with 1/500 perspectives visible on both desktop and mobile), proportional area & population bar chart (`750.741` total), and dark-navy Zalo CTA banner.
4. **Dự án đang ở đâu (`#hien-tai`)**: 2 visual progress meters (`84,7%` GPMB, `>70%` stadium foundation/L1), 4 equal status cards (`7/2027`, `411 ha`, `Chưa`, `2030–2035`), 4-stage legal & construction milestone timeline, and 11 southern Hanoi communes + 4 infrastructure axes.
5. **16.093 ha hay 9.171 ha & 4 Tên gọi (`#hai-con-so`)**: 3-tier scale comparison cards, outdated Sept 2025 figure warning, and 4-row project naming clarification table.
6. **Góc nhìn tư vấn Đàm Lương & Checklist (`#goc-nhin`)**: Dark navy perspective band with 5 long-term milestones, Đàm Lương's portrait, and an expandable interactive 10-point Buyer Checklist with live `(0/10)` counter.
7. **Hỏi đáp & 15 Nguồn đối chiếu (`#hoi-dap`)**: 6 honest FAQs + collapsible list of 15 official/press sources (Luật KDBĐS 2023, Sở QH-KT Hà Nội, VnExpress, VietNamNet, Dân trí, Tiền Phong, Znews, CafeF, Hà Nội Mới, Báo Tin tức, Mekong ASEAN).
8. **Bộ thông tin & Phiếu nhận tư vấn 1-Click Zalo (`#lien-he`)**: Interactive 3-page fanned Đàm Lương-branded Olympic dossier showcase paired with an elevated sticky 2-column consultation form (`Họ và tên`, `Số điện thoại`, optional zone/project selector, 3 intent radio pills) that synchronously opens `https://zalo.me/84332610703` and copies the formatted inquiry to clipboard in one click.
9. **Dự án khác & Về Đàm Lương (`#du-an-khac`, `#ve-toi`)**: Vinhomes Global Gate, LUMIÈRE SpringBay, 3 advisory services, 2 approved client cases, 5 original supplied photographs (unchanged bytes), Japanese interpretation credential, and collective MH26.1 award.

## Files & Deployment

- `index.html`, `favicon.ico`, `site.webmanifest`, `assets/css/styles.css`, `assets/js/main.js`, `assets/img/`, `assets/img/olympic/`.
- Live repo: `StillChange/DamLuong.github.io` (`main` branch → https://damluong.com/).
- Previous version backed up at `../site-backup-before-olympic-redesign-2026-12-10/`.
- Local preview: `python -m http.server 8765 --bind 127.0.0.1` → `http://127.0.0.1:8765/`.
