import React from 'react';

export const EventCard = ({ event, onBook, onEdit, isOrganizer, isAdmin, onDelete }) => {
  const lowestPrice = event.tiers && event.tiers.length > 0
    ? Math.min(...event.tiers.map(t => t.price))
    : 0;

  const totalSeats = event.tiers ? event.tiers.reduce((acc, t) => acc + t.total, 0) : 0;
  const availableSeats = event.tiers ? event.tiers.reduce((acc, t) => acc + t.available, 0) : 0;
  const soldSeats = totalSeats - availableSeats;
  const percentFilled = totalSeats > 0 ? Math.round((soldSeats / totalSeats) * 100) : 0;

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-color)',
      borderRadius: '12px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      position: 'relative'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.borderColor = 'var(--border-light)';
      e.currentTarget.style.boxShadow = '0 12px 24px -10px rgba(0, 0, 0, 0.4)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.borderColor = 'var(--border-color)';
      e.currentTarget.style.boxShadow = 'none';
    }}
    >
      {/* Banner Image */}
      <div style={{ position: 'relative', width: '100%', height: '170px', overflow: 'hidden', background: 'var(--bg-subtle)' }}>
        <img
          src={event.banner}
          alt={event.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.92)' }}
          loading="lazy"
        />
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          display: 'flex',
          gap: '6px'
        }}>
          <span style={{
            background: 'rgba(15, 17, 21, 0.85)',
            backdropFilter: 'blur(4px)',
            color: 'var(--text-main)',
            border: '1px solid var(--border-color)',
            fontSize: '11px',
            fontWeight: 600,
            padding: '3px 8px',
            borderRadius: '6px'
          }}>
            {event.category}
          </span>
          {event.isVirtual && (
            <span style={{
              background: 'rgba(15, 17, 21, 0.85)',
              backdropFilter: 'blur(4px)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-color)',
              fontSize: '11px',
              padding: '3px 8px',
              borderRadius: '6px'
            }}>
              Virtual
            </span>
          )}
        </div>

        <div style={{
          position: 'absolute',
          bottom: '10px',
          right: '12px',
          background: 'rgba(15, 17, 21, 0.9)',
          backdropFilter: 'blur(4px)',
          padding: '4px 8px',
          borderRadius: '6px',
          border: '1px solid var(--border-color)',
          fontSize: '12px',
          fontWeight: 700,
          color: 'var(--text-main)'
        }}>
          {lowestPrice === 0 ? 'Free Entry' : `From $${lowestPrice}`}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Date & Time */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-dim)', marginBottom: '8px' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>{formatDate(event.date)}</span>
          <span>•</span>
          <span>{event.time.split(' - ')[0]}</span>
        </div>

        {/* Title */}
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.35, marginBottom: '6px' }}>
          {event.title}
        </h3>

        {/* Subtitle / Description */}
        <p style={{
          fontSize: '13px',
          color: 'var(--text-muted)',
          lineHeight: 1.5,
          marginBottom: '16px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {event.subtitle || event.description}
        </p>

        {/* Location */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '14px', marginTop: 'auto' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {event.location}
          </span>
        </div>

        {/* Organizer info */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '12px', marginTop: '4px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
            Hosted by <strong style={{ color: 'var(--text-muted)' }}>{event.organizerName}</strong>
          </span>
          <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
            {availableSeats > 0 ? `${availableSeats} spots left` : 'Sold Out'}
          </span>
        </div>

        {/* Actions */}
        <div style={{ marginTop: '14px', display: 'flex', gap: '8px' }}>
          {(isOrganizer || isAdmin) ? (
            <>
              <button
                onClick={() => onEdit(event)}
                className="btn-secondary"
                style={{ flex: 1, padding: '7px 10px', fontSize: '12px' }}
              >
                Edit Event
              </button>
              {onDelete && (
                <button
                  onClick={() => onDelete(event.id)}
                  className="btn-secondary"
                  style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)', padding: '7px 10px', fontSize: '12px' }}
                >
                  Delete
                </button>
              )}
            </>
          ) : (
            <button
              onClick={() => onBook(event)}
              className="btn-primary"
              style={{ width: '100%', padding: '9px 14px' }}
              disabled={availableSeats <= 0}
            >
              {availableSeats > 0 ? 'Book Tickets' : 'Sold Out'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
