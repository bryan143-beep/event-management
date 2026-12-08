// Pure Node.js Built-in Zero-Dependency Web Server with Native SQLite REST API
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as db from './database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize SQLite database
db.initDatabase();

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.jsx': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const urlParts = req.url.split('?');
  const pathname = urlParts[0];

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  // --- REST API ROUTES ---
  if (pathname.startsWith('/api/')) {
    try {
      // 1. AUTH: LOGIN
      if (pathname === '/api/auth/login' && req.method === 'POST') {
        const { email, password } = await parseBody(req);
        if (!email) return sendJson(res, 400, { error: 'Email is required' });

        const user = db.findUserByEmail(email);
        if (!user) {
          return sendJson(res, 401, { error: 'No account found with this email' });
        }
        if (password && user.password && user.password !== password) {
          return sendJson(res, 401, { error: 'Incorrect password' });
        }

        const { password: _, ...userWithoutPassword } = user;
        return sendJson(res, 200, { user: userWithoutPassword });
      }

      // 2. AUTH: SIGNUP
      if (pathname === '/api/auth/signup' && req.method === 'POST') {
        const body = await parseBody(req);
        if (!body.email || !body.name) {
          return sendJson(res, 400, { error: 'Name and email are required' });
        }

        const existing = db.findUserByEmail(body.email);
        if (existing) {
          return sendJson(res, 409, { error: 'An account with this email already exists' });
        }

        const newUser = db.createUser({
          name: body.name,
          email: body.email,
          password: body.password || 'password123',
          role: body.role || 'user',
          title: body.role === 'event_admin' ? 'Event Organizer' : 'Attendee',
          organization: body.organization || ''
        });

        const { password: _, ...userWithoutPassword } = newUser;
        return sendJson(res, 201, { user: userWithoutPassword });
      }

      // 3. AUTH: USERS LIST (FOR ADMIN)
      if (pathname === '/api/auth/users' && req.method === 'GET') {
        return sendJson(res, 200, db.getAllUsers());
      }

      // 4. AUTH: UPDATE USER ROLE
      if (pathname.startsWith('/api/auth/users/') && req.method === 'PATCH') {
        const userId = pathname.split('/')[4];
        const { role } = await parseBody(req);
        const updated = db.updateUserRole(userId, role);
        return sendJson(res, 200, updated);
      }

      // 5. EVENTS: GET ALL
      if (pathname === '/api/events' && req.method === 'GET') {
        return sendJson(res, 200, db.getAllEvents());
      }

      // 6. EVENTS: CREATE
      if (pathname === '/api/events' && req.method === 'POST') {
        const data = await parseBody(req);
        const newEvent = db.createEvent(data);
        return sendJson(res, 201, newEvent);
      }

      // 7. EVENTS: DELETE
      if (pathname.startsWith('/api/events/') && req.method === 'DELETE') {
        const eventId = pathname.split('/')[3];
        db.deleteEvent(eventId);
        return sendJson(res, 200, { success: true });
      }

      // 8. BOOKINGS: GET ALL
      if (pathname === '/api/bookings' && req.method === 'GET') {
        return sendJson(res, 200, db.getAllBookings());
      }

      // 9. BOOKINGS: CREATE & PAY
      if (pathname === '/api/bookings' && req.method === 'POST') {
        const data = await parseBody(req);
        const booking = db.createBooking(data);
        return sendJson(res, 201, booking);
      }

      // 10. BOOKINGS: CANCEL
      if (pathname.endsWith('/cancel') && req.method === 'PATCH') {
        const bookingId = pathname.split('/')[3];
        db.cancelBooking(bookingId);
        return sendJson(res, 200, { success: true });
      }

      // 11. BOOKINGS: TOGGLE REMINDER
      if (pathname.endsWith('/reminder') && req.method === 'PATCH') {
        const bookingId = pathname.split('/')[3];
        const { enabled, timing } = await parseBody(req);
        db.toggleReminder(bookingId, enabled, timing);
        return sendJson(res, 200, { success: true });
      }

      // 12. NOTIFICATIONS: GET
      if (pathname === '/api/notifications' && req.method === 'GET') {
        return sendJson(res, 200, db.getAllNotifications());
      }

      // 13. NOTIFICATIONS: MARK READ
      if (pathname.startsWith('/api/notifications/') && req.method === 'PATCH') {
        const notifId = pathname.split('/')[3];
        db.markNotificationRead(notifId);
        return sendJson(res, 200, { success: true });
      }

      // 14. RESET DATABASE
      if (pathname === '/api/reset' && req.method === 'POST') {
        db.resetDatabase();
        return sendJson(res, 200, { success: true, message: 'Database reset to seeds.' });
      }

      return sendJson(res, 404, { error: 'API route not found' });
    } catch (apiErr) {
      console.error('API Error:', apiErr);
      return sendJson(res, 500, { error: apiErr.message || 'Internal API Error' });
    }
  }

  // --- STATIC FILE SERVING ---
  let reqPath = pathname;
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/standalone.html';
  }

  const filePath = path.join(PUBLIC_DIR, reqPath);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Fallback to standalone.html for SPA routing
      const fallbackPath = path.join(PUBLIC_DIR, 'standalone.html');
      fs.readFile(fallbackPath, (fallbackErr, content) => {
        if (fallbackErr) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('File not found');
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(content);
      });
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    });
  });
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`\nNotice: Port ${PORT} is currently in use by an active server.`);
    console.log(`To reload with the latest SQLite database, stop the existing process (Ctrl+C) and run: npm start\n`);
  } else {
    console.error('Server error:', err);
  }
});

server.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`  EventFlow Application & SQLite API running live!`);
  console.log(`  Local URL:  http://localhost:${PORT}`);
  console.log(`  Database:   data/events.db (SQLite)`);
  console.log(`======================================================\n`);
});
