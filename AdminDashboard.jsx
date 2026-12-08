import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';

export const AdminDashboard = ({ currentTab, onEditEvent }) => {
  const { events, bookings, users, deleteEvent, updateEvent, resetDemoData } = useEvents();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeAdminView, setActiveAdminView] = useState(currentTab || 'all-events'); // all-events, users, transactions

  // Global Platform Metrics
  const totalGMV = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const totalEvents = events.length;
  const totalUsers = users.length;
  const totalBookingsCount = bookings.length;

  // Search filtering
  const filteredEvents = events.filter(e => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return e.title.toLowerCase().includes(q) ||
           e.organizerName.toLowerCase().includes(q) ||
           e.category.toLowerCase().includes(q);
  });

  const filteredUsers = users.filter(u => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return u.name.toLowerCase().includes(q) ||
           u.email.toLowerCase().includes(q) ||
           u.role.toLowerCase().includes(q);
  });

  const filteredBookings = bookings.filter(b => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return b.bookingRef.toLowerCase().includes(q) ||
           b.eventTitle.toLowerCase().includes(q) ||
           b.userName.toLowerCase().includes(q) ||
           b.transactionId.toLowerCase().includes(q);
  });

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
            Root Platform Administration
          </span>
          <h1 style={{ fontSize: '26px', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', marginTop: '4px' }}>
            System Master Dashboard
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
            Platform-wide governance, global event oversight, user role administration & transaction audits.
          </p>
        </div>

        <button
          onClick={() => {
            if (window.confirm('Reset all demo state to fresh default seed data?')) {
              resetDemoData();
            }
          }}
          className="btn-secondary"
          style={{ fontSize: '12px', padding: '8px 14px' }}
        >
          🔄 Reset Demo Seeds
        </button>
      </div>

      {/* PLATFORM KPIs (Minimalist Slate Cards) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '28px'
      }}>
        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '18px'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
            Platform Volume (GMV)
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginTop: '6px' }}>
            ${totalGMV.toLocaleString()}
          </div>
          <div style={{ fontSize: '11px', color: '#22c55e', marginTop: '2px' }}>
            ● Cumulative booking settlements
          </div>
        </div>

        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '18px'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
            Total Events
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginTop: '6px' }}>
            {totalEvents}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            Managed across all organizers
          </div>
        </div>

        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '18px'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
            Registered Users
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginTop: '6px' }}>
            {totalUsers}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            Attendees & Event Admins
          </div>
        </div>

        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '18px'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
            Total Bookings
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginTop: '6px' }}>
            {totalBookingsCount}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            Completed checkouts
          </div>
        </div>
      </div>

      {/* SEARCH BAR & NAVIGATION TABS */}
      <div style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '16px 20px',
        marginBottom: '28px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}>
        {/* Search */}
        <div style={{ position: 'relative', width: '100%' }}>
          <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <input
            type="text"
            className="input-minimal"
            placeholder="Search platform events, users, organizers, or transaction IDs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '40px', height: '42px', fontSize: '14px' }}
          />
        </div>

        {/* View Switcher Tabs */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setActiveAdminView('all-events')}
            style={{
              background: activeAdminView === 'all-events' ? 'var(--text-main)' : 'var(--bg-surface-elevated)',
              color: activeAdminView === 'all-events' ? 'var(--bg-main)' : 'var(--text-muted)',
              border: '1px solid var(--border-color)',
              padding: '6px 14px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            All Events Oversight ({filteredEvents.length})
          </button>
          <button
            onClick={() => setActiveAdminView('users')}
            style={{
              background: activeAdminView === 'users' ? 'var(--text-main)' : 'var(--bg-surface-elevated)',
              color: activeAdminView === 'users' ? 'var(--bg-main)' : 'var(--text-muted)',
              border: '1px solid var(--border-color)',
              padding: '6px 14px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            User & Role Governance ({filteredUsers.length})
          </button>
          <button
            onClick={() => setActiveAdminView('transactions')}
            style={{
              background: activeAdminView === 'transactions' ? 'var(--text-main)' : 'var(--bg-surface-elevated)',
              color: activeAdminView === 'transactions' ? 'var(--bg-main)' : 'var(--text-muted)',
              border: '1px solid var(--border-color)',
              padding: '6px 14px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Payment Transactions Log ({filteredBookings.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: ALL EVENTS OVERSIGHT */}
      {activeAdminView === 'all-events' && (
        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '12px',
          overflow: 'hidden'
        }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)' }}>Platform Events Master Catalog</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--bg-surface-elevated)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-dim)', fontSize: '11px', textTransform: 'uppercase' }}>
                  <th style={{ padding: '12px 18px' }}>Event</th>
                  <th style={{ padding: '12px 18px' }}>Organizer</th>
                  <th style={{ padding: '12px 18px' }}>Category</th>
                  <th style={{ padding: '12px 18px' }}>Date</th>
                  <th style={{ padding: '12px 18px' }}>Tiers</th>
                  <th style={{ padding: '12px 18px', textAlign: 'right' }}>Controls</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map(event => (
                  <tr key={event.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{event.title}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>ID: {event.id} • {event.location}</div>
                    </td>
                    <td style={{ padding: '14px 18px', color: 'var(--text-muted)' }}>
                      {event.organizerName}
                    </td>
                    <td style={{ padding: '14px 18px' }}>
                      <span className="badge-tag">{event.category}</span>
                    </td>
                    <td style={{ padding: '14px 18px', color: 'var(--text-muted)' }}>
                      {event.date}
                    </td>
                    <td style={{ padding: '14px 18px', color: 'var(--text-muted)' }}>
                      {event.tiers?.map(t => `$${t.price}`).join(', ')}
                    </td>
                    <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => onEditEvent(event)}
                          className="btn-secondary"
                          style={{ padding: '4px 8px', fontSize: '11px' }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteEvent(event.id)}
                          style={{
                            background: 'transparent',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                            color: '#ef4444',
                            borderRadius: '6px',
                            padding: '4px 8px',
                            cursor: 'pointer',
                            fontSize: '11px'
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 2: USER & ROLE MANAGEMENT */}
      {activeAdminView === 'users' && (
        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '12px',
          overflow: 'hidden'
        }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)' }}>System Users & Role Delegations</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--bg-surface-elevated)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-dim)', fontSize: '11px', textTransform: 'uppercase' }}>
                  <th style={{ padding: '12px 18px' }}>User</th>
                  <th style={{ padding: '12px 18px' }}>Email</th>
                  <th style={{ padding: '12px 18px' }}>Role</th>
                  <th style={{ padding: '12px 18px' }}>Organization / Affiliation</th>
                  <th style={{ padding: '12px 18px', textAlign: 'right' }}>Role Assignment</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={user.avatar} alt="" style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{user.name}</div>
                          <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>{user.title || 'User'}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 18px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                      {user.email}
                    </td>
                    <td style={{ padding: '14px 18px' }}>
                      <span style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: user.role === 'admin' ? '#27272a' : user.role === 'event_admin' ? '#1e293b' : '#18181b',
                        color: user.role === 'admin' ? '#f4f4f5' : user.role === 'event_admin' ? '#cbd5e1' : '#a1a1aa',
                        border: '1px solid var(--border-color)'
                      }}>
                        {user.role}
                      </span>
                    </td>
                    <td style={{ padding: '14px 18px', color: 'var(--text-muted)' }}>
                      {user.organization || 'Individual'}
                    </td>
                    <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                      <select
                        value={user.role}
                        onChange={(e) => {
                          const newRole = e.target.value;
                          user.role = newRole;
                          // trigger update
                          updateEvent('dummy', {});
                        }}
                        className="input-minimal"
                        style={{ width: 'auto', padding: '4px 8px', fontSize: '11px' }}
                      >
                        <option value="admin">Platform Admin</option>
                        <option value="event_admin">Event Admin (Organizer)</option>
                        <option value="user">User (Attendee)</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: PAYMENT TRANSACTIONS LOG */}
      {activeAdminView === 'transactions' && (
        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '12px',
          overflow: 'hidden'
        }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)' }}>Payment Ledger & Transaction Audit</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--bg-surface-elevated)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-dim)', fontSize: '11px', textTransform: 'uppercase' }}>
                  <th style={{ padding: '12px 18px' }}>Txn ID / Ref</th>
                  <th style={{ padding: '12px 18px' }}>Event</th>
                  <th style={{ padding: '12px 18px' }}>Attendee</th>
                  <th style={{ padding: '12px 18px' }}>Payment Rail</th>
                  <th style={{ padding: '12px 18px' }}>Amount</th>
                  <th style={{ padding: '12px 18px' }}>Settled Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map(b => (
                  <tr key={b.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-main)', fontFamily: 'monospace' }}>{b.bookingRef}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'monospace' }}>{b.transactionId}</div>
                    </td>
                    <td style={{ padding: '14px 18px', color: 'var(--text-main)' }}>
                      {b.eventTitle}
                    </td>
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ color: 'var(--text-main)', fontWeight: 500 }}>{b.userName}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>{b.userEmail}</div>
                    </td>
                    <td style={{ padding: '14px 18px', color: 'var(--text-muted)' }}>
                      {b.paymentMethod}
                    </td>
                    <td style={{ padding: '14px 18px', fontWeight: 700, color: 'var(--text-main)' }}>
                      ${b.totalAmount}
                    </td>
                    <td style={{ padding: '14px 18px' }}>
                      <span style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: '#22c55e15',
                        color: '#22c55e',
                        border: '1px solid #22c55e30'
                      }}>
                        Settled
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
