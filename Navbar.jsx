import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';

export const Navbar = ({ activeTab, setActiveTab, onOpenLogin, onOpenNotifications, unreadCount }) => {
  const { currentUser, logout, loginByRole, theme, setTheme } = useEvents();
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return <span style={{ background: '#27272a', color: '#f4f4f5', border: '1px solid #3f3f46', fontSize: '11px', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>Super Admin</span>;
      case 'event_admin':
        return <span style={{ background: '#1e293b', color: '#cbd5e1', border: '1px solid #334155', fontSize: '11px', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>Event Admin</span>;
      case 'user':
      default:
        return <span style={{ background: '#18181b', color: '#a1a1aa', border: '1px solid #27272a', fontSize: '11px', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>Attendee User</span>;
    }
  };

  return (
    <>
      {/* Top Persistent Role Switcher Bar */}
      {currentUser && (
        <div style={{
          background: 'var(--bg-surface-elevated)',
          borderBottom: '1px solid var(--border-color)',
          padding: '8px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '12px',
          flexWrap: 'wrap',
          gap: '10px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--text-dim)', textTransform: 'uppercase', fontSize: '10px', letterSpacing: '0.05em', fontWeight: 600 }}>
              Active Portal:
            </span>
            {getRoleBadge(currentUser.role)}
            <span style={{ color: 'var(--text-muted)' }}>({currentUser.name})</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--text-dim)', fontSize: '11px' }}>Quick Switch:</span>
            <button
              onClick={() => { loginByRole('admin'); setActiveTab('dashboard'); }}
              style={{
                background: currentUser.role === 'admin' ? 'var(--text-main)' : 'var(--bg-subtle)',
                color: currentUser.role === 'admin' ? 'var(--bg-main)' : 'var(--text-main)',
                border: '1px solid var(--border-color)',
                padding: '3px 10px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
               Admin
            </button>
            <button
              onClick={() => { loginByRole('event_admin'); setActiveTab('dashboard'); }}
              style={{
                background: currentUser.role === 'event_admin' ? 'var(--text-main)' : 'var(--bg-subtle)',
                color: currentUser.role === 'event_admin' ? 'var(--bg-main)' : 'var(--text-main)',
                border: '1px solid var(--border-color)',
                padding: '3px 10px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
               Organizer
            </button>
            <button
              onClick={() => { loginByRole('user'); setActiveTab('dashboard'); }}
              style={{
                background: currentUser.role === 'user' ? 'var(--text-main)' : 'var(--bg-subtle)',
                color: currentUser.role === 'user' ? 'var(--bg-main)' : 'var(--text-main)',
                border: '1px solid var(--border-color)',
                padding: '3px 10px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
               User
            </button>
            <button
              onClick={() => { logout(); onOpenLogin(); }}
              style={{
                background: 'rgba(239, 68, 68, 0.1)',
                color: '#ef4444',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                padding: '3px 12px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
               Logout
            </button>
          </div>
        </div>
      )}

      {/* Main Header */}
      <header style={{
        borderBottom: '1px solid var(--border-color)',
        background: 'var(--bg-surface)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backdropFilter: 'blur(8px)'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}>
          {/* Brand Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            <div
              onClick={() => setActiveTab('dashboard')}
              style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', textDecoration: 'none' }}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'var(--text-main)',
                color: 'var(--bg-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '15px'
              }}>
                EF
              </div>
              <div>
                <span style={{ fontWeight: 700, fontSize: '16px', letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
                  EventFlow
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-dim)', marginLeft: '6px', fontWeight: 500 }}>
                  Minimal
                </span>
              </div>
            </div>

            {/* Navigation Links based on role */}
            {currentUser && (
              <nav style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  style={{
                    background: activeTab === 'dashboard' ? 'var(--bg-subtle)' : 'transparent',
                    color: activeTab === 'dashboard' ? 'var(--text-main)' : 'var(--text-muted)',
                    border: 'none',
                    padding: '7px 14px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {currentUser.role === 'admin' ? 'Platform Overview' : currentUser.role === 'event_admin' ? 'Organizer Dashboard' : 'Explore Events'}
                </button>

                {currentUser.role === 'user' && (
                  <button
                    onClick={() => setActiveTab('my-bookings')}
                    style={{
                      background: activeTab === 'my-bookings' ? 'var(--bg-subtle)' : 'transparent',
                      color: activeTab === 'my-bookings' ? 'var(--text-main)' : 'var(--text-muted)',
                      border: 'none',
                      padding: '7px 14px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    My Bookings
                  </button>
                )}

                {currentUser.role === 'event_admin' && (
                  <button
                    onClick={() => setActiveTab('my-events')}
                    style={{
                      background: activeTab === 'my-events' ? 'var(--bg-subtle)' : 'transparent',
                      color: activeTab === 'my-events' ? 'var(--text-main)' : 'var(--text-muted)',
                      border: 'none',
                      padding: '7px 14px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    My Events & Sales
                  </button>
                )}

                {currentUser.role === 'admin' && (
                  <>
                    <button
                      onClick={() => setActiveTab('all-events')}
                      style={{
                        background: activeTab === 'all-events' ? 'var(--bg-subtle)' : 'transparent',
                        color: activeTab === 'all-events' ? 'var(--text-main)' : 'var(--text-muted)',
                        border: 'none',
                        padding: '7px 14px',
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      Events Control
                    </button>
                    <button
                      onClick={() => setActiveTab('users')}
                      style={{
                        background: activeTab === 'users' ? 'var(--bg-subtle)' : 'transparent',
                        color: activeTab === 'users' ? 'var(--text-main)' : 'var(--text-muted)',
                        border: 'none',
                        padding: '7px 14px',
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      Users & Roles
                    </button>
                    <button
                      onClick={() => setActiveTab('transactions')}
                      style={{
                        background: activeTab === 'transactions' ? 'var(--bg-subtle)' : 'transparent',
                        color: activeTab === 'transactions' ? 'var(--text-main)' : 'var(--text-muted)',
                        border: 'none',
                        padding: '7px 14px',
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      Transactions
                    </button>
                  </>
                )}
              </nav>
            )}
          </div>

          {/* Right side controls: Notifications, Role Switcher, Profile, Explicit Logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              title="Toggle Theme"
              style={{
                background: 'transparent',
                border: '1px solid var(--border-color)',
                color: 'var(--text-muted)',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              {theme === 'dark' ? 'black' : 'light'}
            </button>

            {/* Notifications & Reminders Bell */}
            {currentUser && (
              <button
                onClick={onOpenNotifications}
                title="Event Reminders & Alerts"
                style={{
                  position: 'relative',
                  background: 'transparent',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-muted)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                ⏰
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-3px',
                    right: '-3px',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: '#f4f4f5',
                    color: '#09090b',
                    fontSize: '10px',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid var(--bg-surface)'
                  }}>
                    {unreadCount}
                  </span>
                )}
              </button>
            )}

            {/* Current User Info & Explicit Logout */}
            {currentUser ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  onClick={() => setShowRoleMenu(!showRoleMenu)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '5px 10px',
                    borderRadius: '8px',
                    background: 'var(--bg-surface-elevated)',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer'
                  }}
                  title="Click to switch portal"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    style={{ width: '26px', height: '26px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-main)' }}>
                      {currentUser.name}
                    </span>
                    <span style={{ fontSize: '10px', color: 'var(--text-dim)' }}>
                      {currentUser.role === 'admin' ? 'Admin' : currentUser.role === 'event_admin' ? 'Organizer' : 'User'}
                    </span>
                  </div>
                </div>

                {/* Explicit Logout Button in Header */}
                <button
                  onClick={() => { logout(); onOpenLogin(); }}
                  style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    color: '#ef4444',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    padding: '6px 14px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <span>{"<="} </span> Logout
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="btn-primary"
              >
                <span>{"=>"} </span> Sign In 
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
};
