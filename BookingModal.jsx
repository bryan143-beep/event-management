import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';

export const BookingModal = ({ event, isOpen, onClose, onViewPass }) => {
  const { currentUser, bookTickets } = useEvents();

  const [step, setStep] = useState(1); // 1: Select tickets & info, 2: Payment, 3: Success
  const [selectedTierId, setSelectedTierId] = useState(event?.tiers?.[0]?.id || '');
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState('+1 (555) 019-2834');
  const [reminderPreference, setReminderPreference] = useState('24h_before');

  // Payment states
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('884');
  const [cardName, setCardName] = useState(currentUser?.name || 'Alex Rivera');
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [formError, setFormError] = useState('');

  if (!isOpen || !event) return null;

  const currentTier = event.tiers?.find(t => t.id === selectedTierId) || event.tiers?.[0];
  const unitPrice = currentTier ? currentTier.price : 0;
  const rawTotal = unitPrice * quantity;
  const discountAmount = Math.round(rawTotal * (discountPercent / 100));
  const finalTotal = Math.max(0, rawTotal - discountAmount);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'MINIMAL15' || promoCode.trim().toUpperCase() === 'EARLY2026') {
      setDiscountPercent(15);
      setFormError('');
    } else {
      setFormError('Invalid promotional code. Try "EARLY2026"');
    }
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setFormError('Please enter attendee name and email.');
      return;
    }
    setFormError('');
    setStep(2);
  };

  const handleProcessPayment = () => {
    setIsProcessing(true);
    setFormError('');

    setTimeout(() => {
      try {
        const booking = bookTickets({
          eventId: event.id,
          tierId: selectedTierId,
          quantity,
          attendeeDetails: { name, email, phone },
          paymentInfo: {
            method: paymentMethod,
            cardNumber: cardNumber.replace(/\s+/g, '')
          }
        });

        setIsProcessing(false);
        setConfirmedBooking(booking);
        setStep(3);
      } catch (err) {
        setIsProcessing(false);
        setFormError(err.message || 'Payment simulation failed.');
      }
    }, 1200);
  };

  const handleDownloadCalendar = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//EventFlow//Event Booking//EN
BEGIN:VEVENT
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${event.title.replace(/\s+/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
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
        maxWidth: '560px',
        maxHeight: '90vh',
        overflowY: 'auto',
        position: 'relative',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)'
      }}>
        {/* Modal Top Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          background: 'var(--bg-surface)',
          zIndex: 10
        }}>
          <div>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', fontWeight: 600 }}>
              Step {step} of 3
            </span>
            <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-main)' }}>
              {step === 1 && 'Select Tickets & Attendee'}
              {step === 2 && 'Complete Payment'}
              {step === 3 && 'Booking Confirmed'}
            </h2>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: '6px'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '24px' }}>
          {formError && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.25)',
              color: '#f87171',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '12px',
              marginBottom: '16px'
            }}>
              {formError}
            </div>
          )}

          {/* STEP 1: TICKET SELECTION & ATTENDEE INFO */}
          {step === 1 && (
            <form onSubmit={handleProceedToPayment}>
              {/* Event Mini Summary */}
              <div style={{
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-color)',
                borderRadius: '10px',
                padding: '14px',
                marginBottom: '20px'
              }}>
                <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)', marginBottom: '4px' }}>
                  {event.title}
                </h4>
                <div style={{ fontSize: '12px', color: 'var(--text-dim)', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <span>📅 {event.date}</span>
                  <span>⏰ {event.time}</span>
                  <span>📍 {event.location}</span>
                </div>
              </div>

              {/* Ticket Tiers */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                  Select Pass Tier
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {event.tiers?.map(tier => (
                    <div
                      key={tier.id}
                      onClick={() => setSelectedTierId(tier.id)}
                      style={{
                        border: selectedTierId === tier.id ? '1px solid var(--text-main)' : '1px solid var(--border-color)',
                        background: selectedTierId === tier.id ? 'var(--bg-subtle)' : 'var(--bg-surface-elevated)',
                        borderRadius: '8px',
                        padding: '12px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        transition: 'all 0.15s'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>{tier.name}</span>
                          <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>({tier.available} spots left)</span>
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{tier.description}</div>
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)' }}>
                        ${tier.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px 16px' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)' }}>Tickets Quantity</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Max 5 passes per booking</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '6px',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-main)',
                      fontSize: '16px',
                      cursor: 'pointer'
                    }}
                  >
                    -
                  </button>
                  <span style={{ fontSize: '15px', fontWeight: 700, width: '20px', textAlign: 'center', color: 'var(--text-main)' }}>
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.min(5, quantity + 1))}
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '6px',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-main)',
                      fontSize: '16px',
                      cursor: 'pointer'
                    }}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Attendee Details Form */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Attendee Contact Information
                </label>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Full Name</label>
                  <input
                    type="text"
                    required
                    className="input-minimal"
                    placeholder="e.g. Alex Rivera"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Email Address (for ticket QR & updates)</label>
                  <input
                    type="email"
                    required
                    className="input-minimal"
                    placeholder="alex.rivera@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Event Reminder Notification</label>
                  <select
                    className="input-minimal"
                    value={reminderPreference}
                    onChange={(e) => setReminderPreference(e.target.value)}
                    style={{ cursor: 'pointer' }}
                  >
                    <option value="24h_before">Send reminder 24 hours before</option>
                    <option value="1h_before">Send reminder 1 hour before</option>
                    <option value="1w_before">Send reminder 1 week before</option>
                    <option value="disabled">No reminders</option>
                  </select>
                </div>
              </div>

              {/* Footer Total & Proceed */}
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Subtotal</div>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-main)' }}>
                    ${rawTotal}
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ padding: '10px 20px', fontSize: '14px' }}
                >
                  Proceed to Payment →
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: PAYMENT SYSTEM */}
          {step === 2 && (
            <div>
              {/* Order Breakdown */}
              <div style={{
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '14px',
                marginBottom: '20px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-main)', marginBottom: '6px' }}>
                  <span>{currentTier.name} x {quantity}</span>
                  <span>${rawTotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#22c55e', marginBottom: '6px' }}>
                    <span>Promo Discount ({discountPercent}%)</span>
                    <span>-${discountAmount}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 700, color: 'var(--text-main)', borderTop: '1px solid var(--border-color)', paddingTop: '8px', marginTop: '6px' }}>
                  <span>Total Due</span>
                  <span>${finalTotal}</span>
                </div>
              </div>

              {/* Promo Code Input */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                <input
                  type="text"
                  className="input-minimal"
                  placeholder="Promo code (try EARLY2026)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="btn-secondary"
                  style={{ whiteSpace: 'nowrap' }}
                >
                  Apply
                </button>
              </div>

              {/* Payment Method Selector */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                  Payment Method
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    style={{
                      border: paymentMethod === 'card' ? '1px solid var(--text-main)' : '1px solid var(--border-color)',
                      background: paymentMethod === 'card' ? 'var(--bg-subtle)' : 'var(--bg-surface-elevated)',
                      padding: '10px',
                      borderRadius: '8px',
                      color: 'var(--text-main)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    💳 Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    style={{
                      border: paymentMethod === 'paypal' ? '1px solid var(--text-main)' : '1px solid var(--border-color)',
                      background: paymentMethod === 'paypal' ? 'var(--bg-subtle)' : 'var(--bg-surface-elevated)',
                      padding: '10px',
                      borderRadius: '8px',
                      color: 'var(--text-main)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    🅿️ PayPal
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank')}
                    style={{
                      border: paymentMethod === 'bank' ? '1px solid var(--text-main)' : '1px solid var(--border-color)',
                      background: paymentMethod === 'bank' ? 'var(--bg-subtle)' : 'var(--bg-surface-elevated)',
                      padding: '10px',
                      borderRadius: '8px',
                      color: 'var(--text-main)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    🏛️ Transfer
                  </button>
                </div>
              </div>

              {/* Credit Card Inputs */}
              {paymentMethod === 'card' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Card Number</label>
                    <input
                      type="text"
                      className="input-minimal"
                      placeholder="4242 4242 4242 4242"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Expiry (MM/YY)</label>
                      <input
                        type="text"
                        className="input-minimal"
                        placeholder="12/28"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>CVC / CVV</label>
                      <input
                        type="password"
                        maxLength="4"
                        className="input-minimal"
                        placeholder="884"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Cardholder Name</label>
                    <input
                      type="text"
                      className="input-minimal"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'paypal' && (
                <div style={{ background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px', textAlign: 'center', marginBottom: '20px', fontSize: '12px', color: 'var(--text-muted)' }}>
                  You will complete simulated authorization with PayPal sandbox.
                </div>
              )}

              {paymentMethod === 'bank' && (
                <div style={{ background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px', textAlign: 'center', marginBottom: '20px', fontSize: '12px', color: 'var(--text-muted)' }}>
                  Instant simulated ACH / SEPA direct transfer rail.
                </div>
              )}

              {/* Security Badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '20px', justifyContent: 'center' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <span>256-Bit SSL Encrypted & Verified Mock Payment Gateway</span>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-secondary"
                  style={{ flex: 1 }}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={handleProcessPayment}
                  disabled={isProcessing}
                  className="btn-primary"
                  style={{ flex: 2, padding: '10px' }}
                >
                  {isProcessing ? 'Processing Transaction...' : `Pay $${finalTotal} & Confirm`}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: CONFIRMATION & REMINDER SUMMARY */}
          {step === 3 && confirmedBooking && (
            <div style={{ textAlign: 'center', padding: '12px 0' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                color: '#22c55e'
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              </div>

              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-main)', marginBottom: '6px' }}>
                Booking & Payment Complete!
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                Confirmation has been logged and sent to <strong>{confirmedBooking.userEmail}</strong>
              </p>

              {/* Booking Voucher Receipt Box */}
              <div style={{
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-color)',
                borderRadius: '10px',
                padding: '16px',
                textAlign: 'left',
                marginBottom: '20px',
                fontSize: '12px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-dim)' }}>Booking Ref</span>
                  <strong style={{ color: 'var(--text-main)', fontFamily: 'monospace' }}>{confirmedBooking.bookingRef}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-dim)' }}>Event</span>
                  <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{confirmedBooking.eventTitle}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-dim)' }}>Pass Tier & Qty</span>
                  <span style={{ color: 'var(--text-main)' }}>{confirmedBooking.tierName} (x{confirmedBooking.quantity})</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-dim)' }}>Total Amount</span>
                  <strong style={{ color: 'var(--text-main)' }}>${confirmedBooking.totalAmount}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px' }}>
                  <span style={{ color: 'var(--text-dim)' }}>Reminders</span>
                  <span style={{ color: '#22c55e', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }}></span>
                    Active (24h before)
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewPass(confirmedBooking);
                  }}
                  className="btn-primary"
                  style={{ width: '100%', padding: '11px' }}
                >
                  🎟️ View E-Ticket Pass & QR Code
                </button>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={handleDownloadCalendar}
                    className="btn-secondary"
                    style={{ flex: 1, padding: '9px' }}
                  >
                    📅 Add to Calendar (.ICS)
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-secondary"
                    style={{ flex: 1, padding: '9px' }}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
