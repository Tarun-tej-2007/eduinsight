# EduInsight — Action Intelligence Dashboard

A production-ready MERN stack application for District Education Officers (DEOs) to analyse ASER learning outcome data across Indian states.

---

## Tech Stack

| Layer     | Technology                                          |
|-----------|-----------------------------------------------------|
| Frontend  | React 18 + Vite, Tailwind CSS, Framer Motion, Recharts, hls.js, lucide-react |
| Backend   | Node.js + Express (ESM)                             |
| Database  | MongoDB + Mongoose                                  |
| Fonts     | Syne (display), DM Sans (body), JetBrains Mono      |

---

## Folder Structure

```
eduinsight/
├── server/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   └── dataController.js  # All business logic
│   ├── models/
│   │   └── AserData.js        # Mongoose schema
│   ├── routes/
│   │   └── index.js           # API routes
│   ├── index.js               # Express entry point
│   ├── seed.js                # Database seeder (20 states × 6 years × 6 grades)
│   ├── package.json
│   └── .env.example
│
└── client/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx         # Fixed glass navbar
    │   │   ├── Hero.jsx           # Hero section with badges, headline, buttons
    │   │   ├── VideoPlayer.jsx    # hls.js video player (Mux HLS stream)
    │   │   ├── Dashboard.jsx      # Main dashboard section
    │   │   ├── KPI.jsx            # 3 KPI glass cards
    │   │   ├── Filters.jsx        # State / Year / Grade / Category dropdowns
    │   │   ├── ChartComponents.jsx # Bar, Line, Donut charts (Recharts)
    │   │   └── PriorityPanel.jsx  # Risk-ranked state list
    │   ├── hooks/
    │   │   └── useDashboard.js    # All data fetching logic
    │   ├── utils/
    │   │   └── api.js             # Axios instance + endpoint helpers
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## MongoDB Schema — `aserData` Collection

```js
{
  year:        Number,   // e.g. 2022
  state:       String,   // e.g. "Bihar"
  grade:       String,   // "Grade 3" … "Grade 8"
  category:    String,   // "Reading" | "Arithmetic"
  level:       String,   // "Paragraph" | "Story" | "Subtraction" | "Division"
  percentage:  Number,   // 0–100
  gradeScore:  String,   // "A" | "B" | "C" | "D" | "F"
}
```

---

## API Reference

| Method | Endpoint                         | Description                            |
|--------|----------------------------------|----------------------------------------|
| GET    | `/api/data`                      | All records                            |
| GET    | `/api/data/filter`               | Filtered by state, year, grade, category |
| GET    | `/api/data/meta`                 | Distinct values for filter dropdowns   |
| GET    | `/api/analytics/kpi`             | avgReading, avgArithmetic, belowGradePercentage |
| GET    | `/api/analytics/risk`            | All states classified High/Medium/Low  |
| GET    | `/api/analytics/trends`          | Year-over-year trend data per category |
| GET    | `/api/analytics/grade-distribution` | Grade A–F count breakdown           |

### Filter Parameters (query string)
- `state` — e.g. `?state=Bihar`
- `year` — e.g. `?year=2022`
- `grade` — e.g. `?grade=Grade 5`
- `category` — `Reading` | `Arithmetic`

### Risk Classification Logic
| Risk Level | Condition |
|------------|-----------|
| High       | belowGradeRate ≥ 50% **or** avgPercentage < 40 |
| Medium     | belowGradeRate ≥ 25% **or** avgPercentage < 65 |
| Low        | Everything else |

---

## Setup Instructions

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally or MongoDB Atlas connection string

---

### 1. Clone & install

```bash
git clone <repo-url>
cd eduinsight
```

### 2. Backend setup

```bash
cd server
cp .env.example .env
# Edit .env — set your MONGO_URI
npm install
```

### 3. Seed the database

```bash
npm run seed
# Inserts ~2880 realistic ASER records across 20 states
```

### 4. Start the backend

```bash
npm run dev
# Server runs on http://localhost:5000
```

### 5. Frontend setup

```bash
cd ../client
npm install
npm run dev
# App runs on http://localhost:5173
```

The Vite dev server proxies `/api` → `http://localhost:5000` automatically.

---

## Environment Variables

### `/server/.env`
```
MONGO_URI=mongodb://localhost:27017/eduinsight
PORT=5000
```

---

## UI Design System

| Element       | Spec |
|---------------|------|
| Background    | `#000000` solid black |
| Cards         | `bg-white/5 backdrop-blur-md border border-white/10` glass |
| Font Display  | Syne (800 weight for headlines) |
| Font Body     | DM Sans |
| Font Mono     | JetBrains Mono (data, labels, tags) |
| Animations    | Framer Motion fade-up with stagger |
| Charts        | Recharts with custom dark tooltips |
| Video         | HLS stream via hls.js (Mux CDN) |

---

## Production Build

```bash
# Frontend
cd client && npm run build
# Output: client/dist/

# Backend  
cd server && npm start
```

Serve `client/dist` statically from Express or any CDN.

---

## Key Design Decisions

- **No mock data** — all KPIs, charts, and risk rankings come from live MongoDB aggregations
- **Compound indexes** on `(state, year)` and `(category, grade)` for fast filtering
- **hls.js** with `enableWorker: false` for CSP-safe HLS playback; destroyed on unmount
- **useDashboard hook** batches 5 API calls in `Promise.all` on filter change
- **Risk algorithm** uses both absolute (avgPercentage) and relative (belowGradeRate) metrics for robust classification
