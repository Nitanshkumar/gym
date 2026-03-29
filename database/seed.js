// ================================
// IRONFORGE GYM — DATABASE SEEDER
// Run: node database/seed.js
// ================================

const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DB_DIR = path.join(__dirname);
const DB_PATH = path.join(DB_DIR, 'ironforge.db');

if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
if (fs.existsSync(DB_PATH)) fs.unlinkSync(DB_PATH); // Reset for clean seed

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// ---- CREATE TABLES ----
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
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    name         TEXT NOT NULL,
    category     TEXT NOT NULL,
    description  TEXT,
    duration     INTEGER NOT NULL,
    intensity    TEXT NOT NULL,
    trainer_id   INTEGER REFERENCES trainers(id),
    max_capacity INTEGER DEFAULT 20,
    created_at   DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS schedule (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id     INTEGER REFERENCES classes(id) ON DELETE CASCADE,
    day_of_week  TEXT NOT NULL,
    start_time   TEXT NOT NULL,
    status       TEXT DEFAULT 'open',
    created_at   DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id    INTEGER REFERENCES members(id) ON DELETE CASCADE,
    schedule_id  INTEGER REFERENCES schedule(id) ON DELETE CASCADE,
    booked_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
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

// ---- SEED TRAINERS ----
const insertTrainer = db.prepare(
  'INSERT INTO trainers (name, role, bio, email, phone, specialties) VALUES (?,?,?,?,?,?)'
);
const trainerIds = {};
const trainersData = [
  ['Arjun Mehta', 'Head Coach & Powerlifting Specialist',
   'National-level powerlifter. 12 years coaching experience. Certified NSCA-CSCS.',
   'arjun@ironforge.in', '+91 98001 00001', 'Powerlifting,Strength Training'],
  ['Pooja Sharma', 'CrossFit & HIIT Coach',
   'CrossFit Level 2 certified. Former national sprinter. Metabolic conditioning expert.',
   'pooja@ironforge.in', '+91 98001 00002', 'CrossFit,HIIT,Cardio'],
  ['Deepak Yadav', 'Boxing & Combat Fitness',
   'State-level boxing champion. 8 years coaching. Combines technique with brutal conditioning.',
   'deepak@ironforge.in', '+91 98001 00003', 'Boxing,Combat Sports'],
  ['Kavya Nair', 'Yoga, Mobility & Recovery',
   'RYT-500 certified yoga instructor. Functional movement specialist. Injury prevention expert.',
   'kavya@ironforge.in', '+91 98001 00004', 'Yoga,Mobility,Recovery'],
];

const seedTrainers = db.transaction(() => {
  trainersData.forEach(([name, ...rest]) => {
    const result = insertTrainer.run(name, ...rest);
    trainerIds[name] = result.lastInsertRowid;
  });
});
seedTrainers();
console.log('✓ Trainers seeded');

// ---- SEED CLASSES ----
const insertClass = db.prepare(
  'INSERT INTO classes (name, category, description, duration, intensity, trainer_id, max_capacity) VALUES (?,?,?,?,?,?,?)'
);
const classIds = {};
const classesData = [
  ['Powerlifting', 'STRENGTH', 'Build raw strength with squat, bench, and deadlift programming.', 60, 'HIGH', trainerIds['Arjun Mehta'], 15],
  ['CrossFit WOD', 'FUNCTIONAL', 'High-intensity functional movements combining Olympic lifts and gymnastics.', 45, 'EXTREME', trainerIds['Pooja Sharma'], 20],
  ['Boxing', 'COMBAT', 'Technical boxing fundamentals, combinations, pad work, and cardio.', 60, 'HIGH', trainerIds['Deepak Yadav'], 16],
  ['HIIT Blast', 'CARDIO', 'Maximum calorie burn with high-intensity intervals. Fat shredding in 30 minutes.', 30, 'EXTREME', trainerIds['Pooja Sharma'], 25],
  ['Yoga & Mobility', 'RECOVERY', 'Flexibility, joint health, and mindfulness for every athlete.', 60, 'LOW', trainerIds['Kavya Nair'], 20],
  ['Bodybuilding', 'HYPERTROPHY', 'Isolation and compound movements for maximum muscle growth.', 75, 'MEDIUM', trainerIds['Arjun Mehta'], 18],
];

const seedClasses = db.transaction(() => {
  classesData.forEach(([name, ...rest]) => {
    const result = insertClass.run(name, ...rest);
    classIds[name] = result.lastInsertRowid;
  });
});
seedClasses();
console.log('✓ Classes seeded');

// ---- SEED SCHEDULE ----
const insertSchedule = db.prepare(
  'INSERT INTO schedule (class_id, day_of_week, start_time, status) VALUES (?,?,?,?)'
);
const scheduleData = [
  [classIds['Powerlifting'], 'Mon', '06:00', 'open'],
  [classIds['HIIT Blast'], 'Mon', '08:00', 'filling'],
  [classIds['Yoga & Mobility'], 'Mon', '10:00', 'open'],
  [classIds['CrossFit WOD'], 'Mon', '18:00', 'full'],
  [classIds['Boxing'], 'Mon', '20:00', 'open'],
  [classIds['Bodybuilding'], 'Tue', '06:00', 'open'],
  [classIds['Boxing'], 'Tue', '09:00', 'filling'],
  [classIds['HIIT Blast'], 'Tue', '11:00', 'open'],
  [classIds['Powerlifting'], 'Tue', '19:00', 'open'],
  [classIds['Yoga & Mobility'], 'Tue', '20:30', 'open'],
  [classIds['CrossFit WOD'], 'Wed', '06:00', 'filling'],
  [classIds['Yoga & Mobility'], 'Wed', '08:00', 'open'],
  [classIds['Bodybuilding'], 'Wed', '10:00', 'open'],
  [classIds['Boxing'], 'Wed', '18:00', 'full'],
  [classIds['HIIT Blast'], 'Wed', '20:00', 'open'],
  [classIds['Powerlifting'], 'Thu', '06:00', 'open'],
  [classIds['CrossFit WOD'], 'Thu', '09:00', 'open'],
  [classIds['Boxing'], 'Thu', '19:00', 'filling'],
  [classIds['Yoga & Mobility'], 'Thu', '20:30', 'open'],
  [classIds['Bodybuilding'], 'Fri', '06:00', 'open'],
  [classIds['HIIT Blast'], 'Fri', '08:00', 'filling'],
  [classIds['Boxing'], 'Fri', '10:00', 'open'],
  [classIds['CrossFit WOD'], 'Fri', '18:00', 'full'],
  [classIds['Powerlifting'], 'Fri', '20:00', 'open'],
  [classIds['CrossFit WOD'], 'Sat', '07:00', 'full'],
  [classIds['Boxing'], 'Sat', '09:00', 'filling'],
  [classIds['Yoga & Mobility'], 'Sat', '10:30', 'open'],
  [classIds['HIIT Blast'], 'Sat', '16:00', 'open'],
  [classIds['Yoga & Mobility'], 'Sun', '08:00', 'open'],
  [classIds['Bodybuilding'], 'Sun', '10:00', 'open'],
  [classIds['Boxing'], 'Sun', '17:00', 'open'],
];

const seedSchedule = db.transaction(() => {
  scheduleData.forEach(data => insertSchedule.run(...data));
});
seedSchedule();
console.log('✓ Schedule seeded');

// ---- SEED SAMPLE MEMBERS ----
const insertMember = db.prepare(
  'INSERT INTO members (name, email, phone, age, goal, plan, status) VALUES (?,?,?,?,?,?,?)'
);
const membersData = [
  ['Rahul Kumar', 'rahul.kumar@gmail.com', '+91 90001 11111', 28, 'Weight Loss', 'Elite', 'active'],
  ['Priya Singh', 'priya.s@gmail.com', '+91 90001 22222', 25, 'Muscle Gain', 'Legend', 'active'],
  ['Vikram Mishra', 'vikram.m@gmail.com', '+91 90001 33333', 32, 'General Fitness', 'Starter', 'active'],
  ['Aditya Rao', 'aditya.r@gmail.com', '+91 90001 44444', 22, 'Athletic Performance', 'Elite', 'active'],
  ['Sneha Patel', 'sneha.p@gmail.com', '+91 90001 55555', 27, 'Weight Loss', 'Legend', 'active'],
  ['Mohit Khanna', 'mohit.k@gmail.com', '+91 90001 66666', 35, 'General Fitness', 'Starter', 'inactive'],
  ['Ananya Gupta', 'ananya.g@gmail.com', '+91 90001 77777', 24, 'Stress Relief', 'Elite', 'active'],
  ['Rohit Verma', 'rohit.v@gmail.com', '+91 90001 88888', 30, 'Muscle Gain', 'Legend', 'active'],
];

const seedMembers = db.transaction(() => {
  membersData.forEach(data => insertMember.run(...data));
});
seedMembers();
console.log('✓ Sample members seeded');

// ---- SEED CONTACT MESSAGES ----
db.prepare(
  "INSERT INTO contact_messages (name, email, interest, message) VALUES (?,?,?,?)"
).run('Ravi Shankar', 'ravi@email.com', 'Membership Plans', 'I would like to know more about the Legend plan and trial sessions.');

console.log(`
╔═══════════════════════════════════╗
║   IRONFORGE DATABASE SEEDED ✓    ║
╠═══════════════════════════════════╣
║  Trainers : ${trainersData.length} records               ║
║  Classes  : ${classesData.length} records               ║
║  Schedule : ${scheduleData.length} records              ║
║  Members  : ${membersData.length} records               ║
╚═══════════════════════════════════╝
`);

db.close();
