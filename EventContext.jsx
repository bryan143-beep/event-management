import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_USERS,
  INITIAL_EVENTS,
  INITIAL_BOOKINGS,
  INITIAL_NOTIFICATIONS
} from '../data/mockData';

const EventContext = createContext(null);

const STORAGE_KEYS = {
  USERS: 'eventflow_users_v1',
  CURRENT_USER: 'eventflow_current_user_v1',
  EVENTS: 'eventflow_events_v1',
  BOOKINGS: 'eventflow_bookings_v1',
  NOTIFICATIONS: 'eventflow_notifications_v1'
};

export const EventProvider = ({ children }) => {
  // Load state from localStorage or fallback to initial data
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return saved ? JSON.parse(saved) : null;
  });

  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.EVENTS);
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [theme, setTheme] = useState('dark'); // 'dark' | 'light'

  // Persist state updates to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  // Auth functions
  const loginByRole = (role) => {
    const targetUser = users.find(u => u.role === role) || users[0];
    setCurrentUser(targetUser);
    return targetUser;
  };

  const loginWithCredentials = (email, password) => {
    const found = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (found) {
      setCurrentUser(found);
      return { success: true, user: found };
    }
    // Auto-create attendee if new user logs in
    const newUser = {
      id: `usr_${Date.now()}`,
      name: email.split('@')[0],
      email: email.trim(),
      role: 'user',
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`,
      title: 'Attendee'
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // Event Management (For Organizers and Admin)
  const createEvent = (eventData) => {
    const newId = `evt-${Date.now().toString().slice(-4)}`;
    const newEvent = {
      ...eventData,
      id: newId,
      status: 'upcoming',
      organizerId: currentUser ? currentUser.id : 'usr_org_1',
      organizerName: currentUser?.organization || currentUser?.name || 'Authorized Organizer',
      featured: false,
      banner: eventData.banner || 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&auto=format&fit=crop&q=80'
    };

    setEvents(prev => [newEvent, ...prev]);

    // Dispatch notification to user / organizer
    addNotification({
      userId: currentUser?.id,
      type: 'event_created',
      title: 'Event Published',
      message: `Your event "${newEvent.title}" has been published and is now open for booking.`,
      eventId: newId
    });

    return newEvent;
  };

  const updateEvent = (eventId, updatedFields) => {
    setEvents(prev => prev.map(ev => ev.id === eventId ? { ...ev, ...updatedFields } : ev));
  };

  const deleteEvent = (eventId) => {
    setEvents(prev => prev.filter(ev => ev.id !== eventId));
  };

  // Booking & Payment
  const bookTickets = ({ eventId, tierId, quantity, attendeeDetails, paymentInfo }) => {
    const targetEvent = events.find(e => e.id === eventId);
    if (!targetEvent) throw new Error('Event not found');

    const targetTier = targetEvent.tiers.find(t => t.id === tierId) || targetEvent.tiers[0];
    const totalAmount = targetTier.price * quantity;

    // Decrement capacity
    setEvents(prev => prev.map(ev => {
      if (ev.id !== eventId) return ev;
      return {
        ...ev,
        tiers: ev.tiers.map(t => {
          if (t.id !== tierId) return t;
          return { ...t, available: Math.max(0, t.available - quantity) };
        })
      };
    }));

    const bookingRef = `EF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking = {
      id: `bkg-${Date.now().toString().slice(-5)}`,
      eventId: targetEvent.id,
      eventTitle: targetEvent.title,
      eventDate: targetEvent.date,
      eventTime: targetEvent.time,
      eventLocation: targetEvent.location,
      userId: currentUser?.id || 'usr_guest',
      userName: attendeeDetails.name || currentUser?.name || 'Guest Attendee',
      userEmail: attendeeDetails.email || currentUser?.email || 'guest@example.com',
      tierName: targetTier.name,
      quantity,
      unitPrice: targetTier.price,
      totalAmount,
      paymentMethod: paymentInfo.method === 'card'
        ? `Card (ending ${paymentInfo.cardNumber.slice(-4) || '8842'})`
        : paymentInfo.method === 'paypal' ? 'PayPal Express' : 'Wire / Instant Bank',
      transactionId: `txn_${Math.random().toString(36).substring(2, 9)}`,
      bookingRef,
      status: 'confirmed',
      bookedAt: new Date().toISOString(),
      reminderEnabled: true,
      reminderTime: '24h_before'
    };

    setBookings(prev => [newBooking, ...prev]);

    // Dispatch attendee notification
    addNotification({
      userId: currentUser?.id,
      type: 'payment',
      title: 'Payment & Booking Confirmed',
      message: `Your booking (${bookingRef}) for "${targetEvent.title}" is confirmed. Amount: $${totalAmount}.`,
      eventId: targetEvent.id
    });

    // Schedule automated upcoming reminder notification
    addNotification({
      userId: currentUser?.id,
      type: 'reminder',
      title: 'Reminder Set for Event',
      message: `Automated 24h reminder scheduled for "${targetEvent.title}" on ${targetEvent.date}.`,
      eventId: targetEvent.id
    });

    // Notify event organizer about sale
    addNotification({
      userId: targetEvent.organizerId,
      type: 'sales',
      title: 'New Booking Received',
      message: `${newBooking.userName} booked ${quantity}x ${targetTier.name} for "${targetEvent.title}" ($${totalAmount}).`,
      eventId: targetEvent.id
    });

    return newBooking;
  };
const cancelBooking = async (bookingId) => {
  const booking = bookings.find(b => b.id === bookingId);
  if (!booking) return;

  // Prevent double cancel / double refund
  if (booking.status === 'cancelled' || booking.refundStatus === 'refunded') {
    addNotification({
      userId: currentUser?.id,
      type: 'system',
      title: 'Already Cancelled',
      message: `Booking ${booking.bookingRef} was already cancelled.`,
      eventId: booking.eventId
    });
    return;
  }

  // Work out refund amount (adjust to your own refund policy)
  const refundAmount = booking.totalAmount ?? (booking.price * booking.quantity);

  // 1. Process the refund first
  let refund;
  try {
    refund = await processRefund({
      paymentId: booking.paymentId,       // from your payment provider
      amount: refundAmount,
      reason: 'Booking cancelled by user',
    });
  } catch (err) {
    console.error('Refund failed:', err);
    addNotification({
      userId: currentUser?.id,
      type: 'system',
      title: 'Refund Failed',
      message: `We couldn't cancel booking ${booking.bookingRef}. Please try again or contact support.`,
      eventId: booking.eventId
    });
    return; // nothing changed, so booking stays active
  }

  // 2. Restore ticket capacity
  setEvents(prev => prev.map(ev => {
    if (ev.id !== booking.eventId) return ev;
    return {
      ...ev,
      tiers: ev.tiers.map(t =>
        t.name === booking.tierName
          ? { ...t, available: t.available + booking.quantity }
          : t
      )
    };
  }));

  // 3. Mark booking cancelled + record refund details
  setBookings(prev => prev.map(b =>
    b.id === bookingId
      ? {
          ...b,
          status: 'cancelled',
          refundStatus: 'refunded',
          refundAmount,
          refundId: refund?.id,
          cancelledAt: new Date().toISOString(),
        }
      : b
  ));

  // 4. Notify the user
  addNotification({
    userId: currentUser?.id,
    type: 'system',
    title: 'Booking Cancelled',
    message: `Booking ${booking.bookingRef} was cancelled. A refund of ${refundAmount} has been issued.`,
    eventId: booking.eventId
  });
};

  const toggleReminder = (bookingId, enabled, timing = '24h_before') => {
    setBookings(prev => prev.map(b => {
      if (b.id !== bookingId) return b;
      return { ...b, reminderEnabled: enabled, reminderTime: timing };
    }));

    if (enabled) {
      addNotification({
        userId: currentUser?.id,
        type: 'reminder',
        title: 'Event Reminder Configured',
        message: `You will be notified ${timing.replace('_', ' ')} for your scheduled event.`
      });
    }
  };

  // Notification helpers
  const addNotification = ({ userId, type, title, message, eventId }) => {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      userId: userId || currentUser?.id,
      type: type || 'system',
      title,
      message,
      time: 'Just now',
      read: false,
      eventId
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (notifId) => {
    setNotifications(prev => prev.filter(n => n.id !== notifId));
  };

  const resetDemoData = () => {
    setUsers(INITIAL_USERS);
    setCurrentUser(INITIAL_USERS.find(u => u.role === 'user'));
    setEvents(INITIAL_EVENTS);
    setBookings(INITIAL_BOOKINGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    localStorage.clear();
  };

  return (
    <EventContext.Provider value={{
      users,
      currentUser,
      events,
      bookings,
      notifications,
      theme,
      setTheme,
      loginByRole,
      loginWithCredentials,
      logout,
      createEvent,
      updateEvent,
      deleteEvent,
      bookTickets,
      cancelBooking,
      toggleReminder,
      addNotification,
      markNotificationRead,
      markAllNotificationsRead,
      deleteNotification,
      resetDemoData
    }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) throw new Error('useEvents must be used within an EventProvider');
  return context;
};
