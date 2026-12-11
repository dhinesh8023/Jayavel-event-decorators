import { useState, useEffect } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { MessageSquareQuote, Star, PlusCircle, X, Clock, Send, Calendar } from 'lucide-react';
import { fetchReviews, submitReview } from '../services/api';

const EVENT_TYPES = [
  'Wedding Stage & Reception',
  'Wedding Catering & Virundhu',
  'Reception Decoration',
  'Engagement Ceremony',
  'Entrance Decoration',
  'Birthday / Baby Shower',
  'Haldi / Mehendi'
];

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return iso;
  }
}

function getDaysRemaining(expiresAt) {
  const diff = new Date(expiresAt).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function ReviewsSection() {
  const { language = 'en' } = usePlatform();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [reviewerName, setReviewerName] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [retentionDays, setRetentionDays] = useState(30);

  const loadReviews = async () => {
    setLoading(true);
    try {
      const res = await fetchReviews();
      setReviews(Array.isArray(res.reviews) ? res.reviews : []);
    } catch {
      // Keep quiet if backend offline; user sees helpful note on submit
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await submitReview({
        reviewerName,
        eventType,
        rating,
        message,
        retentionDays
      });
      setReviews((prev) => [res.review, ...prev]);
      setReviewerName('');
      setMessage('');
      setRating(5);
      setFormOpen(false);
    } catch (err) {
      setError(err.message || 'Could not submit feedback. Ensure the backend server is running.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="section-shell">
      <div className="section-container">
        <div className="glass-panel" style={{ padding: 'clamp(1.25rem, 4vw, 3rem)' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
              marginBottom: '1.75rem'
            }}
          >
            <div>
              <span className="section-eyebrow">
                {language === 'ta' ? 'வாடிக்கையாளர் கருத்துகள்' : 'Customer Stories · Auto-Managed Retention'}
              </span>
              <h2 className="section-title">
                {language === 'ta' ? 'வாடிக்கையாளர் பாராட்டுகள் & கருத்துகள்' : 'Client Reviews & Family Appreciation'}
              </h2>
              <p className="section-subtitle">
                Real client feedback shared by Dharmapuri families. Reviews include their posted
                date and automatically delete after 30 or 45 days.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setError('');
                setFormOpen(true);
              }}
              className="btn-gold"
            >
              <PlusCircle size={18} />
              Give Your Feedback
            </button>
          </div>

          {/* Feedback Form Modal / Inline Panel */}
          {formOpen && (
            <div
              className="ivory-card"
              style={{
                padding: 'clamp(1.1rem, 3vw, 1.6rem)',
                marginBottom: '1.75rem',
                background: 'var(--bg-card)',
                border: '2px solid var(--accent-gold)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className="font-display" style={{ fontSize: '1.35rem' }}>
                  Share Your Celebration Experience
                </h3>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  aria-label="Close feedback form"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '999px',
                    border: '1px solid var(--border-sand)',
                    background: 'var(--bg-ivory)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  style={{
                    padding: '0.65rem 0.9rem',
                    borderRadius: '10px',
                    background: 'rgba(167,123,101,0.16)',
                    border: '1px solid var(--accent-rose)',
                    fontSize: '0.85rem',
                    marginBottom: '0.85rem'
                  }}
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.9rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="Enter your name"
                      style={{
                        width: '100%',
                        padding: '0.62rem 0.85rem',
                        borderRadius: '10px',
                        border: '1px solid var(--border-sand)',
                        background: 'var(--bg-ivory)'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                      Event / Service
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.62rem 0.85rem',
                        borderRadius: '10px',
                        border: '1px solid var(--border-sand)',
                        background: 'var(--bg-ivory)'
                      }}
                    >
                      {EVENT_TYPES.map((ev) => (
                        <option key={ev} value={ev}>{ev}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                      Auto-Delete After
                    </label>
                    <select
                      value={retentionDays}
                      onChange={(e) => setRetentionDays(Number(e.target.value))}
                      style={{
                        width: '100%',
                        padding: '0.62rem 0.85rem',
                        borderRadius: '10px',
                        border: '1px solid var(--border-sand)',
                        background: 'var(--bg-ivory)'
                      }}
                    >
                      <option value={30}>30 Days (Automatic Removal)</option>
                      <option value={45}>45 Days (Automatic Removal)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Rating
                  </label>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setRating(starVal)}
                        aria-label={`Rate ${starVal} stars`}
                        style={{
                          background: 'var(--bg-ivory)',
                          border: '1px solid var(--border-sand)',
                          borderRadius: '8px',
                          padding: '0.4rem 0.55rem',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center'
                        }}
                      >
                        <Star
                          size={18}
                          fill={starVal <= rating ? '#B08D57' : 'none'}
                          color={starVal <= rating ? '#B08D57' : '#81766B'}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                    Your Feedback *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share how our decoration or catering team made your celebration memorable..."
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: '10px',
                      border: '1px solid var(--border-sand)',
                      background: 'var(--bg-ivory)',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <button type="submit" disabled={submitting} className="btn-gold btn-sm">
                    <Send size={15} />
                    {submitting ? 'Submitting...' : 'Post Feedback'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="btn-outline-gold btn-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Reviews Display */}
          {loading ? (
            <div className="ivory-card" style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              Loading customer reviews...
            </div>
          ) : reviews.length === 0 ? (
            <div className="ivory-card" style={{ padding: '2rem', textAlign: 'center' }}>
              <MessageSquareQuote size={30} color="#B08D57" style={{ marginBottom: '0.5rem' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.35rem' }}>
                Be the First Family to Share Feedback
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto 1rem' }}>
                We never display fabricated testimonials. Click <strong>Give Your Feedback</strong>{' '}
                above to post your genuine experience—each review displays its posted date and
                automatically deletes after 30 or 45 days.
              </p>
              <button type="button" onClick={() => setFormOpen(true)} className="btn-outline-gold btn-sm">
                <PlusCircle size={15} />
                Write Feedback
              </button>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1.15rem'
              }}
            >
              {reviews.map((rev) => {
                const daysLeft = getDaysRemaining(rev.expiresAt);
                return (
                  <article
                    key={rev.id}
                    className="ivory-card"
                    style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                      <MessageSquareQuote size={20} color="#B08D57" />
                      <div style={{ display: 'flex', gap: '0.18rem' }}>
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={14}
                            fill={s <= rev.rating ? '#B08D57' : 'none'}
                            color={s <= rev.rating ? '#B08D57' : '#D8C9B5'}
                          />
                        ))}
                      </div>
                    </div>

                    <div style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--accent-gold-dark)', marginBottom: '0.25rem' }}>
                      {rev.eventType}
                    </div>
                    <h3 style={{ fontSize: '1.12rem', marginBottom: '0.45rem' }}>{rev.reviewerName}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', flex: 1, marginBottom: '0.9rem' }}>
                      “{rev.message}”
                    </p>

                    <div
                      style={{
                        paddingTop: '0.65rem',
                        borderTop: '1px solid var(--border-sand)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        gap: '0.4rem',
                        fontSize: '0.74rem',
                        color: 'var(--text-warm-grey)'
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Calendar size={13} color="#B08D57" />
                        Posted: {formatDate(rev.createdAt)}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Clock size={13} color="#A77B65" />
                        Auto-deletes in {daysLeft}d ({rev.retentionDays}d rule)
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
