// ================================
// IRONFORGE GYM — BACKEND SERVER
// Node.js + Express + SQLite
// ================================

const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, '../database/ironforge.db');

// ---- MIDDLEWARE ----
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// ---- DATABASE ----
const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS members (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    email       TEXT UNIQUE NOT NULL,
    phone       TEXT,
    age         INTEGER,
    goal        TEXT,
    plan        TEXT NOT NULL DEFAULT 'Starter',
    status      TEXT NOT NULL DEFAULT 'active',
    joined_at   DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS trainers (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    role        TEXT NOT NULL,
    bio         TEXT,
    email       TEXT UNIQUE,
    phone       TEXT,
    specialties TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS classes (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    category    TEXT NOT NULL,
    description TEXT,
    duration    INTEGER NOT NULL,
    intensity   TEXT NOT NULL,
    trainer_id  INTEGER REFERENCES trainers(id),
    max_capacity INTEGER DEFAULT 20,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS schedule (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id    INTEGER REFERENCES classes(id) ON DELETE CASCADE,
    day_of_week TEXT NOT NULL,
    start_time  TEXT NOT NULL,
    status      TEXT DEFAULT 'open',
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id   INTEGER REFERENCES members(id) ON DELETE CASCADE,
    schedule_id INTEGER REFERENCES schedule(id) ON DELETE CASCADE,
    booked_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(member_id, schedule_id)
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    email       TEXT NOT NULL,
    phone       TEXT,
    interest    TEXT,
    message     TEXT,
    is_read     INTEGER DEFAULT 0,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed default trainers if none exist
const trainerCount = db.prepare('SELECT COUNT(*) as count FROM trainers').get();
if (trainerCount.count === 0) {
  const insertTrainer = db.prepare(
    'INSERT INTO trainers (name, role, bio, email, specialties) VALUES (?, ?, ?, ?, ?)'
  );
  const seedTrainers = db.transaction(() => {
    insertTrainer.run('Arjun Mehta', 'Head Coach & Powerlifting Specialist',
      'National-level powerlifter. 12 years coaching experience. Certified NSCA-CSCS.',
      'arjun@ironforge.in', 'Powerlifting,Strength Training');
    insertTrainer.run('Pooja Sharma', 'CrossFit & HIIT Coach',
      'CrossFit Level 2 certified. Former national sprinter.',
      'pooja@ironforge.in', 'CrossFit,HIIT,Cardio');
    insertTrainer.run('Deepak Yadav', 'Boxing & Combat Fitness',
      'State-level boxing champion. 8 years coaching.',
      'deepak@ironforge.in', 'Boxing,Combat Sports');
    insertTrainer.run('Kavya Nair', 'Yoga, Mobility & Recovery',
      'RYT-500 certified yoga instructor. Functional movement specialist.',
      'kavya@ironforge.in', 'Yoga,Mobility,Recovery');
  });
  seedTrainers();
  console.log('✓ Seeded default trainers');
}

// =========================================
//  ROUTES — MEMBERS
// =========================================

// GET all members
app.get('/api/members', (req, res) => {
  try {
    const { plan, status, search } = req.query;
    let query = 'SELECT * FROM members WHERE 1=1';
    const params = [];

    if (plan) { query += ' AND plan = ?'; params.push(plan); }
    if (status) { query += ' AND status = ?'; params.push(status); }
    if (search) {
      query += ' AND (name LIKE ? OR email LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    query += ' ORDER BY joined_at DESC';

    const members = db.prepare(query).all(...params);
    res.json({ success: true, data: members, count: members.length });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET single member
app.get('/api/members/:id', (req, res) => {
  const member = db.prepare('SELECT * FROM members WHERE id = ?').get(req.params.id);
  if (!member) return res.status(404).json({ success: false, error: 'Member not found' });
  res.json({ success: true, data: member });
});

// POST create member (registration)
app.post('/api/members', (req, res) => {
  const { name, email, phone, age, goal, plan } = req.body;
  if (!name || !email) {
    return res.status(400).json({ success: false, error: 'Name and email are required' });
  }
  const validPlans = ['Starter', 'Elite', 'Legend'];
  const memberPlan = validPlans.includes(plan) ? plan : 'Starter';

  try {
    const stmt = db.prepare(
      'INSERT INTO members (name, email, phone, age, goal, plan) VALUES (?, ?, ?, ?, ?, ?)'
    );
    const result = stmt.run(name, email.toLowerCase(), phone || null, age || null, goal || null, memberPlan);
    const newMember = db.prepare('SELECT * FROM members WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json({ success: true, data: newMember, message: 'Welcome to IronForge!' });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint')) {
      return res.status(409).json({ success: false, error: 'Email already registered. Please contact us.' });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

// PATCH update member
app.patch('/api/members/:id', (req, res) => {
  const { name, phone, age, goal, plan, status } = req.body;
  const member = db.prepare('SELECT * FROM members WHERE id = ?').get(req.params.id);
  if (!member) return res.status(404).json({ success: false, error: 'Member not found' });

  const updated = {
    name: name || member.name,
    phone: phone !== undefined ? phone : member.phone,
    age: age !== undefined ? age : member.age,
    goal: goal !== undefined ? goal : member.goal,
    plan: plan || member.plan,
    status: status || member.status,
  };

  db.prepare(
    'UPDATE members SET name=?, phone=?, age=?, goal=?, plan=?, status=? WHERE id=?'
  ).run(updated.name, updated.phone, updated.age, updated.goal, updated.plan, updated.status, req.params.id);

  const result = db.prepare('SELECT * FROM members WHERE id = ?').get(req.params.id);
  res.json({ success: true, data: result });
});

// DELETE member
app.delete('/api/members/:id', (req, res) => {
  const info = db.prepare('DELETE FROM members WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ success: false, error: 'Member not found' });
  res.json({ success: true, message: 'Member removed' });
});

// =========================================
//  ROUTES — TRAINERS
// =========================================

app.get('/api/trainers', (req, res) => {
  const trainers = db.prepare('SELECT * FROM trainers ORDER BY name').all();
  res.json({ success: true, data: trainers });
});

app.get('/api/trainers/:id', (req, res) => {
  const trainer = db.prepare('SELECT * FROM trainers WHERE id = ?').get(req.params.id);
  if (!trainer) return res.status(404).json({ success: false, error: 'Trainer not found' });
  res.json({ success: true, data: trainer });
});

app.post('/api/trainers', (req, res) => {
  const { name, role, bio, email, phone, specialties } = req.body;
  if (!name || !role) return res.status(400).json({ success: false, error: 'Name and role required' });
  try {
    const result = db.prepare(
      'INSERT INTO trainers (name, role, bio, email, phone, specialties) VALUES (?,?,?,?,?,?)'
    ).run(name, role, bio || null, email || null, phone || null, specialties || null);
    res.status(201).json({ success: true, data: db.prepare('SELECT * FROM trainers WHERE id=?').get(result.lastInsertRowid) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// =========================================
//  ROUTES — CLASSES
// =========================================

app.get('/api/classes', (req, res) => {
  const classes = db.prepare(`
    SELECT c.*, t.name as trainer_name, t.role as trainer_role
    FROM classes c
    LEFT JOIN trainers t ON c.trainer_id = t.id
    ORDER BY c.name
  `).all();
  res.json({ success: true, data: classes });
});

app.post('/api/classes', (req, res) => {
  const { name, category, description, duration, intensity, trainer_id, max_capacity } = req.body;
  if (!name || !category || !duration || !intensity) {
    return res.status(400).json({ success: false, error: 'Name, category, duration, intensity required' });
  }
  try {
    const result = db.prepare(
      'INSERT INTO classes (name, category, description, duration, intensity, trainer_id, max_capacity) VALUES (?,?,?,?,?,?,?)'
    ).run(name, category, description || null, duration, intensity, trainer_id || null, max_capacity || 20);
    res.status(201).json({ success: true, data: db.prepare('SELECT * FROM classes WHERE id=?').get(result.lastInsertRowid) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// =========================================
//  ROUTES — SCHEDULE
// =========================================

app.get('/api/schedule', (req, res) => {
  const { day } = req.query;
  let query = `
    SELECT s.*, c.name as class_name, c.duration, c.intensity,
           t.name as trainer_name
    FROM schedule s
    JOIN classes c ON s.class_id = c.id
    LEFT JOIN trainers t ON c.trainer_id = t.id
  `;
  const params = [];
  if (day) { query += ' WHERE s.day_of_week = ?'; params.push(day); }
  query += ' ORDER BY s.day_of_week, s.start_time';

  const items = db.prepare(query).all(...params);
  res.json({ success: true, data: items });
});

// =========================================
//  ROUTES — BOOKINGS
// =========================================

app.get('/api/bookings', (req, res) => {
  const { member_id } = req.query;
  let query = `
    SELECT b.*, m.name as member_name, m.email as member_email,
           c.name as class_name, s.day_of_week, s.start_time
    FROM bookings b
    JOIN members m ON b.member_id = m.id
    JOIN schedule s ON b.schedule_id = s.id
    JOIN classes c ON s.class_id = c.id
  `;
  const params = [];
  if (member_id) { query += ' WHERE b.member_id = ?'; params.push(member_id); }
  query += ' ORDER BY b.booked_at DESC';

  const bookings = db.prepare(query).all(...params);
  res.json({ success: true, data: bookings });
});

app.post('/api/bookings', (req, res) => {
  const { member_id, schedule_id } = req.body;
  if (!member_id || !schedule_id) {
    return res.status(400).json({ success: false, error: 'member_id and schedule_id required' });
  }
  try {
    const result = db.prepare(
      'INSERT INTO bookings (member_id, schedule_id) VALUES (?, ?)'
    ).run(member_id, schedule_id);
    res.status(201).json({ success: true, message: 'Class booked successfully!', id: result.lastInsertRowid });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint')) {
      return res.status(409).json({ success: false, error: 'Already booked for this class' });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/bookings/:id', (req, res) => {
  const info = db.prepare('DELETE FROM bookings WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ success: false, error: 'Booking not found' });
  res.json({ success: true, message: 'Booking cancelled' });
});

// =========================================
//  ROUTES — CONTACT
// =========================================

app.post('/api/contact', (req, res) => {
  const { name, email, phone, interest, message } = req.body;
  if (!name || !email) {
    return res.status(400).json({ success: false, error: 'Name and email are required' });
  }
  try {
    db.prepare(
      'INSERT INTO contact_messages (name, email, phone, interest, message) VALUES (?,?,?,?,?)'
    ).run(name, email, phone || null, interest || null, message || null);
    res.status(201).json({ success: true, message: 'Message received! We\'ll reply within 24 hours.' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/contact', (req, res) => {
  const msgs = db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all();
  res.json({ success: true, data: msgs });
});

// =========================================
//  ROUTES — STATS (Dashboard)
// =========================================

app.get('/api/stats', (req, res) => {
  const totalMembers = db.prepare('SELECT COUNT(*) as count FROM members').get().count;
  const activeMembers = db.prepare("SELECT COUNT(*) as count FROM members WHERE status='active'").get().count;
  const planBreakdown = db.prepare("SELECT plan, COUNT(*) as count FROM members GROUP BY plan").all();
  const totalBookings = db.prepare('SELECT COUNT(*) as count FROM bookings').get().count;
  const unreadMessages = db.prepare("SELECT COUNT(*) as count FROM contact_messages WHERE is_read=0").get().count;
  const recentMembers = db.prepare("SELECT name, email, plan, joined_at FROM members ORDER BY joined_at DESC LIMIT 5").all();

  res.json({
    success: true,
    data: {
      totalMembers,
      activeMembers,
      planBreakdown,
      totalBookings,
      unreadMessages,
      recentMembers,
    }
  });
});

// ---- SERVE FRONTEND ----
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ---- START ----
app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════╗
  ║   IRONFORGE GYM API SERVER     ║
  ╠════════════════════════════════╣
  ║  Port    : ${PORT}                ║
  ║  Database: ironforge.db        ║
  ║  Status  : RUNNING 🔥          ║
  ╚════════════════════════════════╝
  
  API Endpoints:
  GET  /api/members          - List all members
  POST /api/members          - Register new member
  GET  /api/trainers         - List trainers
  GET  /api/classes          - List classes
  GET  /api/schedule?day=Mon - Class schedule
  POST /api/bookings         - Book a class
  POST /api/contact          - Submit contact form
  GET  /api/stats            - Dashboard stats
  `);
});

module.exports = app;
