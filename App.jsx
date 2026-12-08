import React, { useState } from 'react';
import { useEvents } from './context/EventContext';
import { Navbar } from './components/Navbar';
import { LoginModal } from './components/LoginModal';
import { BookingModal } from './components/BookingModal';
import { TicketPassModal } from './components/TicketPassModal';
import { CreateEventModal } from './components/CreateEventModal';
import { NotificationDrawer } from './components/NotificationDrawer';
import { UserDashboard } from './pages/UserDashboard';
import { OrganizerDashboard } from './pages/OrganizerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';

export const App = () => {
  const { currentUser, notifications, loginByRole, loginWithCredentials } = useEvents();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isCreateEventOpen, setIsCreateEventOpen] = useState(false);
  const [selectedEventForBooking, setSelectedEventForBooking] = useState(null);
  const [selectedBookingForPass, setSelectedBookingForPass] = useState(null);
  const [eventToEdit, setEventToEdit] = useState(null);

  const [customEmail, setCustomEmail] = useState('');
  const [customPassword, setCustomPassword] = useState('');

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLoginSuccess = (user) => {
    setActiveTab('dashboard');
  };

  const handleBookEvent = (event) => {
    setSelectedEventForBooking(event);
  };

  const handleViewPass = (booking) => {
    setSelectedBookingForPass(booking);
  };

  const handleEditEvent = (event) => {
    setEventToEdit(event);
    setIsCreateEventOpen(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        unreadCount={unreadCount}
      />

      {/* Main Content Area: Directed to role dashboard */}
      <main style={{ flex: 1 }}>
        {!currentUser ? (
          /* PROMINENT DEDICATED FULL LOGIN PAGE */
          <div className="animate-fade-in" style={{ maxWidth: '960px', margin: '48px auto', padding: '0 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '36px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--text-main)',
                color: 'var(--bg-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '20px',
                margin: '0 auto 16px'
              }}>
                EF
              </div>
              <h1 style={{ fontSize: '30px', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
                EventFlow Portal Authentication
              </h1>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '8px', maxWidth: '520px', margin: '8px auto 0' }}>
                Select your role below to be redirected straight into your dedicated dashboard:
              </p>
            </div>

            {/* 3 ROLE CARDS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '36px' }}>
              {/* ADMIN */}
              <div style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: '14px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{ fontSize: '32px' }}>🛡️</span>
                  <span style={{ background: '#27272a', color: '#f4f4f5', border: '1px solid #3f3f46', fontSize: '10px', padding: '3px 8px', borderRadius: '4px', textTransform: 'uppercase', fontWeight: 700 }}>
                    Full Access
                  </span>
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '6px' }}>
                  Platform Admin
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '16px', flex: 1 }}>
                  Platform governance, GMV revenue tracking, global events catalog oversight, user roles administration, and audit payment ledger.
                </p>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginBottom: '16px', fontFamily: 'monospace' }}>
                  👤 Sarah Connor • admin@eventflow.com
                </div>
                <button
                  onClick={() => { loginByRole('admin'); setActiveTab('dashboard'); }}
                  className="btn-primary"
                  style={{ width: '100%', padding: '10px' }}
                >
                  Login as Admin →
                </button>
              </div>

              {/* ORGANIZER / EVENT ADMIN */}
              <div style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: '14px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{ fontSize: '32px' }}>📅</span>
                  <span style={{ background: '#1e293b', color: '#cbd5e1', border: '1px solid #334155', fontSize: '10px', padding: '3px 8px', borderRadius: '4px', textTransform: 'uppercase', fontWeight: 700 }}>
                    Creator Studio
                  </span>
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '6px' }}>
                  Event Admin (Organizer)
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '16px', flex: 1 }}>
                  Create and publish events, configure ticket tiers & pricing, monitor ticket sales & revenue, examine attendee rosters, and export to CSV.
                </p>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginBottom: '16px', fontFamily: 'monospace' }}>
                  👤 Marcus Vance • marcus@techpulse.io
                </div>
                <button
                  onClick={() => { loginByRole('event_admin'); setActiveTab('dashboard'); }}
                  className="btn-primary"
                  style={{ width: '100%', padding: '10px' }}
                >
                  Login as Event Admin →
                </button>
              </div>

              {/* USER / ATTENDEE */}
              <div style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: '14px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{ fontSize: '32px' }}>🎟️</span>
                  <span style={{ background: '#18181b', color: '#a1a1aa', border: '1px solid #27272a', fontSize: '10px', padding: '3px 8px', borderRadius: '4px', textTransform: 'uppercase', fontWeight: 700 }}>
                    Public Portal
                  </span>
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '6px' }}>
                  User (Attendee)
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '16px', flex: 1 }}>
                  Explore curated events with live search, book passes with multi-rail simulated payment checkout, view digital admission QR passes, and set schedule reminders.
                </p>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginBottom: '16px', fontFamily: 'monospace' }}>
                  👤 Alex Rivera • alex.rivera@gmail.com
                </div>
                <button
                  onClick={() => { loginByRole('user'); setActiveTab('dashboard'); }}
                  className="btn-primary"
                  style={{ width: '100%', padding: '10px' }}
                >
                  Login as User / Attendee →
                </button>
              </div>
            </div>

            {/* Email form */}
            <div style={{
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '20px 24px',
              maxWidth: '520px',
              margin: '0 auto'
            }}>
              <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)', marginBottom: '10px' }}>
                Or Sign In with Email & Password
              </h4>
              <form onSubmit={(e) => {
                e.preventDefault();
                if (customEmail) loginWithCredentials(customEmail, customPassword);
              }} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input
                  type="email"
                  required
                  className="input-minimal"
                  placeholder="Enter email address (e.g. admin@eventflow.com)"
                  value={customEmail}
                  onChange={e => setCustomEmail(e.target.value)}
                />
                <input
                  type="password"
                  className="input-minimal"
                  placeholder="Password (any dummy password)"
                  value={customPassword}
                  onChange={e => setCustomPassword(e.target.value)}
                />
                <button type="submit" className="btn-secondary" style={{ width: '100%', padding: '9px' }}>
                  Sign In & Go to Dashboard
                </button>
              </form>
            </div>
          </div>
        ) : currentUser.role === 'admin' ? (
          /* PLATFORM ADMIN DIRECTED DASHBOARD */
          <AdminDashboard
            currentTab={activeTab}
            onEditEvent={handleEditEvent}
          />
        ) : currentUser.role === 'event_admin' ? (
          /* EVENT ORGANIZER DIRECTED DASHBOARD */
          <OrganizerDashboard
            onOpenCreateModal={() => { setEventToEdit(null); setIsCreateEventOpen(true); }}
            onEditEvent={handleEditEvent}
          />
        ) : (
          /* REGULAR USER / ATTENDEE DIRECTED DASHBOARD */
          <UserDashboard
            currentTab={activeTab}
            onBookEvent={handleBookEvent}
            onViewPass={handleViewPass}
          />
        )}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border-color)',
        padding: '24px 0',
        marginTop: 'auto',
        background: 'var(--bg-surface)',
        fontSize: '12px',
        color: 'var(--text-dim)'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div>
            <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>EventFlow</span> • Less Coloured, High-Precision Event Infrastructure
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Role-Based Routing</span>
            <span>Mock Payments</span>
            <span>Schedule Reminders</span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <BookingModal
        event={selectedEventForBooking}
        isOpen={!!selectedEventForBooking}
        onClose={() => setSelectedEventForBooking(null)}
        onViewPass={handleViewPass}
      />

      <TicketPassModal
        booking={selectedBookingForPass}
        isOpen={!!selectedBookingForPass}
        onClose={() => setSelectedBookingForPass(null)}
      />

      <CreateEventModal
        isOpen={isCreateEventOpen}
        onClose={() => { setIsCreateEventOpen(false); setEventToEdit(null); }}
        onCreated={() => setIsCreateEventOpen(false)}
      />

      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onViewPass={handleViewPass}
      />
    </div>
  );
};
