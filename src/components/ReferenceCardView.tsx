import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, ZoomIn, ZoomOut } from 'lucide-react';
import type { UnitName } from '../types/befa';
import { SubjectDiagramSvg } from './SubjectDiagramSvg';

export interface ReferenceCardPayload {
  id: string;
  category: 'Keywords' | 'Key Notes' | 'Formulas' | 'Diagrams';
  unit: UnitName;
  title: string;
  subtitle: string;
  formulaSrc?: string;
  diagramId?: string;
  keywords?: string[];
  notes?: string[];
}

interface Props {
  cards: ReferenceCardPayload[];
  initialIndex: number;
  onBack: () => void;
}

export const ReferenceCardView: React.FC<Props> = ({
  cards,
  initialIndex,
  onBack,
}) => {
  const [index, setIndex] = useState(
    Math.min(Math.max(0, initialIndex), Math.max(0, cards.length - 1))
  );
  const [zoomPct, setZoomPct] = useState(100);
  const [starredIds, setStarredIds] = useState<Set<string>>(new Set());

  const card = cards[index];
  if (!card) return null;

  const isStarred = starredIds.has(card.id);
  const toggleStar = () => {
    setStarredIds((prev) => {
      const next = new Set(prev);
      if (next.has(card.id)) next.delete(card.id);
      else next.add(card.id);
      return next;
    });
  };

  return (
    <section aria-labelledby="ref-card-heading">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <button type="button" className="folio-btn-secondary" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Revision notes</span>
        </button>

        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--app-ink-secondary)' }}>
          Card {index + 1} of {cards.length}
        </span>
      </div>

      <div className="exam-answer-sheet" style={{ maxWidth: 820, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#1b4a33',
              textTransform: 'uppercase',
            }}
          >
            REFERENCE · {card.category} · {card.unit}
          </span>

          <button
            type="button"
            onClick={toggleStar}
            aria-label="Star reference card"
            style={{
              border: '1px solid rgba(26,30,27,0.18)',
              background: isStarred ? '#1e4b35' : 'transparent',
              color: isStarred ? '#f7f4ec' : '#1c201d',
              borderRadius: 8,
              padding: '5px 9px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: '0.78rem',
              fontWeight: 600,
            }}
          >
            <Bookmark size={14} />
            {isStarred ? 'Starred' : 'Save'}
          </button>
        </div>

        <h1
          id="ref-card-heading"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.5rem, 3vw, 2.15rem)',
            fontWeight: 500,
            color: '#151815',
            margin: '0 0 8px',
          }}
        >
          {card.title}
        </h1>
        <p style={{ margin: '0 0 18px', color: '#444e46', fontSize: '0.94rem' }}>{card.subtitle}</p>

        {/* Zoomable Visual Canvas */}
        <div
          style={{
            overflow: 'auto',
            borderRadius: 12,
            border: '1px solid rgba(26, 30, 27, 0.16)',
            padding: 12,
            background: card.formulaSrc || card.diagramId ? '#f9f5eb' : '#ffffff',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              transform: `scale(${zoomPct / 100})`,
              transformOrigin: 'top left',
              width: `${100 / (zoomPct / 100)}%`,
            }}
          >
            {card.formulaSrc && (
              <img
                src={card.formulaSrc}
                alt={card.title}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            )}
            {card.diagramId && <SubjectDiagramSvg diagramId={card.diagramId} />}
            {card.keywords && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, padding: 8 }}>
                {card.keywords.map((kw) => (
                  <span
                    key={kw}
                    style={{
                      padding: '8px 13px',
                      borderRadius: 999,
                      background: 'rgba(30, 75, 53, 0.11)',
                      color: '#153a28',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                    }}
                  >
                    {kw}
                  </span>
                ))}
              </div>
            )}
            {card.notes && (
              <ul style={{ margin: 0, padding: '8px 10px 8px 26px', display: 'flex', flexDirection: 'column', gap: 10, color: '#1b201c', fontSize: '0.95rem', lineHeight: 1.55 }}>
                {card.notes.map((n, idx) => (
                  <li key={idx}>{n}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom Prev / Zoom / Next Controls (matches PDF p11) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            style={{
              padding: '9px 14px',
              borderRadius: 10,
              border: '1px solid rgba(26,30,27,0.2)',
              background: '#fff',
              color: '#1b201c',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              opacity: index === 0 ? 0.45 : 1,
            }}
          >
            <ArrowLeft size={15} />
            <span>Previous</span>
          </button>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 12px',
              borderRadius: 10,
              border: '1px solid rgba(26,30,27,0.18)',
              background: '#fff',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
            }}
          >
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoomPct((z) => Math.max(75, z - 25))}
              style={{ border: 'none', background: 'transparent', display: 'inline-flex', color: '#1b201c' }}
            >
              <ZoomOut size={16} />
            </button>
            <span>{zoomPct}%</span>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoomPct((z) => Math.min(200, z + 25))}
              style={{ border: 'none', background: 'transparent', display: 'inline-flex', color: '#1b201c' }}
            >
              <ZoomIn size={16} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(cards.length - 1, i + 1))}
            disabled={index === cards.length - 1}
            style={{
              padding: '9px 16px',
              borderRadius: 10,
              border: 'none',
              background: '#1e4b35',
              color: '#f7f4ec',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              opacity: index === cards.length - 1 ? 0.45 : 1,
            }}
          >
            <span>Next</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
};
