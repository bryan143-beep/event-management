import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { EventCard } from '../components/EventCard';

export const UserDashboard = ({ onBookEvent, onViewPass, currentTab }) => {
  const { events, bookings, currentUser, cancelBooking, toggleReminder } = useEvents();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceFilter, setPriceFilter] = useState('all'); // all, free, under100, above100

  const categories = ['All', 'Technology', 'Design', 'Finance', 'Startups', 'Workshops'];

  // Filter events
  const filteredEvents = events.filter(event => {
    // Category filter
    if (selectedCategory !== 'All' && event.category !== selectedCategory) {
      return false;
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = event.title?.toLowerCase().includes(q);
      const matchDesc = event.description?.toLowerCase().includes(q);
      const matchLoc = event.location?.toLowerCase().includes(q);
      const matchTag = event.tags?.some(t => t.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchLoc && !matchTag) return false;
    }

    // Price filter
    const lowestPrice = event.tiers && event.tiers.length > 0
      ? Math.min(...event.tiers.map(t => t.price))
      : 0;

    if (priceFilter === 'free' && lowestPrice > 0) return false;
    if (priceFilter === 'under100' && lowestPrice > 100) return false;
    if (priceFilter === 'above100' && lowestPrice <= 100) return false;

    return true;
  });

  // User bookings
  const myBookings = bookings.filter(b => b.userId === currentUser?.id || b.userEmail === currentUser?.email);

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
      {/* MY BOOKINGS TAB */}
      {currentTab === 'my-bookings' ? (
        <div>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
              Attendee Portal
            </span>
            <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-main)', marginTop: '4px' }}>
              My Bookings & Digital Passes
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Manage your confirmed admissions, download e-ticket QR vouchers, and adjust automated reminders.
            </p>
          </div>

          {myBookings.length === 0 ? (
            <div style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '60px 20px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>🎟️</div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '6px' }}>
                No active bookings found
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                You haven't reserved tickets for any upcoming events yet.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
              {myBookings.map(booking => (
                <div
                  key={booking.id}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span style={{
                        fontSize: '10px',
                        fontFamily: 'monospace',
                        color: 'var(--text-dim)',
                        background: 'var(--bg-subtle)',
                        padding: '2px 6px',
                        borderRadius: '4px'
                      }}>
                        {booking.bookingRef}
                      </span>
                      <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)', marginTop: '6px' }}>
                        {booking.eventTitle}
                      </h3>
                    </div>
                    <span style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '3px 8px',
                      borderRadius: '9999px',
                      background: booking.status === 'confirmed' ? '#22c55e15' : '#ef444415',
                      color: booking.status === 'confirmed' ? '#22c55e' : '#ef4444',
                      border: `1px solid ${booking.status === 'confirmed' ? '#22c55e30' : '#ef444430'}`
                    }}>
                      {booking.status}
                    </span>
                  </div>

                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div>📅 {booking.eventDate} ({booking.eventTime})</div>
                    <div>📍 {booking.eventLocation}</div>
                    <div>🎫 {booking.tierName} • Qty: {booking.quantity} • Paid: ${booking.totalAmount}</div>
                  </div>

                  {/* Reminder Toggle */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'var(--bg-surface-elevated)',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '12px' }}>⏰</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Automated Reminder</span>
                    </div>
                    <button
                      onClick={() => toggleReminder(booking.id, !booking.reminderEnabled, '24h_before')}
                      style={{
                        background: booking.reminderEnabled ? 'var(--text-main)' : 'transparent',
                        color: booking.reminderEnabled ? 'var(--bg-main)' : 'var(--text-dim)',
                        border: '1px solid var(--border-light)',
                        fontSize: '10px',
                        fontWeight: 600,
                        padding: '3px 8px',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      {booking.reminderEnabled ? 'Active (24h)' : 'Off'}
                    </button>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                    <button
                      onClick={() => onViewPass(booking)}
                      className="btn-primary"
                      style={{ flex: 1, padding: '8px' }}
                    >
                      🎟️ Digital Pass & QR
                    </button>
                    {booking.status === 'confirmed' && (
                      <button
                        onClick={() => cancelBooking(booking.id)}
                        className="btn-secondary"
                        style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)', padding: '8px 12px' }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* EXPLORE & SEARCH EVENTS (DEFAULT USER VIEW) */
        <div>
          {/* Header Banner */}
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
              Curated Conferences, Forums & Workshops
            </span>
            <h1 style={{ fontSize: '26px', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', marginTop: '4px' }}>
              Discover & Reserve Events
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px', maxWidth: '640px' }}>
              Minimalist event discovery with seamless 1-click booking, instant mock checkout, and schedule reminders.
            </p>
          </div>

          {/* SEARCH BAR & FILTERS SECTION (Requested by User) */}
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
            {/* Search Input */}
            <div style={{ position: 'relative', width: '100%' }}>
              <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </div>
              <input
                type="text"
                className="input-minimal"
                placeholder="Search events by title, description, speaker, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '40px', height: '42px', fontSize: '14px' }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category Pills & Price Filter */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              {/* Category Pills */}
              <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '2px' }}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      background: selectedCategory === cat ? 'var(--text-main)' : 'var(--bg-surface-elevated)',
                      color: selectedCategory === cat ? 'var(--bg-main)' : 'var(--text-muted)',
                      border: '1px solid var(--border-color)',
                      padding: '6px 14px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Price Filter Dropdown */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Pricing:</span>
                <select
                  className="input-minimal"
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value)}
                  style={{ width: 'auto', padding: '6px 10px', fontSize: '12px', cursor: 'pointer' }}
                >
                  <option value="all">All Prices</option>
                  <option value="free">Free Only</option>
                  <option value="under100">Under $100</option>
                  <option value="above100">$100 & Above</option>
                </select>
              </div>
            </div>
          </div>

          {/* EVENTS LISTING GRID */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)' }}>
              Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
            </span>
            {searchQuery && (
              <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
                Filtering by "{searchQuery}"
              </span>
            )}
          </div>

          {filteredEvents.length === 0 ? (
            <div style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '60px 20px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>🔍</div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '6px' }}>
                No events matched your search criteria
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                Try adjusting your search terms or clearing selected category filters.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setPriceFilter('all'); }}
                className="btn-secondary"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '24px'
            }}>
              {filteredEvents.map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  onBook={onBookEvent}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
