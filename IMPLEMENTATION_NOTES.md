# Implementation Notes

Document Version: v1.0

Project: Aplikasi Kasir Toko

Last Updated: 2026-06-22

---

## 1. Technology Stack Decision

### Decision: Next.js instead of Vite + React Router

**SoT-4 (Phase 3) Preference:** React, Vite, Tailwind CSS, React Router, localStorage

**Implementation:** Next.js 16, React 19, Tailwind CSS v4, App Router, localStorage

**Rationale:**
- The project was initiated using Next.js in Phase 1 (matching existing project patterns in the workspace)
- Next.js App Router provides file-based routing equivalent to React Router
- Next.js includes built-in TypeScript support, ESLint integration, and optimization
- All SRS, IA, DS, and User Flow requirements are fully satisfied
- The prototype runs with `npm install & npm run dev` as required

**Conflict Resolution:** No functional conflict - Next.js satisfies all requirements. The "preferably" qualifier in Phase 3 allowed this reasonable deviation.

---

## 2. Authentication Implementation

### Decision: Client-side dummy authentication

**SRS Requirement (NFR-6.2):** Backend authentication with HttpOnly Cookie tokens

**Implementation:** Client-side validation with localStorage session flag

**Rationale:**
- No backend is available for this frontend prototype
- localStorage provides persistent session across page refreshes
- Dummy credentials (kasir/123456) allow demonstration of login flow
- Auth guards on dashboard routes prevent unauthorized access

**Trade-off:** Real authentication would require backend integration. This prototype demonstrates the UI/UX flow only.

---

## 3. Data Persistence

### Decision: localStorage with React Context

**SRS Requirement:** Database (PostgreSQL/MySQL) for permanent data storage

**Implementation:** localStorage with JSON serialization

**Storage Keys:**
| Key | Data | Purpose |
|-----|------|---------|
| `kasir_session` | "active" | Login session flag |
| `kasir_products` | Product[] | Product catalog |
| `kasir_transactions` | Transaction[] | Transaction history |

**Rationale:**
- Enables data persistence across page refreshes without backend
- Products added in Stok page appear in Transaksi page
- Transactions recorded in Transaksi page appear in Laporan pages
- Data can be reset by clearing localStorage

---

## 4. Keyboard Shortcuts

### Decision: F2/F9/Enter per Design System

**UC-002 User Flow:** Ctrl+C for search, Ctrl+B for payment

**DS Section 13:** F2 for search, F9 for payment, Enter for print

**Implementation:** F2, F9, Enter per Design System (SoT-3)

**Rationale:**
- Design System (SoT-3) is the authoritative source for interaction patterns
- F2/F9 are standard POS terminal shortcuts
- Ctrl+C conflicts with browser copy function
- DS takes precedence over UC for keyboard shortcuts

---

## 5. Product Categories

### Decision: Added Kategori field to product form

**SRS/UC-004:** Form fields are Nama Barang, Harga Jual, Kuantitas Stok Awal

**Implementation:** Added Kategori field (e.g., Minuman, Makanan)

**Rationale:**
- Product data model in SRS Section 4.1 includes category implicitly
- Category enables better product filtering and organization
- Existing dummy data already includes categories
- Enhances demonstration of search functionality

---

## 6. Stock Badge Colors

### Decision: Amber for low stock, Red for empty

**DS Section 4.3:**
- Warning (1-5 stock): amber-500 (#F59E0B)
- Error (0 stock): red-500 (#EF4444)

**Implementation:** Consistent with DS specification

**Note:** Some initial implementation used yellow for warning. Corrected to amber per DS.

---

## 7. Modal Width

### Decision: 500px max-width

**DS Section 9.3:** Max-width 500px for modal dialogs

**Implementation:** `max-w-[500px]` (Tailwind arbitrary value)

**Note:** Previous implementation used `max-w-md` (448px). Updated to match DS exactly.

---

## 8. Responsive Sidebar Behavior

### Decision: Auto-collapse on tablet

**DS Section 12:**
- Desktop (≥1024px): Full sidebar (260px)
- Tablet (768-1023px): Collapsed sidebar (80px, icon-only)
- Mobile (<768px): Hidden sidebar, hamburger menu

**Implementation:** `useAutoCollapse` hook with window resize listener

**Rationale:** Matches DS specification for optimal tablet UX.

---

## 9. Transaction Detail Modal

### Decision: Added detail modal on row click

**UC-005 AF-002:** Click transaction row to see detail

**Implementation:** Modal showing transaction items, quantities, subtotals

**Rationale:** Required by User Flow specification for daily report drill-down.

---

## 10. Empty State Messages

### Decision: DS-specified copy for empty states

**DS Section 11.2:** "Produk tidak ditemukan. Pastikan ejaan nama barang sudah benar atau daftarkan produk baru di menu Kelola Stok."

**Implementation:** Used DS exact copy with search icon illustration

**Rationale:** Consistent with Design System specification.

---

## 11. Print Receipt

### Decision: Browser print dialog with print CSS

**SRS Requirement:** Pencetakan struk memanfaatkan fitur dialog print bawaan browser

**Implementation:**
- `window.print()` triggers browser print dialog
- CSS `@media print` hides UI, shows only receipt area
- `.print-area` class wraps receipt content

**Trade-off:** Real thermal printer integration would require backend and printer driver support.

---

## 12. Error Handling

### Decision: Client-side validation only

**SRS/UC Flows:** Server error handling (EF-003, EF-001)

**Implementation:** All validation is client-side. No server error simulation.

**Rationale:** Backend is out of scope for this frontend prototype. Validation messages match UC specifications.

---

## 13. Monthly Report Data

### Decision: Filter from transaction history

**UC-006:** Monthly report from accumulated daily reports

**Implementation:** Transactions filtered by date, grouped by month/year

**Rationale:** Demonstrates the filtering concept without requiring pre-aggregated monthly data.

---

## 14. Sidebar Navigation Order

### Decision: Transaksi, Kelola Stok, Laporan Harian, Laporan Bulanan

**IA Section 3.1:** Matches navigation tree specification

**Implementation:** Exact order per IA document

---

## 15. Known Limitations

| Limitation | Impact | Mitigation |
|------------|--------|------------|
| No real backend | Data lost on localStorage clear | Documented in README |
| No real authentication | Any credentials work with dummy check | Demo credentials documented |
| No real print integration | Uses browser print dialog | Acceptable for prototype |
| No offline support | Requires browser | Not in SRS scope |
| No multi-user | Single session at a time | Not in SRS scope |

---

## 16. Source of Truth Compliance Summary

| SoT | Document | Compliance Status |
|-----|----------|-------------------|
| SoT-1 | SRS v0.2 | ✅ All in-scope features implemented |
| SoT-2 | Information Architecture | ✅ All routes, pages, navigation match |
| SoT-3 | Design System | ✅ Colors, typography, components match |
| SoT-4 | User Flows | ✅ UC-001 to UC-006 flows implemented |

---

## 17. Revision History

| Version | Date | Author | Description |
|---------|------|--------|-------------|
| 1.0 | 2026-06-22 | AI Developer | Initial implementation notes |
