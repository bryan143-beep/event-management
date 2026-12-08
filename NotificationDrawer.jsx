import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';

export const NotificationDrawer = ({ isOpen, onClose, onViewPass }) => {
  const { notifications, markNotificationRead, markAllNotificationsRead, deleteNotification, bookings } = useEvents();
  const [filter, setFilter] = useState('all'); // all, reminder, payment

  if (!isOpen) return null;

  const filteredNotifs = notifications.filter(n => {
    if (filter === 'reminder') return n.type === 'reminder';
    if (filter === 'payment') return n.type === 'payment' || n.type === 'sales';
    return true;
  });

  const getIconForType = (type) => {
    switch (type) {
      case 'reminder':
        return '#';
      case 'payment':
        return '#';
      case 'sales':
        return '#';
      case 'event_created':
        return ;
      default:
        return ;
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 6, 8, 0.7)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      justifyContent: 'flex-end',
      zIndex: 120
    }}>
      <div className="animate-fade-in" style={{
        background: 'var(--bg-surface)',
        borderLeft: '1px solid var(--border-color)',
        width: '100%',
        maxWidth: '420px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.5)'
      }}>
        {/* Header */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--bg-surface-elevated)'
        }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)' }}>
              Reminders & Notifications
            </h3>
            <p style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '2px' }}>
              Real-time schedule alerts & transaction logs
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '6px'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Filter Tabs & Quick Actions */}
        <div style={{
          padding: '12px 20px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => setFilter('all')}
              style={{
                background: filter === 'all' ? 'var(--bg-subtle)' : 'transparent',
                color: filter === 'all' ? 'var(--text-main)' : 'var(--text-muted)',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              All
            </button>
            <button
              onClick={() => setFilter('reminder')}
              style={{
                background: filter === 'reminder' ? 'var(--bg-subtle)' : 'transparent',
                color: filter === 'reminder' ? 'var(--text-main)' : 'var(--text-muted)',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Reminders
            </button>
            <button
              onClick={() => setFilter('payment')}
              style={{
                background: filter === 'payment' ? 'var(--bg-subtle)' : 'transparent',
                color: filter === 'payment' ? 'var(--text-main)' : 'var(--text-muted)',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Payments
            </button>
          </div>

          <button
            onClick={markAllNotificationsRead}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-dim)',
              fontSize: '11px',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            Mark all read
          </button>
        </div>

        {/* List of Notifications */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredNotifs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-dim)' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>🔕</div>
              <div style={{ fontSize: '13px', fontWeight: 600 }}>No notifications</div>
              <div style={{ fontSize: '11px', marginTop: '4px' }}>You're completely up to date.</div>
            </div>
          ) : (
            filteredNotifs.map(n => (
              <div
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                style={{
                  background: n.read ? 'var(--bg-surface-elevated)' : 'var(--bg-subtle)',
                  border: n.read ? '1px solid var(--border-color)' : '1px solid var(--border-light)',
                  borderRadius: '10px',
                  padding: '12px 14px',
                  display: 'flex',
                  gap: '12px',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                <div style={{ fontSize: '18px', flexShrink: 0, marginTop: '2px' }}>
                  {getIconForType(n.type)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)' }}>
                      {n.title}
                    </span>
                    <span style={{ fontSize: '10px', color: 'var(--text-dim)' }}>
                      {n.time}
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                    {n.message}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
                    {!n.read && (
                      <span style={{ fontSize: '10px', color: 'var(--text-main)', display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#f4f4f5' }}></span>
                        New Unread
                      </span>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(n.id);
                      }}
                      style={{
                        marginLeft: 'auto',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-dim)',
                        fontSize: '11px',
                        cursor: 'pointer'
                      }}
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border-color)', background: 'var(--bg-surface-elevated)', fontSize: '11px', color: 'var(--text-dim)', textAlign: 'center' }}>
          Reminders trigger automatically based on event start times.
        </div>
      </div>
    </div>
  );
};
