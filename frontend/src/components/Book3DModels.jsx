import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Eye, CalendarCheck, BookOpen } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

/**
 * Complete 3D Book Page Turning Catalogue (CSS 3D perspective + preserve-3d + rotateY(-180deg) page flips)
 * Displays all 32 JSD Decoration Models with their exact uploaded photos and prices,
 * with 3D hardcover depth, page-edge thickness, touch swipe support, and mobile responsiveness.
 */
export function Book3DModels({ models, onInspect, onEnquire }) {
  // currentPage = number of flipped leaves (0 = Cover + Model 1; 1..models.length = flipped)
  const [currentPage, setCurrentPage] = useState(0);
  const touchStartX = useRef(null);

  const totalPages = models.length;
  const activeModel = models[Math.min(currentPage, totalPages - 1)] || models[0];
  const prevModel = currentPage > 0 ? models[currentPage - 1] : null;

  const flipNext = () => {
    setCurrentPage((p) => Math.min(p + 1, totalPages - 1));
  };

  const flipPrev = () => {
    setCurrentPage((p) => Math.max(p - 1, 0));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) flipNext();
    else if (diff < -45) flipPrev();
    touchStartX.current = null;
  };

  return (
    <div style={{ display: 'grid', gap: '1.15rem' }}>
      {/* Book Top Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.75rem 1rem',
          borderRadius: '14px',
          background: 'var(--bg-ivory)',
          border: '1px solid var(--border-gold)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <BookOpen size={18} color="#B08D57" />
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            3D Wedding Stage Album — Page {currentPage + 1} of {totalPages}
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
          <select
            aria-label="Jump to JSD Model page"
            value={currentPage}
            onChange={(e) => setCurrentPage(Number(e.target.value))}
            style={{
              padding: '0.4rem 0.65rem',
              borderRadius: '999px',
              border: '1px solid var(--border-sand)',
              background: 'var(--bg-card)',
              fontSize: '0.82rem'
            }}
          >
            {models.map((m, idx) => (
              <option key={m.id} value={idx}>
                Page {idx + 1}: {m.modelNo} ({m.priceLabel})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={flipPrev}
            disabled={currentPage === 0}
            className="btn-outline-gold btn-sm"
            style={{ opacity: currentPage === 0 ? 0.45 : 1 }}
          >
            <ChevronLeft size={15} />
            Prev Page
          </button>
          <button
            type="button"
            onClick={flipNext}
            disabled={currentPage >= totalPages - 1}
            className="btn-gold btn-sm"
            style={{ opacity: currentPage >= totalPages - 1 ? 0.45 : 1 }}
          >
            Next Page
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* 3D Perspective Book Stage */}
      <div
        className="book3d-stage"
        tabIndex={0}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') flipNext();
          else if (e.key === 'ArrowLeft') flipPrev();
        }}
      >
        <div className="book3d-spread">
          {/* Left Page (Cover on Page 0, or Previous Model) */}
          <div
            className="book3d-left-page"
            onClick={currentPage > 0 ? flipPrev : undefined}
            title={currentPage > 0 ? 'Click to turn back' : undefined}
            style={{ cursor: currentPage > 0 ? 'pointer' : 'default' }}
          >
            {currentPage === 0 ? (
              <div className="book3d-cover-inner">
                <BrandLogo variant="wedding" size={76} />
                <div className="font-display" style={{ fontSize: '1.55rem', fontWeight: 700, textAlign: 'center', marginTop: '0.85rem' }}>
                  JAYAVEL WEDDING DECORATORS
                </div>
                <p className="font-editorial" style={{ fontSize: '1.15rem', fontStyle: 'italic', color: 'var(--accent-gold-dark)', textAlign: 'center' }}>
                  “We Decorate Your Dreams”
                </p>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textAlign: 'center', maxWidth: 260 }}>
                  Flip through all {totalPages} stage decoration models with exact pricing. Click{' '}
                  <strong>Next Page</strong> or tap the right page to turn.
                </div>
              </div>
            ) : (
              prevModel && (
                <div className="book3d-page-content">
                  <div className="book3d-img-wrap">
                    <img src={prevModel.image} alt={prevModel.modelNo} />
                  </div>
                  <div className="book3d-meta">
                    <span className="book3d-badge">{prevModel.modelNo}</span>
                    <span className="font-display" style={{ fontWeight: 700, color: 'var(--accent-gold-dark)', fontSize: '1.15rem' }}>
                      {prevModel.priceLabel}
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1.05rem', margin: '0.25rem 0' }}>{prevModel.title}</h4>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>{prevModel.notes}</p>
                </div>
              )
            )}
          </div>

          {/* Center Book Spine Shadow */}
          <div className="book3d-spine" aria-hidden="true" />

          {/* Right Page Stack with Real 3D rotateY(-180deg) Flipping Leaves */}
          <div className="book3d-right-stack">
            {models.map((m, idx) => {
              const isFlipped = idx < currentPage;
              // Render nearby pages in 3D stack for crisp performance across all 32 models
              if (Math.abs(idx - currentPage) > 3) return null;

              const zIndex = isFlipped ? idx + 1 : totalPages - idx + 10;

              return (
                <div
                  key={m.id}
                  className={`book3d-leaf ${isFlipped ? 'flipped' : ''}`}
                  style={{ zIndex }}
                >
                  {/* Front of Leaf */}
                  <div className="book3d-face book3d-front">
                    <div className="book3d-page-content">
                      <div
                        className="book3d-img-wrap"
                        onClick={() => onInspect(idx)}
                        style={{ cursor: 'pointer' }}
                        title="Click to zoom full-screen"
                      >
                        <img src={m.image} alt={`${m.modelNo} - ${m.title}`} />
                      </div>
                      <div className="book3d-meta">
                        <span className="book3d-badge">{m.modelNo}</span>
                        <span className="font-display" style={{ fontWeight: 700, color: 'var(--accent-gold-dark)', fontSize: '1.22rem' }}>
                          {m.priceLabel}
                        </span>
                      </div>
                      <h4 style={{ fontSize: '1.08rem', margin: '0.25rem 0' }}>{m.title}</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', flex: 1 }}>
                        {m.notes}
                      </p>
                      <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.6rem' }}>
                        <button
                          type="button"
                          onClick={() => onInspect(idx)}
                          className="btn-outline-gold btn-sm"
                          style={{ flex: 1 }}
                        >
                          <Eye size={14} />
                          Zoom
                        </button>
                        <button
                          type="button"
                          onClick={() => onEnquire(m)}
                          className="btn-gold btn-sm"
                          style={{ flex: 1 }}
                        >
                          <CalendarCheck size={14} />
                          Enquire
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Back of Leaf */}
                  <div className="book3d-face book3d-back" onClick={flipPrev} style={{ cursor: 'pointer' }}>
                    <div className="book3d-back-inner">
                      <BrandLogo variant="wedding" size={52} />
                      <span className="font-editorial" style={{ fontStyle: 'italic', color: 'var(--accent-gold-dark)', marginTop: '0.5rem' }}>
                        {m.modelNo} · {m.priceLabel}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .book3d-stage {
          perspective: 2200px;
          display: flex;
          justify-content: center;
          padding: 1rem 0 1.5rem;
          outline: none;
        }
        .book3d-spread {
          position: relative;
          width: 100%;
          max-width: 960px;
          height: 460px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-radius: 16px;
          box-shadow:
            0 28px 60px rgba(41, 35, 31, 0.28),
            -6px 8px 0 -2px rgba(176, 141, 87, 0.35),
            6px 8px 0 -2px rgba(176, 141, 87, 0.35),
            0 12px 0 -3px rgba(41, 35, 31, 0.16);
          background: var(--bg-card);
          border: 2px solid var(--border-gold);
          transform-style: preserve-3d;
          transform: rotateX(4deg);
          transition: transform 0.35s ease;
        }
        .book3d-stage:hover .book3d-spread {
          transform: rotateX(1.5deg);
        }
        .book3d-left-page {
          padding: 1.25rem;
          border-right: 1px solid var(--border-sand);
          background: var(--bg-ivory);
          border-radius: 14px 0 0 14px;
          overflow: hidden;
        }
        .book3d-cover-inner {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 1rem;
          border: 1px dashed var(--border-gold);
          border-radius: 12px;
          background: var(--bg-card);
        }
        .book3d-spine {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 18px;
          transform: translateX(-50%);
          background: linear-gradient(90deg, rgba(41,35,31,0.08), rgba(41,35,31,0.22), rgba(41,35,31,0.06));
          pointer-events: none;
          z-index: 40;
        }
        .book3d-right-stack {
          position: relative;
          transform-style: preserve-3d;
          border-radius: 0 14px 14px 0;
        }
        .book3d-leaf {
          position: absolute;
          inset: 0;
          transform-origin: left center;
          transform-style: preserve-3d;
          transition: transform 0.85s cubic-bezier(0.645, 0.045, 0.355, 1);
        }
        .book3d-leaf.flipped {
          transform: rotateY(-180deg);
        }
        .book3d-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          padding: 1.25rem;
          background: var(--bg-card);
          border-radius: 0 14px 14px 0;
        }
        .book3d-back {
          transform: rotateY(180deg);
          background: var(--bg-ivory);
          border-radius: 14px 0 0 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .book3d-back-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .book3d-page-content {
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .book3d-img-wrap {
          width: 100%;
          height: 225px;
          border-radius: 10px;
          overflow: hidden;
          background: var(--bg-frame);
          border: 1px solid var(--border-sand);
          margin-bottom: 0.65rem;
        }
        .book3d-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }
        .book3d-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.5rem;
        }
        .book3d-badge {
          font-size: 0.74rem;
          font-weight: 700;
          color: var(--accent-gold-dark);
          background: rgba(176,141,87,0.14);
          padding: 0.2rem 0.6rem;
          border-radius: 999px;
        }
        @media (max-width: 768px) {
          .book3d-stage {
            perspective: 1500px;
            padding: 0.5rem 0 1rem;
          }
          .book3d-spread {
            grid-template-columns: 1fr;
            height: 420px;
            transform: rotateX(2deg);
            box-shadow:
              0 18px 40px rgba(41, 35, 31, 0.24),
              4px 6px 0 -2px rgba(176, 141, 87, 0.35),
              0 8px 0 -3px rgba(41, 35, 31, 0.14);
          }
          .book3d-left-page,
          .book3d-spine {
            display: none;
          }
          .book3d-right-stack,
          .book3d-face {
            border-radius: 14px;
            padding: 1rem;
          }
          .book3d-img-wrap {
            height: 205px;
          }
        }
        @media (max-width: 480px) {
          .book3d-spread {
            height: 390px;
          }
          .book3d-img-wrap {
            height: 180px;
          }
        }
      `}</style>
    </div>
  );
}
