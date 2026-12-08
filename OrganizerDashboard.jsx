import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { EventCard } from '../components/EventCard';

export const OrganizerDashboard = ({ onOpenCreateModal, onEditEvent }) => {
  const { events, bookings, currentUser, deleteEvent } = useEvents();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEventForRoster, setSelectedEventForRoster] = useState(null);

  // Events belonging to this organizer (or fallback to all events if organizer created them)
  const myEvents = events.filter(e => e.organizerId === currentUser?.id || currentUser?.role === 'admin' || e.organizerName === currentUser?.organization);

  // Metrics
  const totalEvents = myEvents.length;
  const myEventIds = myEvents.map(e => e.id);
  const myBookings = bookings.filter(b => myEventIds.includes(b.eventId));
  const totalTicketsSold = myBookings.reduce((sum, b) => sum + (b.quantity || 1), 0);
  const totalRevenue = myBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  // Filtered by search
  const filteredEvents = myEvents.filter(event => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return event.title.toLowerCase().includes(q) ||
           event.location.toLowerCase().includes(q) ||
           event.category.toLowerCase().includes(q);
  });

  const handleExportCSV = (event) => {
    const attendees = bookings.filter(b => b.eventId === event.id);
    const headers = 'Booking Ref,Attendee Name,Email,Tier,Quantity,Amount Paid,Booked At\n';
    const rows = attendees.map(b =>
      `"${b.bookingRef}","${b.userName}","${b.userEmail}","${b.tierName}",${b.quantity},$${b.totalAmount},"${b.bookedAt}"`
    ).join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `${event.title.replace(/\s+/g, '_')}_Attendees.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Top Welcome & Create Button Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
            Organizer Studio
          </span>
          <h1 style={{ fontSize: '26px', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', marginTop: '4px' }}>
            Event Admin Dashboard
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
            Welcome back, <strong>{currentUser?.name}</strong> • {currentUser?.organization || 'Event Producer'}
          </p>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="btn-primary"
          style={{ padding: '10px 18px', fontSize: '14px' }}
        >
          + Create New Event
        </button>
      </div>

      {/* METRICS ROW (Minimalist / Monochromatic) */}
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
            Total Events
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginTop: '6px' }}>
            {totalEvents}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            Active on platform
          </div>
        </div>

        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '18px'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
            Tickets Sold
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginTop: '6px' }}>
            {totalTicketsSold}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            Across all your events
          </div>
        </div>

        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '18px'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
            Gross Event Revenue
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginTop: '6px' }}>
            ${totalRevenue.toLocaleString()}
          </div>
          <div style={{ fontSize: '11px', color: '#22c55e', marginTop: '2px' }}>
            ● Verified processed payments
          </div>
        </div>

        <div style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '18px'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
            Upcoming Sessions
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginTop: '6px' }}>
            {myEvents.filter(e => e.status === 'upcoming').length}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            Next: {myEvents[0]?.date || 'None'}
          </div>
        </div>
      </div>

      {/* SEARCH BAR (Required by user) */}
      <div style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '16px 20px',
        marginBottom: '28px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <input
            type="text"
            className="input-minimal"
            placeholder="Search your events by title, venue, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '40px', height: '40px', fontSize: '13px' }}
          />
        </div>
        <button
          onClick={onOpenCreateModal}
          className="btn-secondary"
          style={{ whiteSpace: 'nowrap', padding: '9px 14px' }}
        >
          + Add Event
        </button>
      </div>

      {/* EVENT MANAGEMENT DATA TABLE */}
      <div style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)' }}>
            Your Published Events ({filteredEvents.length})
          </h3>
          <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
            Manage pricing, examine attendee lists & exports
          </span>
        </div>

        {filteredEvents.length === 0 ? (
          <div style={{ padding: '48px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>📂</div>
            <div style={{ fontSize: '14px', fontWeight: 600 }}>No events found</div>
            <div style={{ fontSize: '12px', marginTop: '4px', color: 'var(--text-dim)' }}>Click "Create New Event" above to launch your first event.</div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--bg-surface-elevated)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-dim)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ padding: '12px 18px' }}>Event Name</th>
                  <th style={{ padding: '12px 18px' }}>Schedule</th>
                  <th style={{ padding: '12px 18px' }}>Capacity / Sold</th>
                  <th style={{ padding: '12px 18px' }}>Revenue</th>
                  <th style={{ padding: '12px 18px' }}>Status</th>
                  <th style={{ padding: '12px 18px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map(event => {
                  const eventAttendees = bookings.filter(b => b.eventId === event.id);
                  const soldCount = eventAttendees.reduce((sum, b) => sum + (b.quantity || 1), 0);
                  const totalCap = event.tiers?.reduce((sum, t) => sum + (t.total || 0), 0) || 100;
                  const eventRevenue = eventAttendees.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

                  return (
                    <tr
                      key={event.id}
                      style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.15s' }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-surface-elevated)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '14px 18px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <img
                            src={event.banner}
                            alt=""
                            style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }}
                          />
                          <div>
                            <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{event.title}</div>
                            <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>{event.location}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '14px 18px', color: 'var(--text-muted)' }}>
                        <div>{event.date}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>{event.time.split(' - ')[0]}</div>
                      </td>
                      <td style={{ padding: '14px 18px' }}>
                        <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>{soldCount} / {totalCap}</div>
                        <div style={{
                          width: '100px',
                          height: '4px',
                          background: 'var(--bg-subtle)',
                          borderRadius: '2px',
                          marginTop: '4px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${Math.min(100, Math.round((soldCount / totalCap) * 100))}%`,
                            height: '100%',
                            background: 'var(--text-main)'
                          }} />
                        </div>
                      </td>
                      <td style={{ padding: '14px 18px', fontWeight: 600, color: 'var(--text-main)' }}>
                        ${eventRevenue.toLocaleString()}
                      </td>
                      <td style={{ padding: '14px 18px' }}>
                        <span style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          padding: '2px 8px',
                          borderRadius: '4px',
                          background: 'var(--bg-subtle)',
                          color: 'var(--text-muted)',
                          border: '1px solid var(--border-color)'
                        }}>
                          {event.status}
                        </span>
                      </td>
                      <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                          <button
                            onClick={() => setSelectedEventForRoster(event)}
                            className="btn-secondary"
                            style={{ padding: '5px 10px', fontSize: '11px' }}
                            title="View attendee roster & export CSV"
                          >
                            Attendees ({eventAttendees.length})
                          </button>
                          <button
                            onClick={() => onEditEvent(event)}
                            className="btn-secondary"
                            style={{ padding: '5px 10px', fontSize: '11px' }}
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
                              padding: '5px 8px',
                              cursor: 'pointer',
                              fontSize: '11px'
                            }}
                            title="Delete Event"
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ATTENDEE ROSTER MODAL */}
      {selectedEventForRoster && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(5, 6, 8, 0.82)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          padding: '16px'
        }}>
          <div className="animate-fade-in" style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-color)',
            borderRadius: '14px',
            width: '100%',
            maxWidth: '680px',
            maxHeight: '85vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)'
          }}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: 600 }}>Attendee Roster</span>
                <h3 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-main)' }}>{selectedEventForRoster.title}</h3>
              </div>
              <button
                onClick={() => setSelectedEventForRoster(null)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
              >
                ✕
              </button>
            </div>

            <div style={{ padding: '16px 24px', flex: 1, overflowY: 'auto' }}>
              {bookings.filter(b => b.eventId === selectedEventForRoster.id).length === 0 ? (
                <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-dim)' }}>
                  No attendees have booked passes for this event yet.
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                  <thead>
                    <tr style={{ color: 'var(--text-dim)', borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                      <th style={{ padding: '8px' }}>Ref</th>
                      <th style={{ padding: '8px' }}>Attendee</th>
                      <th style={{ padding: '8px' }}>Tier</th>
                      <th style={{ padding: '8px' }}>Qty</th>
                      <th style={{ padding: '8px' }}>Paid</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.filter(b => b.eventId === selectedEventForRoster.id).map(b => (
                      <tr key={b.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '10px 8px', fontFamily: 'monospace', color: 'var(--text-dim)' }}>{b.bookingRef}</td>
                        <td style={{ padding: '10px 8px' }}>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{b.userName}</div>
                          <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>{b.userEmail}</div>
                        </td>
                        <td style={{ padding: '10px 8px', color: 'var(--text-muted)' }}>{b.tierName}</td>
                        <td style={{ padding: '10px 8px', color: 'var(--text-muted)' }}>{b.quantity}</td>
                        <td style={{ padding: '10px 8px', fontWeight: 600, color: 'var(--text-main)' }}>${b.totalAmount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                onClick={() => handleExportCSV(selectedEventForRoster)}
                className="btn-primary"
                style={{ fontSize: '12px' }}
              >
                📥 Export Attendees (.CSV)
              </button>
              <button
                onClick={() => setSelectedEventForRoster(null)}
                className="btn-secondary"
                style={{ fontSize: '12px' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
