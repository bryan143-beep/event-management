-- ========================================================
-- EventFlow - XAMPP MySQL / MariaDB Database Setup
-- Compatible with XAMPP phpMyAdmin & MySQL CLI
-- ========================================================

CREATE DATABASE IF NOT EXISTS `eventflow_db`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `eventflow_db`;

-- Drop existing tables in reverse foreign key order
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `notifications`;
DROP TABLE IF EXISTS `bookings`;
DROP TABLE IF EXISTS `ticket_tiers`;
DROP TABLE IF EXISTS `events`;
DROP TABLE IF EXISTS `users`;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. USERS TABLE
CREATE TABLE `users` (
  `id` VARCHAR(64) NOT NULL,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(191) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'event_admin', 'user') NOT NULL DEFAULT 'user',
  `title` VARCHAR(120) DEFAULT NULL,
  `organization` VARCHAR(191) DEFAULT NULL,
  `avatar` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. EVENTS TABLE
CREATE TABLE `events` (
  `id` VARCHAR(64) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `subtitle` TEXT DEFAULT NULL,
  `category` VARCHAR(64) NOT NULL,
  `date` DATE NOT NULL,
  `time` VARCHAR(100) NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `is_virtual` TINYINT(1) NOT NULL DEFAULT 0,
  `organizer_id` VARCHAR(64) NOT NULL,
  `organizer_name` VARCHAR(191) NOT NULL,
  `banner` TEXT DEFAULT NULL,
  `description` LONGTEXT NOT NULL,
  `status` ENUM('upcoming', 'ongoing', 'completed', 'cancelled') NOT NULL DEFAULT 'upcoming',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_events_category` (`category`),
  KEY `idx_events_date` (`date`),
  CONSTRAINT `fk_events_organizer` FOREIGN KEY (`organizer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. TICKET TIERS TABLE
CREATE TABLE `ticket_tiers` (
  `id` VARCHAR(64) NOT NULL,
  `event_id` VARCHAR(64) NOT NULL,
  `name` VARCHAR(120) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `total` INT(11) NOT NULL DEFAULT 100,
  `available` INT(11) NOT NULL DEFAULT 100,
  `description` TEXT DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_tiers_event` (`event_id`),
  CONSTRAINT `fk_tiers_event` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. BOOKINGS TABLE
CREATE TABLE `bookings` (
  `id` VARCHAR(64) NOT NULL,
  `event_id` VARCHAR(64) NOT NULL,
  `event_title` VARCHAR(255) NOT NULL,
  `event_date` VARCHAR(64) NOT NULL,
  `event_time` VARCHAR(100) NOT NULL,
  `event_location` VARCHAR(255) NOT NULL,
  `user_id` VARCHAR(64) NOT NULL,
  `user_name` VARCHAR(120) NOT NULL,
  `user_email` VARCHAR(191) NOT NULL,
  `tier_name` VARCHAR(120) NOT NULL,
  `quantity` INT(11) NOT NULL DEFAULT 1,
  `unit_price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `total_amount` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `payment_method` VARCHAR(120) NOT NULL,
  `transaction_id` VARCHAR(120) NOT NULL,
  `booking_ref` VARCHAR(64) NOT NULL UNIQUE,
  `status` ENUM('confirmed', 'cancelled', 'refunded') NOT NULL DEFAULT 'confirmed',
  `reminder_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `reminder_time` VARCHAR(32) NOT NULL DEFAULT '24h_before',
  `booked_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_bookings_user` (`user_id`),
  KEY `idx_bookings_event` (`event_id`),
  CONSTRAINT `fk_bookings_event` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_bookings_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. NOTIFICATIONS TABLE
CREATE TABLE `notifications` (
  `id` VARCHAR(64) NOT NULL,
  `user_id` VARCHAR(64) NOT NULL,
  `type` VARCHAR(32) NOT NULL DEFAULT 'system',
  `title` VARCHAR(191) NOT NULL,
  `message` TEXT NOT NULL,
  `time_label` VARCHAR(64) NOT NULL DEFAULT 'Just now',
  `is_read` TINYINT(1) NOT NULL DEFAULT 0,
  `event_id` VARCHAR(64) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_notifications_user` (`user_id`),
  CONSTRAINT `fk_notifications_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================================
-- SEED INITIAL RECORDS
-- ========================================================

-- Users (Admin, Organizer, Attendee)
INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `title`, `organization`, `avatar`) VALUES
('usr_admin', 'Sarah Connor', 'admin@eventflow.com', 'admin123', 'admin', 'Platform Super Admin', 'EventFlow Platform', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'),
('usr_org_1', 'Marcus Vance', 'marcus@techpulse.io', 'organizer123', 'event_admin', 'Executive Producer', 'TechPulse Global', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'),
('usr_user', 'Alex Rivera', 'alex.rivera@gmail.com', 'user123', 'user', 'Software Architect', 'Independent', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80');

-- Events
INSERT INTO `events` (`id`, `title`, `subtitle`, `category`, `date`, `time`, `location`, `is_virtual`, `organizer_id`, `organizer_name`, `banner`, `description`, `status`) VALUES
('evt-101', 'NextGen AI & Cloud Summit 2026', 'Foundational models, low-latency agent loops & distributed GPU cluster orchestration.', 'Technology', '2026-11-28', '09:00 AM - 05:30 PM EST', 'Metropolitan Pavilion, New York & Virtual Stream', 0, 'usr_org_1', 'TechPulse Global', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80', 'Join 1,200+ technology leaders, systems architects, and AI researchers for an intensive single-day summit exploring the productionization of generative intelligence, low-latency agentic loops, and scalable GPU clusters.', 'upcoming'),
('evt-102', 'Minimalist Interface & Typography Forum', 'Crafting thoughtful digital interfaces with restrained monochrome aesthetics and zero visual clutter.', 'Design', '2026-12-05', '10:00 AM - 04:00 PM CET', 'Kulturhuset Studio, Stockholm & Remote', 0, 'usr_org_1', 'TechPulse Global', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80', 'A curated gathering for interface architects and design engineers who value spatial harmony, typography, and monochrome ergonomics over superficial visual noise.', 'upcoming'),
('evt-103', 'Global Fintech & Settlement Rails Summit', 'Real-time liquidity, cross-border tokenized clearing & regulatory standards.', 'Finance', '2026-12-12', '08:30 AM - 06:00 PM GMT', 'ExCeL London, London, UK', 0, 'usr_org_1', 'TechPulse Global', 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=80', 'Connecting global treasury officers, fintech founders, and central banking technologists to discuss real-time liquidity pools and modernized payment infrastructures.', 'upcoming'),
('evt-104', 'DeepTech Founder Pitch Gala', '12 vetted robotics, biotech & computing startups pitching Tier-1 angel syndicates.', 'Startups', '2026-12-18', '06:00 PM - 09:30 PM PST', 'Pier 27 Maritime Terminal, San Francisco, CA', 0, 'usr_org_1', 'TechPulse Global', 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&auto=format&fit=crop&q=80', 'An intimate, high-stakes evening where 12 vetted frontier founders present to 80+ accredited partners and venture operators.', 'upcoming'),
('evt-105', 'Microservices Performance & Profiling Lab', 'Hands-on live triage of thread deadlocks, memory leaks, and tail latency optimization.', 'Workshops', '2026-12-22', '01:00 PM - 05:00 PM EST', 'Interactive Sandbox Lab (Virtual)', 1, 'usr_org_1', 'TechPulse Global', 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80', 'Bring your laptop and IDE for a 4-hour immersive debugging sprint. Diagnose latency bottlenecks under heavy synthetic load.', 'upcoming');

-- Ticket Tiers
INSERT INTO `ticket_tiers` (`id`, `event_id`, `name`, `price`, `total`, `available`, `description`) VALUES
('t-101-1', 'evt-101', 'Standard Delegate', 149.00, 500, 142, 'Access to keynote sessions, breakout rooms & networking floor.'),
('t-101-2', 'evt-101', 'VIP Executive', 399.00, 100, 18, 'Front-row priority seating, private speaker dinner & lounge.'),
('t-101-3', 'evt-101', 'Virtual Pass', 49.00, 1000, 620, '4K interactive live stream access & transcripts.'),
('t-102-1', 'evt-102', 'General Admission', 89.00, 250, 45, 'Studio attendance, exhibition and interactive workshop.'),
('t-102-2', 'evt-102', 'Studio Group (3 Seats)', 219.00, 50, 8, 'Group access for product teams.'),
('t-103-1', 'evt-103', 'Standard Delegate', 295.00, 400, 88, 'Full conference admittance and conference catering.'),
('t-103-2', 'evt-103', 'Executive Pass', 590.00, 100, 12, 'VIP investor lounge & gala dinner.'),
('t-104-1', 'evt-104', 'Investor Pass', 75.00, 150, 24, 'For verified angels & VC partners.'),
('t-104-2', 'evt-104', 'Balcony Observer', 35.00, 80, 5, 'General observation seating.'),
('t-105-1', 'evt-105', 'Developer Seat', 110.00, 60, 14, 'Individual dedicated cloud cluster & lab workbook.');

-- Bookings
INSERT INTO `bookings` (`id`, `event_id`, `event_title`, `event_date`, `event_time`, `event_location`, `user_id`, `user_name`, `user_email`, `tier_name`, `quantity`, `unit_price`, `total_amount`, `payment_method`, `transaction_id`, `booking_ref`, `status`, `reminder_enabled`, `reminder_time`, `booked_at`) VALUES
('bkg-9021', 'evt-101', 'NextGen AI & Cloud Summit 2026', '2026-11-28', '09:00 AM - 05:30 PM EST', 'Metropolitan Pavilion, New York', 'usr_user', 'Alex Rivera', 'alex.rivera@gmail.com', 'Standard Delegate', 1, 149.00, 149.00, 'Credit Card (ending 4242)', 'txn_9824_mock', 'EF-2026-8819', 'confirmed', 1, '24h_before', '2026-11-20 14:32:00');

-- Notifications
INSERT INTO `notifications` (`id`, `user_id`, `type`, `title`, `message`, `time_label`, `is_read`, `event_id`, `created_at`) VALUES
('n-1', 'usr_user', 'reminder', 'Upcoming Event Reminder', 'NextGen AI & Cloud Summit begins in 6 days. Your digital pass EF-2026-8819 is active.', '2 hours ago', 0, 'evt-101', NOW()),
('n-2', 'usr_user', 'payment', 'Payment Confirmed', 'Receipt $149 settled via Card for NextGen AI & Cloud Summit.', '2 days ago', 1, 'evt-101', NOW()),
('n-3', 'usr_org_1', 'sales', 'New Ticket Sold', 'Alex Rivera purchased 1x Standard Delegate pass ($149).', '2 days ago', 1, 'evt-101', NOW());
