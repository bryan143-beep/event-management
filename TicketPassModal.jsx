import React from 'react';
import { useEvents } from '../context/EventContext';

export const TicketPassModal = ({ booking, isOpen, onClose }) => {
  const { toggleReminder } = useEvents();

  if (!isOpen || !booking) return null;

  // Calculate days/hours left
  const calculateTimeLeft = () => {
    try {
      const eventTime = new Date(booking.eventDate).getTime();
      const now = new Date().getTime();
      const diff = eventTime - now;
      if (diff <= 0) return 'Event today or in progress';
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      return `${days} days, ${hours} hours away`;
    } catch {
      return 'Upcoming';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 6, 8, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 110,
      padding: '16px'
    }}>
      <div className="animate-fade-in" style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-color)',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '440px',
        position: 'relative',
        boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.7)',
        overflow: 'hidden'
      }}>
        {/* Pass Top Bar */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--bg-surface-elevated)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '14px' }}>🎟️</span>
            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>Official Admission Pass</span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Pass Card Body */}
        <div style={{ padding: '24px' }}>
          {/* Ticket Header & Status */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{
              background: '#22c55e15',
              color: '#22c55e',
              border: '1px solid #22c55e30',
              padding: '3px 10px',
              borderRadius: '9999px',
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              ● Confirmed & Active
            </span>
            <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'monospace' }}>
              REF: {booking.bookingRef}
            </span>
          </div>

          <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.3, marginBottom: '6px' }}>
            {booking.eventTitle}
          </h3>

          {/* Event Details Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-color)',
            borderRadius: '10px',
            padding: '14px',
            margin: '16px 0',
            fontSize: '12px'
          }}>
            <div>
              <div style={{ color: 'var(--text-dim)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Date & Time</div>
              <div style={{ color: 'var(--text-main)', fontWeight: 600, marginTop: '2px' }}>{booking.eventDate}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{booking.eventTime}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-dim)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pass Tier</div>
              <div style={{ color: 'var(--text-main)', fontWeight: 600, marginTop: '2px' }}>{booking.tierName}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>Qty: {booking.quantity} Attendee(s)</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-dim)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Attendee Name</div>
              <div style={{ color: 'var(--text-main)', fontWeight: 600, marginTop: '2px' }}>{booking.userName}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-dim)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location / Gate</div>
              <div style={{ color: 'var(--text-main)', fontWeight: 600, marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {booking.eventLocation}
              </div>
            </div>
          </div>

          {/* Reminder Countdown Banner */}
          <div style={{
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '14px' }}></span>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Event Countdown</div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-main)' }}>{calculateTimeLeft()}</div>
              </div>
            </div>
            <button
              onClick={() => toggleReminder(booking.id, !booking.reminderEnabled, '24h_before')}
              style={{
                background: booking.reminderEnabled ? 'var(--text-main)' : 'transparent',
                color: booking.reminderEnabled ? 'var(--bg-main)' : 'var(--text-muted)',
                border: '1px solid var(--border-light)',
                fontSize: '11px',
                fontWeight: 600,
                padding: '4px 8px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              {booking.reminderEnabled ? '✓ Reminders On' : '+ Enable Reminder'}
            </button>
          </div>

          {/* QR Code Graphic for Admission */}
          <div style={{
            background: '#ffffff',
            borderRadius: '10px',
            padding: '16px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.05)'
          }}>
            {/* SVG Minimal QR Code Simulation */}
            <svg width="140" height="140" viewBox="0 0 100 100" fill="#000000">
              {/* Outer Position Markers */}
              <rect x="5" y="5" width="26" height="26" fill="black" />
              <rect x="8" y="8" width="20" height="20" fill="white" />
              <rect x="12" y="12" width="12" height="12" fill="black" />

              <rect x="69" y="5" width="26" height="26" fill="black" />
              <rect x="72" y="8" width="20" height="20" fill="white" />
              <rect x="76" y="12" width="12" height="12" fill="black" />

              <rect x="5" y="69" width="26" height="26" fill="black" />
              <rect x="8" y="72" width="20" height="20" fill="white" />
              <rect x="12" y="76" width="12" height="12" fill="black" />

              {/* Data Blocks */}
              <rect x="36" y="8" width="5" height="5" />
              <rect x="44" y="8" width="5" height="5" />
              <rect x="52" y="14" width="5" height="5" />
              <rect x="36" y="22" width="5" height="5" />
              <rect x="48" y="24" width="8" height="5" />

              <rect x="10" y="38" width="6" height="6" />
              <rect x="22" y="42" width="5" height="5" />
              <rect x="35" y="36" width="8" height="8" />
              <rect x="48" y="40" width="5" height="5" />
              <rect x="62" y="36" width="10" height="6" />
              <rect x="80" y="40" width="8" height="6" />

              <rect x="36" y="55" width="6" height="6" />
              <rect x="48" y="52" width="6" height="6" />
              <rect x="60" y="58" width="12" height="6" />
              <rect x="80" y="54" width="6" height="6" />

              <rect x="38" y="70" width="8" height="6" />
              <rect x="52" y="76" width="8" height="6" />
              <rect x="68" y="72" width="6" height="6" />
              <rect x="82" y="78" width="6" height="6" />
            </svg>

            <span style={{ color: '#52525b', fontSize: '11px', fontFamily: 'monospace', letterSpacing: '0.1em', marginTop: '8px' }}>
              SCAN AT DOOR / GATE
            </span>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button
              onClick={handlePrint}
              className="btn-primary"
              style={{ flex: 1, padding: '10px' }}
            >
              🖨️ Print / Save Pass
            </button>
            <button
              onClick={onClose}
              className="btn-secondary"
              style={{ flex: 1, padding: '10px' }}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
