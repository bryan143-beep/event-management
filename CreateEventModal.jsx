import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';

const PRESET_BANNERS = [
  { label: 'Technology / AI', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80' },
  { label: 'Design / Creative', url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80' },
  { label: 'Finance / Corporate', url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=80' },
  { label: 'Startups / Pitch', url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&auto=format&fit=crop&q=80' },
  { label: 'Workshops / Code', url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80' }
];

export const CreateEventModal = ({ isOpen, onClose, onCreated }) => {
  const { createEvent, currentUser } = useEvents();

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('Technology');
  const [date, setDate] = useState('2026-12-15');
  const [time, setTime] = useState('10:00 AM - 04:00 PM EST');
  const [location, setLocation] = useState('Metropolitan Hall, San Francisco & Online');
  const [isVirtual, setIsVirtual] = useState(false);
  const [banner, setBanner] = useState(PRESET_BANNERS[0].url);
  const [description, setDescription] = useState('');

  // Tiers
  const [tiers, setTiers] = useState([
    { id: 'tier-1', name: 'General Admission', price: 95, total: 200, available: 200, description: 'Standard full event access & materials.' },
    { id: 'tier-2', name: 'VIP Priority', price: 245, total: 50, available: 50, description: 'VIP reserved seating, networking lounge & lunch.' }
  ]);

  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleAddTier = () => {
    const newTier = {
      id: `tier-${Date.now()}`,
      name: 'Special Pass',
      price: 50,
      total: 100,
      available: 100,
      description: 'Access pass.'
    };
    setTiers([...tiers, newTier]);
  };

  const handleUpdateTier = (index, field, value) => {
    const updated = [...tiers];
    updated[index][field] = value;
    if (field === 'total') {
      updated[index]['available'] = Number(value);
    }
    setTiers(updated);
  };

  const handleRemoveTier = (index) => {
    if (tiers.length <= 1) return;
    setTiers(tiers.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError('Event title and description are required.');
      return;
    }

    const newEvent = createEvent({
      title,
      subtitle: subtitle || description.slice(0, 100) + '...',
      category,
      date,
      time,
      location,
      isVirtual,
      banner,
      description,
      tiers,
      tags: [category, 'Conference', '2026'],
      agenda: [
        { time: time.split(' - ')[0] || '10:00 AM', title: 'Welcome & Opening Remarks', speaker: currentUser?.name || 'Lead Host' },
        { time: '01:00 PM', title: 'Keynote Session & Panel Discussion', speaker: 'Featured Guest' }
      ]
    });

    onCreated?.(newEvent);
    onClose();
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
      zIndex: 100,
      padding: '16px'
    }}>
      <div className="animate-fade-in" style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-color)',
        borderRadius: '14px',
        width: '100%',
        maxWidth: '680px',
        maxHeight: '90vh',
        overflowY: 'auto',
        position: 'relative',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)'
      }}>
        {/* Header */}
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
              Event Creator Studio
            </span>
            <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-main)' }}>
              Create New Event
            </h2>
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.25)',
              color: '#f87171',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '12px'
            }}>
              {error}
            </div>
          )}

          {/* Event Title */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
              Event Title *
            </label>
            <input
              type="text"
              required
              className="input-minimal"
              placeholder="e.g. Modern Web Architecture Summit 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Subtitle */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
              Brief Subtitle / Hook
            </label>
            <input
              type="text"
              className="input-minimal"
              placeholder="e.g. A focused single-day symposium on distributed web performance."
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
            />
          </div>

          {/* Category, Date, Time Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Category</label>
              <select
                className="input-minimal"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Technology">Technology</option>
                <option value="Design">Design</option>
                <option value="Finance">Finance</option>
                <option value="Startups">Startups</option>
                <option value="Workshops">Workshops</option>
                <option value="Music & Arts">Music & Arts</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Date</label>
              <input
                type="date"
                required
                className="input-minimal"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Time Schedule</label>
              <input
                type="text"
                required
                className="input-minimal"
                placeholder="10:00 AM - 04:00 PM"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          {/* Location & Virtual Toggle */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px', alignItems: 'flex-end' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Physical Venue or Streaming Link</label>
              <input
                type="text"
                required
                className="input-minimal"
                placeholder="e.g. Center 42, 500 Howard St, San Francisco"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', height: '40px', gap: '8px' }}>
              <input
                type="checkbox"
                id="isVirtualCheck"
                checked={isVirtual}
                onChange={(e) => setIsVirtual(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              <label htmlFor="isVirtualCheck" style={{ fontSize: '12px', color: 'var(--text-main)', cursor: 'pointer' }}>
                Virtual / Live stream
              </label>
            </div>
          </div>

          {/* Banner Selector */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
              Event Cover Banner
            </label>
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px' }}>
              {PRESET_BANNERS.map((preset, idx) => (
                <div
                  key={idx}
                  onClick={() => setBanner(preset.url)}
                  style={{
                    cursor: 'pointer',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: banner === preset.url ? '2px solid var(--text-main)' : '1px solid var(--border-color)',
                    width: '120px',
                    flexShrink: 0
                  }}
                >
                  <img src={preset.url} alt={preset.label} style={{ width: '100%', height: '60px', objectFit: 'cover' }} />
                  <div style={{ fontSize: '10px', padding: '4px', textAlign: 'center', background: 'var(--bg-surface-elevated)', color: 'var(--text-muted)' }}>
                    {preset.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
              Event Description & Agenda *
            </label>
            <textarea
              required
              rows="3"
              className="input-minimal"
              placeholder="Describe what attendees will learn, featured speakers, and key takeaways..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Ticket Tiers Section */}
          <div style={{
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-color)',
            borderRadius: '10px',
            padding: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>Ticket Tiers & Pricing</h4>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Set price points and capacity limits</div>
              </div>
              <button
                type="button"
                onClick={handleAddTier}
                className="btn-secondary"
                style={{ fontSize: '11px', padding: '4px 10px' }}
              >
                + Add Tier
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {tiers.map((t, idx) => (
                <div
                  key={t.id || idx}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1fr auto',
                    gap: '8px',
                    alignItems: 'center',
                    background: 'var(--bg-subtle)',
                    padding: '8px 10px',
                    borderRadius: '6px'
                  }}
                >
                  <input
                    type="text"
                    className="input-minimal"
                    placeholder="Tier Name (e.g. VIP)"
                    value={t.name}
                    onChange={(e) => handleUpdateTier(idx, 'name', e.target.value)}
                  />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>$</span>
                    <input
                      type="number"
                      min="0"
                      className="input-minimal"
                      placeholder="Price"
                      value={t.price}
                      onChange={(e) => handleUpdateTier(idx, 'price', Number(e.target.value))}
                    />
                  </div>
                  <input
                    type="number"
                    min="1"
                    className="input-minimal"
                    placeholder="Total Seats"
                    value={t.total}
                    onChange={(e) => handleUpdateTier(idx, 'total', Number(e.target.value))}
                  />
                  {tiers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveTier(idx)}
                      style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Footer Submit */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              style={{ padding: '9px 20px' }}
            >
              Publish Event & Open Bookings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
