# Đàm Lương — Vinhomes Olympic & Personal Property Adviser Website

Updated 2026-12-10. Static Vietnamese website; no build step or package installation is required.

## Visual System & Structure (2026-12-10)

Clean, high-contrast real estate advisory layout using Deep Navy (`#0E2A31`), Teal (`#2DBDB6` / `#177F7A`), Amber CTA (`#F5A623`), crisp white (`#FFFFFF`), soft ice-tinted (`#F7FAFA`) alternating bands, and `Montserrat` typography.

### Sections
1. **Topbar, Sticky Header & Quick Subnav**: Direct phone (`0332 610 703`), Zalo/Facebook shortcuts, main nav, amber consultation CTA, and scrollspy quick-jump pills.
2. **Hero (`#top`)**: Vinhomes Olympic (*Khu đô thị thể thao Quốc tế Hà Nội*) headline, 4 key metrics (`9.171 ha`, `~751.000`, `135.000`, `Chưa mở bán`), direct Zalo CTA, framed sports complex aerial render, and right-side free info summary card + independence bar.
3. **4 Phân khu A B C D (`#bon-khu`)**: Click-to-zoom 1/500 master map paired with 4 horizontal zone cards (`A`, `B`, `C`, `D` with 1/500 perspectives, areas, populations, and quick jump to consultation) + dark-navy Zalo CTA banner.
4. **Dự án đang ở đâu (`#hien-tai`)**: 4 equal status cards (`7/2027` stadium target, `84,7%` site clearance, `411 ha` approved sports complex 1/500, `Chưa` open for sale) + 11 southern Hanoi communes and 4 main infrastructure corridors.
5. **16.093 ha hay 9.171 ha & 4 Tên gọi (`#hai-con-so`)**: 3-tier scale comparison cards + 4-row project naming clarification table.
6. **Góc nhìn tư vấn Đàm Lương (`#goc-nhin`)**: Dark navy perspective band with 5 long-term value milestones and Đàm Lương's portrait.
7. **Hỏi đáp & 15 Nguồn đối chiếu (`#hoi-dap`)**: 6 honest FAQs + collapsible list of 15 official/press sources (Luật KDBĐS 2023, Sở QH-KT Hà Nội, VnExpress, VietNamNet, Dân trí, Tiền Phong, Znews, CafeF, Hà Nội Mới, Báo Tin tức, Mekong ASEAN).
8. **Phiếu nhận thông tin & 1-Click Zalo (`#lien-he`)**: Clean 4-field consultation form (`Họ và tên`, `Số điện thoại`, optional zone/project selector, 3 intent radio pills) that synchronously opens `https://zalo.me/84332610703` and copies the formatted inquiry to clipboard in one click.
9. **Dự án khác & Về Đàm Lương (`#du-an-khac`, `#ve-toi`)**: Vinhomes Global Gate, LUMIÈRE SpringBay, 3 advisory services, 2 approved client cases, 5 original supplied photographs (unchanged bytes), Japanese interpretation credential, and collective MH26.1 award.

## Files & Deployment

- `index.html`, `assets/css/styles.css`, `assets/js/main.js`, `assets/img/`, `assets/img/olympic/`.
- Live repo: `StillChange/DamLuong.github.io` (`main` branch → https://damluong.com/).
- Previous version backed up at `../site-backup-before-olympic-redesign-2026-12-10/`.
- Local preview: `python -m http.server 8765 --bind 127.0.0.1` → `http://127.0.0.1:8765/`.
