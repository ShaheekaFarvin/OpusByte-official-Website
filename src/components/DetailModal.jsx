import React, { useEffect } from 'react';
import { X, ArrowUpRight, Sparkles, Calendar, Clock, Star } from 'lucide-react';

export default function DetailModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const Icon = item.icon;

  return (
    <div className="detail-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="detail-modal-card card-3d" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="detail-modal-close"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>

        {item.image && (
          <div className="detail-modal-media">
            <img src={item.image} alt={item.title} />
          </div>
        )}

        <div className="detail-modal-body">
          <div className="detail-modal-meta">
            {Icon && (
              <span className="detail-modal-icon-chip">
                <Icon size={18} />
              </span>
            )}
            {item.badge && (
              <span className="detail-modal-badge">
                <Sparkles size={12} />
                {item.badge}
              </span>
            )}
            {item.date && (
              <span className="detail-meta-text">
                <Calendar size={13} /> {item.date}
              </span>
            )}
            {item.readTime && (
              <span className="detail-meta-text">
                <Clock size={13} /> {item.readTime}
              </span>
            )}
          </div>

          {item.rating && (
            <div className="detail-modal-stars">
              {[...Array(item.rating)].map((_, i) => (
                <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>
          )}

          <h3>{item.title}</h3>
          {item.subtitle && <p className="detail-modal-subtitle">{item.subtitle}</p>}

          <p className="detail-modal-desc">{item.description}</p>

          {item.highlights && item.highlights.length > 0 && (
            <div className="detail-modal-tags">
              {item.highlights.map((tag) => (
                <span key={tag} className="detail-tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="detail-modal-actions">
            <a href="#footer" className="thm-btn" onClick={onClose}>
              Discuss With OpusByte <ArrowUpRight size={16} />
            </a>
            <button type="button" className="detail-close-text-btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
