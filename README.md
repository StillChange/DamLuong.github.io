# Đàm Lương — Vinhomes Olympic & Personal Property Adviser Website

Updated 2026-12-10. Static Vietnamese website; no build step or package installation is required.

## This revision — Vinhomes Olympic Focus & Upgraded UX (2026-12-10)

Redesigned using the `ui-ux-pro-max` design system while preserving Đàm Lương's warm alabaster, deep architectural forest green, champagne gold, and `Lora` editorial typography (paired with Vietnamese-native `Be Vietnam Pro`).

### Key sections (single-page, Olympic-first flow)
1. **Hero (`#top`)**: Vinhomes Olympic (*Khu đô thị thể thao Quốc tế Hà Nội*) overview, 4 key metrics (`9.171 ha`, `~751.000` residents, `135.000`-seat stadium, `84,7%` site clearance), status badge (`Chưa mở bán chính thức`), 1-click Zalo CTA, official sports complex aerial rendering, and Đàm Lương adviser mini-card.
2. **4 Phân khu A · B · C · D Explorer (`#phan-khu`)**: Official 1/500 master plan map (click-to-zoom lightbox), interactive zone filter tabs, 4 detailed zone cards with 1/500 perspectives and stats, plus a side-by-side comparison table.
3. **Vị trí & Tiến độ (`#tien-do`)**: 4 source-cited status cards (stadium `7/2027` target / `>70%` foundation & L1; `84,7%` site clearance as of `15/10/2026`; `411 ha` sports complex 1/500 approved; not yet open for sale under Luật KDBĐS 2023) plus 11 southern Hanoi communes and 5 major infrastructure corridors.
4. **Đọc cho đúng (`#doc-cho-dung`)**: 3-tier scale clarification (`16.093 ha` 1/2.000 zoning vs. `9.171 ha` Vingroup Decision 6276 project vs. `>411 ha` sports complex) and 4-name reference table (*Khu đô thị thể thao Olympic*, *Khu đô thị thể thao Quốc tế Hà Nội*, *Global Sportia*, *Vinhomes Olympic*).
5. **Góc nhìn & Checklist 10 việc (`#checklist`)**: 5 long-term value pillars and an interactive, un-gated 10-point buyer checklist with live progress counter and 1-click Zalo consultation handoff.
6. **Hỏi đáp & Nguồn đối chiếu (`#hoi-dap`)**: 6 honest FAQs and a collapsible list of 15 primary/press sources (Hanoi Dept. of Planning & Architecture, Luật KDBĐS 2023, VnExpress, VietNamNet, Dân trí, Tiền Phong, Znews, CafeF, Hà Nội Mới, Báo Tin tức, Mekong ASEAN).
7. **Tư vấn & Đăng ký 1 chạm qua Zalo (`#tu-van`)**: Always-visible consultation form with 1-tap intent pills, multi-select zone/project chips, optional budget/notes, blur phone validation (preserves inputs on error), live Zalo message preview, and synchronous **1-click copy + direct Zalo open** (`https://zalo.me/84332610703`).
8. **Về Đàm Lương, Dự án khác & Chuyện làm nghề (`#ve-dam-luong`, `#chuyen-lam-nghe`)**: Preserves Đàm Lương's byte-for-byte original portrait, 3 core services, Vinhomes Global Gate & LUMIÈRE SpringBay cards, 2 approved client cases, 5 original supplied photographs, Japanese interpretation credential, and collective Mayhomes MH26.1 recognition.

## Files and publishing

- `index.html`: complete page content, metadata, and JSON-LD structured data.
- `assets/css/styles.css`: modular design tokens, responsive layout, accessibility states, and reduced-motion support.
- `assets/js/main.js`: mobile menu, accessible `<dialog>` lightbox, 4-zone filter tabs, scrollspy subnav, interactive checklist, blur validation, and 1-click Zalo handoff.
- `assets/img/olympic/`: 6 watermark-free official 1/500 planning maps and perspectives.
- `assets/img/` & `assets/fonts/`: all original supplied Đàm Lương photos (byte-for-byte unchanged) and local `Lora-Regular.ttf`.
- `content_provenance.md`: internal editorial and media provenance record; not needed for hosting.

To publish to GitHub Pages (`damluong.com`), upload `index.html` and the entire `assets/` folder to the repository root while keeping the existing `CNAME` and GitHub Pages settings.

For local preview:
```bash
python -m http.server 8765 --bind 127.0.0.1
```
Then open `http://127.0.0.1:8765/`.

## Backup & Content Boundaries

- Contact: `+84332610703`; Zalo: `https://zalo.me/84332610703`; Facebook: `https://www.facebook.com/kem.kem.79`.
- Previous site backed up at `../site-backup-before-olympic-redesign-2026-12-10/`.
- All 6 user-supplied photographs remain byte-for-byte unchanged (SHA-256 verified).
- Competitor-watermarked flycam photos, personal portraits, videos, and branded PDF assets were excluded.
- Independent advisory disclaimer is clearly displayed in the hero and footer; no live prices, unverified unit stock, or official developer representation claims are made.
