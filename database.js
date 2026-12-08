// SQLite Database Engine using Node.js Native built-in `node:sqlite`
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'events.db');
export const db = new DatabaseSync(DB_PATH);

// Initialize Tables from Schema
export function initDatabase() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  // Strip line comments first, then split by semicolon
  const cleanSql = schemaSql.replace(/--.*$/gm, '').trim();
  const statements = cleanSql
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0);

  for (const sql of statements) {
    db.exec(sql);
  }

  // Seed default records if empty
  seedDatabaseIfEmpty();
}

function seedDatabaseIfEmpty() {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
  if (userCount > 0) return; // already seeded

  console.log('Seeding SQLite Database with initial records...');

  // 1. Seed Users
  const insertUser = db.prepare(`
    INSERT INTO users (id, name, email, password, role, title, organization, avatar)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertUser.run(
    'usr_admin',
    'Sarah Connor',
    'admin@eventflow.com',
    'admin123',
    'admin',
    'Platform Super Admin',
    'EventFlow Platform',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  );

  insertUser.run(
    'usr_org_1',
    'Marcus Vance',
    'marcus@techpulse.io',
    'organizer123',
    'event_admin',
    'Executive Producer',
    'TechPulse Global',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  );

  insertUser.run(
    'usr_user',
    'Alex Rivera',
    'alex.rivera@gmail.com',
    'user123',
    'user',
    'Software Architect (Attendee)',
    'Independent',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
  );

  // 2. Seed Events
  const insertEvent = db.prepare(`
    INSERT INTO events (id, title, subtitle, category, date, time, location, is_virtual, organizer_id, organizer_name, banner, description, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertTier = db.prepare(`
    INSERT INTO ticket_tiers (id, event_id, name, price, total, available, description)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const seedEvents = [
    {
      id: 'evt-101',
      title: 'NextGen AI & Cloud Summit 2026',
      subtitle: 'Foundational models, low-latency agent loops & distributed GPU cluster orchestration.',
      category: 'Technology',
      date: '2026-11-28',
      time: '09:00 AM - 05:30 PM EST',
      location: 'Metropolitan Pavilion, New York & Virtual Stream',
      is_virtual: 0,
      organizer_id: 'usr_org_1',
      organizer_name: 'TechPulse Global',
      banner: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80',
      description: 'Join 1,200+ technology leaders, systems architects, and AI researchers for an intensive single-day summit exploring the productionization of generative intelligence, low-latency agentic loops, and scalable GPU clusters.',
      tiers: [
        { id: 't-101-1', name: 'Standard Delegate', price: 149, total: 500, available: 142, description: 'Access to keynote sessions, breakout rooms & networking floor.' },
        { id: 't-101-2', name: 'VIP Executive', price: 399, total: 100, available: 18, description: 'Front-row priority seating, private speaker dinner & lounge.' },
        { id: 't-101-3', name: 'Virtual Pass', price: 49, total: 1000, available: 620, description: '4K interactive live stream access & transcripts.' }
      ]
    },
    {
      id: 'evt-102',
      title: 'Minimalist Interface & Typography Forum',
      subtitle: 'Crafting thoughtful digital interfaces with restrained monochrome aesthetics and zero visual clutter.',
      category: 'Design',
      date: '2026-12-05',
      time: '10:00 AM - 04:00 PM CET',
      location: 'Kulturhuset Studio, Stockholm & Remote',
      is_virtual: 0,
      organizer_id: 'usr_org_1',
      organizer_name: 'TechPulse Global',
      banner: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80',
      description: 'A curated gathering for interface architects and design engineers who value spatial harmony, typography, and monochrome ergonomics over superficial visual noise.',
      tiers: [
        { id: 't-102-1', name: 'General Admission', price: 89, total: 250, available: 45, description: 'Studio attendance, exhibition and interactive workshop.' },
        { id: 't-102-2', name: 'Studio Group (3 Seats)', price: 219, total: 50, available: 8, description: 'Group access for product teams.' }
      ]
    },
    {
      id: 'evt-103',
      title: 'Global Fintech & Settlement Rails Summit',
      subtitle: 'Real-time liquidity, cross-border tokenized clearing & regulatory standards.',
      category: 'Finance',
      date: '2026-12-12',
      time: '08:30 AM - 06:00 PM GMT',
      location: 'ExCeL London, London, UK',
      is_virtual: 0,
      organizer_id: 'usr_org_1',
      organizer_name: 'TechPulse Global',
      banner: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=80',
      description: 'Connecting global treasury officers, fintech founders, and central banking technologists to discuss real-time liquidity pools and modernized payment infrastructures.',
      tiers: [
        { id: 't-103-1', name: 'Standard Delegate', price: 295, total: 400, available: 88, description: 'Full conference admittance and conference catering.' },
        { id: 't-103-2', name: 'Executive Pass', price: 590, total: 100, available: 12, description: 'VIP investor lounge & gala dinner.' }
      ]
    },
    {
      id: 'evt-104',
      title: 'DeepTech Founder Pitch Gala',
      subtitle: '12 vetted robotics, biotech & computing startups pitching Tier-1 angel syndicates.',
      category: 'Startups',
      date: '2026-12-18',
      time: '06:00 PM - 09:30 PM PST',
      location: 'Pier 27 Maritime Terminal, San Francisco, CA',
      is_virtual: 0,
      organizer_id: 'usr_org_1',
      organizer_name: 'TechPulse Global',
      banner: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&auto=format&fit=crop&q=80',
      description: 'An intimate, high-stakes evening where 12 vetted frontier founders present to 80+ accredited partners and venture operators.',
      tiers: [
        { id: 't-104-1', name: 'Investor Pass', price: 75, total: 150, available: 24, description: 'For verified angels & VC partners.' },
        { id: 't-104-2', name: 'Balcony Observer', price: 35, total: 80, available: 5, description: 'General observation seating.' }
      ]
    },
    {
      id: 'evt-105',
      title: 'Microservices Performance & Profiling Lab',
      subtitle: 'Hands-on live triage of thread deadlocks, memory leaks, and tail latency optimization.',
      category: 'Workshops',
      date: '2026-12-22',
      time: '01:00 PM - 05:00 PM EST',
      location: 'Interactive Sandbox Lab (Virtual)',
      is_virtual: 1,
      organizer_id: 'usr_org_1',
      organizer_name: 'TechPulse Global',
      banner: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80',
      description: 'Bring your laptop and IDE for a 4-hour immersive debugging sprint. Diagnose latency bottlenecks under heavy synthetic load.',
      tiers: [
        { id: 't-105-1', name: 'Developer Seat', price: 110, total: 60, available: 14, description: 'Individual dedicated cloud cluster & lab workbook.' }
      ]
    }
  ];

  for (const e of seedEvents) {
    insertEvent.run(
      e.id, e.title, e.subtitle, e.category, e.date, e.time, e.location,
      e.is_virtual, e.organizer_id, e.organizer_name, e.banner, e.description, 'upcoming'
    );
    for (const t of e.tiers) {
      insertTier.run(t.id, e.id, t.name, t.price, t.total, t.available, t.description);
    }
  }

  // 3. Seed Initial Booking
  const insertBooking = db.prepare(`
    INSERT INTO bookings (
      id, event_id, event_title, event_date, event_time, event_location,
      user_id, user_name, user_email, tier_name, quantity, unit_price,
      total_amount, payment_method, transaction_id, booking_ref, status,
      reminder_enabled, reminder_time
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertBooking.run(
    'bkg-9021',
    'evt-101',
    'NextGen AI & Cloud Summit 2026',
    '2026-11-28',
    '09:00 AM - 05:30 PM EST',
    'Metropolitan Pavilion, New York',
    'usr_user',
    'Alex Rivera',
    'alex.rivera@gmail.com',
    'Standard Delegate',
    1,
    149,
    149,
    'Credit Card (ending 4242)',
    'txn_9824_mock',
    'EF-2026-8819',
    'confirmed',
    1,
    '24h_before'
  );

  // 4. Seed Initial Notifications
  const insertNotif = db.prepare(`
    INSERT INTO notifications (id, user_id, type, title, message, time_label, read, event_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertNotif.run('n-1', 'usr_user', 'reminder', 'Upcoming Event Reminder', 'NextGen AI & Cloud Summit begins in 6 days. Your digital pass EF-2026-8819 is active.', '2 hours ago', 0, 'evt-101');
  insertNotif.run('n-2', 'usr_user', 'payment', 'Payment Confirmed', 'Receipt $149 settled via Card for NextGen AI & Cloud Summit.', '2 days ago', 1, 'evt-101');
  insertNotif.run('n-3', 'usr_org_1', 'sales', 'New Ticket Sold', 'Alex Rivera purchased 1x Standard Delegate pass ($149).', '2 days ago', 1, 'evt-101');

  console.log('Database initialization & seeding complete.');
}

// --- DATA ACCESS METHODS ---

// AUTH
export function findUserByEmail(email) {
  return db.prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?)').get(email.trim());
}

export function findUserById(id) {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
}

export function createUser({ name, email, password, role = 'user', title = '', organization = '' }) {
  const id = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`;
  const avatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80';
  db.prepare(`
    INSERT INTO users (id, name, email, password, role, title, organization, avatar)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, name, email.trim(), password, role, title, organization, avatar);
  return findUserById(id);
}

export function getAllUsers() {
  return db.prepare('SELECT id, name, email, role, title, organization, avatar, created_at FROM users ORDER BY created_at DESC').all();
}

export function updateUserRole(userId, newRole) {
  db.prepare('UPDATE users SET role = ? WHERE id = ?').run(newRole, userId);
  return findUserById(userId);
}

// EVENTS
export function getAllEvents() {
  const events = db.prepare('SELECT * FROM events ORDER BY date ASC').all();
  const tiers = db.prepare('SELECT * FROM ticket_tiers').all();

  return events.map(evt => ({
    ...evt,
    isVirtual: Boolean(evt.is_virtual),
    organizerId: evt.organizer_id,
    organizerName: evt.organizer_name,
    tiers: tiers.filter(t => t.event_id === evt.id)
  }));
}

export function createEvent(data) {
  const id = `evt-${Date.now().toString().slice(-4)}`;
  db.prepare(`
    INSERT INTO events (id, title, subtitle, category, date, time, location, is_virtual, organizer_id, organizer_name, banner, description, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id, data.title, data.subtitle || '', data.category, data.date, data.time,
    data.location, data.isVirtual ? 1 : 0, data.organizerId || 'usr_org_1',
    data.organizerName || 'TechPulse Global', data.banner || '', data.description, 'upcoming'
  );

  const insertTier = db.prepare(`
    INSERT INTO ticket_tiers (id, event_id, name, price, total, available, description)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const tiers = data.tiers && data.tiers.length > 0 ? data.tiers : [
    { name: 'General Admission', price: data.price || 50, total: 200, available: 200, description: 'Standard Entry' }
  ];

  for (const t of tiers) {
    insertTier.run(`t-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`, id, t.name, t.price, t.total || 100, t.available || t.total || 100, t.description || '');
  }

  return getAllEvents().find(e => e.id === id);
}

export function deleteEvent(id) {
  db.prepare('DELETE FROM ticket_tiers WHERE event_id = ?').run(id);
  db.prepare('DELETE FROM events WHERE id = ?').run(id);
}

// BOOKINGS
export function getAllBookings() {
  const bookings = db.prepare('SELECT * FROM bookings ORDER BY booked_at DESC').all();
  return bookings.map(b => ({
    id: b.id,
    eventId: b.event_id,
    eventTitle: b.event_title,
    eventDate: b.event_date,
    eventTime: b.event_time,
    eventLocation: b.event_location,
    userId: b.user_id,
    userName: b.user_name,
    userEmail: b.user_email,
    tierName: b.tier_name,
    quantity: b.quantity,
    unitPrice: b.unit_price,
    totalAmount: b.total_amount,
    paymentMethod: b.payment_method,
    transactionId: b.transaction_id,
    bookingRef: b.booking_ref,
    status: b.status,
    reminderEnabled: Boolean(b.reminder_enabled),
    reminderTime: b.reminder_time,
    bookedAt: b.booked_at
  }));
}

export function createBooking({ eventId, tierId, quantity, attendee, paymentInfo, userId = 'usr_user' }) {
  const event = getAllEvents().find(e => e.id === eventId);
  if (!event) throw new Error('Event not found');

  const tier = event.tiers.find(t => t.id === tierId) || event.tiers[0];
  const totalAmount = tier.price * quantity;
  const bookingRef = `EF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const bookingId = `bkg-${Date.now()}`;
  const transactionId = `txn_${Math.random().toString(36).substring(2, 9)}`;

  // Decrement tier availability
  db.prepare('UPDATE ticket_tiers SET available = MAX(0, available - ?) WHERE id = ?').run(quantity, tier.id);

  // Insert Booking
  db.prepare(`
    INSERT INTO bookings (
      id, event_id, event_title, event_date, event_time, event_location,
      user_id, user_name, user_email, tier_name, quantity, unit_price,
      total_amount, payment_method, transaction_id, booking_ref, status,
      reminder_enabled, reminder_time
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    bookingId, event.id, event.title, event.date, event.time, event.location,
    userId, attendee.name, attendee.email, tier.name, quantity, tier.price,
    totalAmount, paymentInfo.method === 'card' ? `Card (ending ${paymentInfo.card.slice(-4)})` : 'PayPal Express',
    transactionId, bookingRef, 'confirmed', 1, '24h_before'
  );

  // Trigger Notification
  createNotification({
    userId,
    type: 'payment',
    title: 'Payment & Booking Confirmed',
    message: `Receipt $${totalAmount} settled for "${event.title}". Ref: ${bookingRef}.`,
    eventId: event.id
  });

  createNotification({
    userId,
    type: 'reminder',
    title: 'Reminder Armed',
    message: `Automated schedule reminder active for "${event.title}" on ${event.date}.`,
    eventId: event.id
  });

  return getAllBookings().find(b => b.id === bookingId);
}

export function cancelBooking(bookingId) {
  const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(bookingId);
  if (booking) {
    db.prepare('UPDATE ticket_tiers SET available = available + ? WHERE event_id = ? AND name = ?').run(
      booking.quantity, booking.event_id, booking.tier_name
    );
    db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(bookingId);
  }
}

export function toggleReminder(bookingId, enabled, timing = '24h_before') {
  db.prepare('UPDATE bookings SET reminder_enabled = ?, reminder_time = ? WHERE id = ?').run(
    enabled ? 1 : 0, timing, bookingId
  );
}

// NOTIFICATIONS
export function getAllNotifications(userId) {
  let query = 'SELECT * FROM notifications ORDER BY created_at DESC';
  let params = [];
  if (userId) {
    query = 'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC';
    params = [userId];
  }
  const notifs = db.prepare(query).all(...params);
  return notifs.map(n => ({
    id: n.id,
    userId: n.user_id,
    type: n.type,
    title: n.title,
    message: n.message,
    time: n.time_label || 'Just now',
    read: Boolean(n.read),
    eventId: n.event_id
  }));
}

export function createNotification({ userId, type = 'system', title, message, eventId = null }) {
  const id = `n-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
  db.prepare(`
    INSERT INTO notifications (id, user_id, type, title, message, time_label, read, event_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, userId, type, title, message, 'Just now', 0, eventId);
  return id;
}

export function markNotificationRead(id) {
  db.prepare('UPDATE notifications SET read = 1 WHERE id = ?').run(id);
}

export function markAllNotificationsRead(userId) {
  if (userId) {
    db.prepare('UPDATE notifications SET read = 1 WHERE user_id = ?').run(userId);
  } else {
    db.prepare('UPDATE notifications SET read = 1').run();
  }
}

export function deleteNotification(id) {
  db.prepare('DELETE FROM notifications WHERE id = ?').run(id);
}

// RESET DATABASE
export function resetDatabase() {
  db.exec('DROP TABLE IF EXISTS notifications');
  db.exec('DROP TABLE IF EXISTS bookings');
  db.exec('DROP TABLE IF EXISTS ticket_tiers');
  db.exec('DROP TABLE IF EXISTS events');
  db.exec('DROP TABLE IF EXISTS users');
  initDatabase();
}
