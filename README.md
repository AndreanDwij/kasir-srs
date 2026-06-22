# Aplikasi Kasir Toko - Frontend Prototype

Web-Based Point of Sale (POS) system prototype for retail shop cashier operations.

## Tech Stack

- **Framework:** Next.js 16 (React 19)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **State Management:** React Context API
- **Data Persistence:** localStorage
- **Font:** Noto Sans (Google Fonts)

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
# http://localhost:3000
```

## Build for Production

```bash
npm run build
npm start
```

## Login Credentials

| Field | Value |
|-------|-------|
| Username | `kasir` |
| Password | `123456` |

## Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Redirector | Auto-redirects based on login status |
| `/login` | Login | Authentication page |
| `/transaksi` | POS Terminal | Main transaction interface (default after login) |
| `/stok` | Kelola Stok | Product inventory management |
| `/laporan/harian` | Laporan Harian | Daily revenue & stock report |
| `/laporan/bulanan` | Laporan Bulanan | Monthly revenue report with filter |

## Keyboard Shortcuts

| Key | Action | Page |
|-----|--------|------|
| `F2` | Focus search input | POS Terminal |
| `F9` | Open payment dialog | POS Terminal |
| `Enter` | Confirm payment / print receipt | POS Terminal |
| `Escape` | Close modal | Any |

## Testing the Prototype

### 1. Login Flow
1. Open `http://localhost:3000`
2. Enter username: `kasir` and password: `123456`
3. Click "Masuk" - you should be redirected to `/transaksi`

### 2. Transaction Flow (UC-002)
1. On POS Terminal, click a product card to add to cart
2. Use `+` / `-` buttons to adjust quantity
3. Click "Bayar (F9)" to open payment dialog
4. Enter payment amount >= total
5. Click "Cetak Struk (Enter)" or press Enter
6. Receipt dialog appears - click "Cetak Struk" to print

### 3. Add Product Flow (UC-004)
1. Navigate to "Kelola Stok" via sidebar
2. Click "Tambah Barang" button
3. Fill in: Nama Barang, Kategori, Harga Jual, Stok Awal
4. Click "Simpan"
5. New product appears in table and POS Terminal catalog

### 4. Daily Report Flow (UC-005)
1. Navigate to "Laporan Harian" via sidebar
2. View KPI cards: Total Pendapatan, Total Transaksi, Rata-rata, Stok Menipis
3. Click a transaction row to see detail modal
4. View stock status table with color indicators

### 5. Monthly Report Flow (UC-006)
1. Navigate to "Laporan Bulanan" via sidebar
2. Use dropdown filters to select month/year
3. View filtered revenue data and transaction details

## Reset localStorage

To reset all data to defaults:

```javascript
// Open browser console (F12) and run:
localStorage.removeItem('kasir_products');
localStorage.removeItem('kasir_transactions');
localStorage.removeItem('kasir_session');
location.reload();
```

Or clear all localStorage for this site via browser DevTools:
1. Open DevTools (F12)
2. Go to Application tab
3. Click "Clear site data" under Storage

## Project Structure

```
pos_kasir_srs/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── page.tsx                  # Root redirector
│   │   ├── layout.tsx                # Root layout with Providers
│   │   ├── not-found.tsx             # 404 page
│   │   ├── globals.css               # Design tokens & global styles
│   │   ├── login/page.tsx            # UC-001: Login
│   │   └── (dashboard)/              # Authenticated routes
│   │       ├── layout.tsx            # Dashboard layout with auth guard
│   │       ├── transaksi/page.tsx    # UC-002/003: POS Terminal
│   │       ├── stok/page.tsx         # UC-004: Stock Management
│   │       └── laporan/
│   │           ├── harian/page.tsx   # UC-005: Daily Report
│   │           └── bulanan/page.tsx  # UC-006: Monthly Report
│   ├── components/                   # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Table.tsx
│   │   ├── Sidebar.tsx
│   │   ├── TopBar.tsx
│   │   └── Providers.tsx
│   └── contexts/                     # React Context providers
│       ├── AuthContext.tsx            # Authentication state
│       └── AppContext.tsx             # Products & transactions state
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config.ts
```

## Design System

This prototype follows the Design System (SoT-3) specifications:

- **Primary Color:** Emerald (#059669)
- **Font:** Noto Sans
- **Border Radius:** 8px (rounded-lg)
- **Shadows:** soft shadows for cards, medium for panels, large for modals
- **Responsive:** Desktop (≥1024px), Tablet (768-1023px), Mobile (<768px)

## Source of Truth Documents

| SoT | Document | Purpose |
|-----|----------|---------|
| SoT-1 | SRS v0.2 | System requirements & features |
| SoT-2 | Information Architecture | Routes, pages, navigation |
| SoT-3 | Design System | Visual styles, colors, components |
| SoT-4 | User Flows | UC-001 to UC-006 interaction flows |

## License

Internal prototype for demonstration purposes only.
