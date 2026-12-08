# EventFlow — Minimalist Event Management System

A high-precision, monochrome event management platform with role-based routing, instant booking checkout, schedule reminders, and **XAMPP (MySQL / phpMyAdmin)** integration.

---

## 🐬 Setting Up the Database in XAMPP

Your complete MySQL database script is prepared at:
📁 **[`eventflow_xampp.sql`](file:///C:/Users/Bryan/.gemini/antigravity/scratch/event-management-app/eventflow_xampp.sql)**

### Method 1: 1-Click Automated Script (Fastest)
1. Open the **XAMPP Control Panel** (`C:\xampp\xampp-control.exe`) and click **Start** next to **MySQL**.
2. Double-click **[`import_xampp.bat`](file:///C:/Users/Bryan/.gemini/antigravity/scratch/event-management-app/import_xampp.bat)**.
3. The script will automatically create the database `eventflow_db`, set up all 5 tables, and insert all sample users, events, and bookings.

---

### Method 2: Via phpMyAdmin Web Interface
1. In **XAMPP Control Panel**, ensure **Apache** and **MySQL** are both **running** (green).
2. Open your web browser and go to **[http://localhost/phpmyadmin](http://localhost/phpmyadmin)**.
3. Click the **Import** tab on the top menu bar.
4. Click **Choose File** (or **Browse**) and select:
   `C:\Users\Bryan\.gemini\antigravity\scratch\event-management-app\eventflow_xampp.sql`
5. Scroll down and click **Import** (or **Go**).
6. You will see `eventflow_db` appear in the left sidebar with all tables and seed records!

---

## 🗄️ Database Tables Created in XAMPP
* **`users`**: Platform Admin (`admin@eventflow.com`), Event Organizer (`marcus@techpulse.io`), and Attendee (`alex.rivera@gmail.com`).
* **`events`**: Event titles, dates, categories, locations, and descriptions.
* **`ticket_tiers`**: Pass tiers (General Admission, VIP Executive, Virtual Pass), pricing, and real-time available capacity.
* **`bookings`**: Booking vouchers, payment records, references (`EF-2026-XXXX`), and transaction IDs.
* **`notifications`**: 24h event reminders, payment receipts, and sales notifications.

---

## 🚀 Running the Web Application
In your terminal at `C:\Users\Bryan\.gemini\antigravity\scratch\event-management-app`:
```powershell
npm start
```
Then open **[http://localhost:3000](http://localhost:3000)** in your browser.
