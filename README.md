# InsightFlow — Business Analytics Dashboard

[![CI](https://github.com/imravi12/insightflow/actions/workflows/ci.yml/badge.svg)](https://github.com/imravi12/insightflow/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

InsightFlow is a responsive SaaS business analytics dashboard built with **React 19, TypeScript, Tailwind CSS v4, Recharts, and Zustand**. It provides interactive KPI monitoring, multi-currency synchronization, revenue charts, customer and product CRUD workflows, transaction sorting/filtering, and CSV exports.

**Live Application:** [https://insightflows.vercel.app/dashboard](https://insightflows.vercel.app/dashboard)

![InsightFlow Dashboard Preview](./docs/preview.png)

---

## Key Features

- **Interactive Analytics & Year Switcher:** Monthly revenue vs. expense area charts, channel breakdowns, and `2025` / `2026` comparison views powered by Recharts.
- **Global Currency & Profile Sync:** Persisted Zustand settings store (`USD`, `INR`, `EUR`, `GBP`, profile name/initials) updating all KPIs, charts, tables, and the navbar in real time.
- **Customer & Product Management (CRUD):** Add, edit, delete, search, filter, and paginate records with accessible labels, inline validation errors, and `localStorage` persistence.
- **Transactions & Reports:** Numeric amount sorting, status filters, column-toggling report views (`All Reports`, `Revenue Report`, `Orders Report`), and instant CSV downloads.
- **Responsive Navigation & Theme:** Slide-over mobile navigation drawer, sticky desktop sidebar, interactive notifications popover, and persisted Light/Dark mode.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Core** | React 19, TypeScript, Vite |
| **UI & Styling** | Tailwind CSS v4, Lucide React |
| **Charts & State** | Recharts, Zustand (persisted settings & theme stores), React Router DOM |
| **Tooling & CI** | ESLint 10, `tsc`, GitHub Actions, Vercel |

---

## Project Structure

```text
insightflow/
├── .github/workflows/ci.yml
├── public/
├── src/
│   ├── components/            # Navbar, Sidebar, RevenueChart, StatCard
│   ├── data/                  # Dashboard, customer, and product datasets
│   ├── layouts/               # Responsive DashboardLayout
│   ├── pages/                 # Dashboard, Analytics, Customers, Transactions, Products, Reports, Settings
│   ├── store/                 # Zustand persisted theme & settings stores
│   ├── utils/                 # Currency formatters & CSV export helper
│   ├── App.tsx
│   └── main.tsx
└── LICENSE
```

---

## Application Pages

| Page | Description |
|---|---|
| `/dashboard` | KPI overview, year-switchable revenue chart, recent transactions modal & CSV export |
| `/analytics` | Period-based (`7d`, `30d`, `12m`) revenue, expense, channel, and category charts |
| `/customers` | Customer CRUD with inline validation, status filter, and pagination |
| `/transactions` | Searchable, filterable, numerically sortable ledger with CSV export |
| `/products` | Inventory KPIs, currency-synced pricing, category filter, and CRUD modal |
| `/reports` | Date-range metrics, column filtering (`Revenue` / `Orders`), and CSV export |
| `/settings` | Account profile, global currency (`USD`/`INR`/`EUR`/`GBP`), timezone, and alert preferences |

---

## Local Setup

```bash
git clone https://github.com/imravi12/insightflow.git
cd insightflow
npm install
npm run dev
```

### Verification Scripts

```bash
npm run lint     # ESLint checks
npm test         # Vitest unit tests
npm run build    # TypeScript check + Vite production build
```

---

## Author

**Ravikant Kumar** — Full-Stack MERN & TypeScript Developer
- Portfolio: [https://ravikantkumar-portfolio.vercel.app](https://ravikantkumar-portfolio.vercel.app)
- GitHub: [https://github.com/imravi12](https://github.com/imravi12)
- LinkedIn: [https://linkedin.com/in/Ravi1201](https://linkedin.com/in/Ravi1201)
