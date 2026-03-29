# 🏋️ IronForge Gym — Full Stack Website

A complete gym website with frontend, REST API backend, and SQLite database.

---

## 📁 Project Structure

```
gym-website/
├── frontend/
│   ├── index.html      # Main website (hero, about, classes, trainers, plans, contact)
│   ├── styles.css      # Dark & aggressive design system
│   └── app.js          # Frontend logic, API calls, animations
├── backend/
│   └── server.js       # Express REST API (all routes)
├── database/
│   ├── seed.js         # Database seeder with sample data
│   └── ironforge.db    # SQLite DB (auto-created on start)
├── package.json
└── README.md
```

---

## 🚀 Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Seed the database (optional, for sample data)
```bash
npm run seed
```

### 3. Start the server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

### 4. Open the website
Visit: **http://localhost:3000**

---

## 🗄️ Database Schema

| Table | Description |
|-------|-------------|
| `members` | Gym members — name, email, plan, status |
| `trainers` | Staff/trainer profiles |
| `classes` | Available class types |
| `schedule` | Weekly timetable with status |
| `bookings` | Member ↔ schedule bookings |
| `contact_messages` | Contact form submissions |

---

## 🔗 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/members` | List members (supports ?plan=Elite&status=active&search=) |
| POST | `/api/members` | Register new member |
| GET | `/api/members/:id` | Get single member |
| PATCH | `/api/members/:id` | Update member |
| DELETE | `/api/members/:id` | Remove member |
| GET | `/api/trainers` | List all trainers |
| POST | `/api/trainers` | Add trainer |
| GET | `/api/classes` | List all classes |
| POST | `/api/classes` | Add class |
| GET | `/api/schedule?day=Mon` | Get schedule (optional day filter) |
| GET | `/api/bookings?member_id=1` | List bookings |
| POST | `/api/bookings` | Book a class |
| DELETE | `/api/bookings/:id` | Cancel booking |
| POST | `/api/contact` | Submit contact message |
| GET | `/api/contact` | List messages (admin) |
| GET | `/api/stats` | Dashboard summary stats |

---

## 🎨 Website Sections

- **Hero** — Full-screen with animated stats counter
- **About** — Gym story, features, visual layout
- **Classes** — 6 class types with image cards
- **Schedule** — Day-tabbed weekly timetable
- **Trainers** — Team profile cards
- **Transformations** — Before/after gallery
- **Membership Plans** — Starter / Elite / Legend pricing
- **Testimonials** — Member reviews
- **Contact** — Form + location info
- **Footer** — Links, socials, branding

---

## 💡 Customization

- Change gym name: Search & replace `IronForge` in all files
- Update address/phone: Edit `index.html` contact section
- Add classes: Update `classes` array in `app.js` and seed DB
- Change colors: Edit CSS variables in `styles.css` (`:root`)
- Connect payment gateway: Extend the `/api/members` POST route

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Node.js, Express.js |
| Database | SQLite (via better-sqlite3) |
| Fonts | Bebas Neue, Barlow Condensed |
| Images | Unsplash (free to use) |
