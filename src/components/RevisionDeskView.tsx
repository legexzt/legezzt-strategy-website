import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, FileText, GitBranch, Sigma } from 'lucide-react';
import { getDiagramsForSubject, getFormulasForSubject } from '../data/subjectFormulas';
import { getUnitStudyStripForSubject } from '../data/subjectKeywordsAndTricks';
import type { SubjectCode } from '../types/app';
import type { ReferenceCardPayload } from './ReferenceCardView';
import { SubjectDiagramSvg } from './SubjectDiagramSvg';

export type RevisionTab = 'keywords' | 'keynotes' | 'formulas' | 'diagrams';

interface Props {
  subjectCode: SubjectCode;
  onOpenCard: (cardList: ReferenceCardPayload[], index: number) => void;
}

export const RevisionDeskView: React.FC<Props> = ({ subjectCode, onOpenCard }) => {
  const [activeTab, setActiveTab] = useState<RevisionTab>('keywords');
  const [carouselIdx, setCarouselIdx] = useState(0);

  const unitStrip = useMemo(() => getUnitStudyStripForSubject(subjectCode), [subjectCode]);
  const subjectFormulas = useMemo(() => getFormulasForSubject(subjectCode), [subjectCode]);
  const subjectDiagrams = useMemo(() => getDiagramsForSubject(subjectCode), [subjectCode]);

  const cards = useMemo<ReferenceCardPayload[]>(() => {
    if (activeTab === 'keywords') {
      return unitStrip.map((u) => ({
        id: `kw-${subjectCode}-${u.unit}`,
        category: 'Keywords',
        unit: u.unit,
        title: `${u.unit} — Essential Exam Keywords`,
        subtitle: u.examFocus,
        keywords: u.keywords,
      }));
    }
    if (activeTab === 'keynotes') {
      return unitStrip.map((u) => ({
        id: `kn-${subjectCode}-${u.unit}`,
        category: 'Key Notes',
        unit: u.unit,
        title: `${u.unit} — High-Yield Keynotes`,
        subtitle: u.examFocus,
        notes: u.keynotes,
      }));
    }
    if (activeTab === 'formulas') {
      return subjectFormulas.map((f) => ({
        id: f.id,
        category: 'Formulas',
        unit: f.unit,
        title: f.title,
        subtitle: f.plainNote,
        formulaSrc: f.src,
      }));
    }
    return subjectDiagrams.map((d) => ({
      id: d.id,
      category: 'Diagrams',
      unit: d.unit,
      title: d.title,
      subtitle: d.caption,
      diagramId: d.id,
    }));
  }, [activeTab, subjectCode, unitStrip, subjectFormulas, subjectDiagrams]);

  const safeIdx = Math.min(carouselIdx, Math.max(0, cards.length - 1));
  const currentCard = cards[safeIdx];

  const handleTabChange = (tab: RevisionTab) => {
    setActiveTab(tab);
    setCarouselIdx(0);
  };

  return (
    <section aria-labelledby="revision-desk-heading">
      <div style={{ marginBottom: 18 }}>
        <h1
          id="revision-desk-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.65rem, 3vw, 2.3rem)', margin: 0 }}
        >
          {subjectCode} Revision Desk
        </h1>
        <p style={{ margin: '6px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.92rem' }}>
          Keywords, Key Notes, {subjectFormulas.length} Handwritten Formulas and {subjectDiagrams.length} Exam Diagrams — tap any card to open the full Reference Card viewer.
        </p>
      </div>

      {/* 4 Category Selector Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 10,
          marginBottom: 22,
        }}
      >
        {[
          { id: 'keywords' as RevisionTab, label: 'Keywords', sub: `${unitStrip.length} Unit Decks`, icon: <BookOpen size={17} /> },
          { id: 'keynotes' as RevisionTab, label: 'Key Notes', sub: `${unitStrip.length} Unit Briefs`, icon: <FileText size={17} /> },
          { id: 'formulas' as RevisionTab, label: 'Formulas', sub: `${subjectFormulas.length} Handwritten Notes`, icon: <Sigma size={17} /> },
          { id: 'diagrams' as RevisionTab, label: 'Diagrams', sub: `${subjectDiagrams.length} Sketch Cards`, icon: <GitBranch size={17} /> },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className="folio-card"
              style={{
                padding: '13px 14px',
                textAlign: 'left',
                background: active ? 'var(--action-primary)' : 'var(--app-surface)',
                color: active ? 'var(--action-primary-ink)' : 'var(--app-ink)',
                borderColor: active ? 'transparent' : 'var(--app-border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.92rem' }}>
                {tab.icon}
                <span>{tab.label}</span>
              </div>
              <div style={{ fontSize: '0.76rem', opacity: 0.78, marginTop: 4 }}>{tab.sub}</div>
            </button>
          );
        })}
      </div>

      {/* Featured Carousel Stage (matches PDF p10) */}
      {currentCard && (
        <div
          className="folio-card"
          style={{
            padding: 20,
            marginBottom: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <button
              type="button"
              className="folio-btn-secondary"
              aria-label="Previous card"
              onClick={() => setCarouselIdx((i) => (i - 1 + cards.length) % cards.length)}
              style={{ padding: 8 }}
            >
              <ChevronLeft size={18} />
            </button>

            <div style={{ textAlign: 'center', flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--app-ink-muted)' }}>
                {currentCard.unit} · Card {safeIdx + 1} of {cards.length}
              </div>
              <h2 className="serif-heading" style={{ fontSize: '1.35rem', margin: '4px 0 0' }}>
                {currentCard.title}
              </h2>
            </div>

            <button
              type="button"
              className="folio-btn-secondary"
              aria-label="Next card"
              onClick={() => setCarouselIdx((i) => (i + 1) % cards.length)}
              style={{ padding: 8 }}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Card Content Preview */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => onOpenCard(cards, safeIdx)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenCard(cards, safeIdx);
              }
            }}
            style={{
              borderRadius: 14,
              padding: 16,
              background: 'var(--folio-paper)',
              color: 'var(--folio-ink)',
              border: '1px solid var(--folio-paper-edge)',
              cursor: 'pointer',
            }}
          >
            <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: '#414a43' }}>{currentCard.subtitle}</p>

            {currentCard.formulaSrc && (
              <img
                src={currentCard.formulaSrc}
                alt={currentCard.title}
                style={{
                  width: '100%',
                  maxHeight: 340,
                  objectFit: 'contain',
                  borderRadius: 10,
                  border: '1px solid rgba(26,30,27,0.14)',
                  background: '#f9f5eb',
                }}
              />
            )}

            {currentCard.diagramId && (
              <div style={{ maxWidth: 680, margin: '0 auto' }}>
                <SubjectDiagramSvg diagramId={currentCard.diagramId} />
              </div>
            )}

            {currentCard.keywords && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {currentCard.keywords.map((kw) => (
                  <span
                    key={kw}
                    style={{
                      padding: '6px 11px',
                      borderRadius: 999,
                      background: 'rgba(30, 75, 53, 0.11)',
                      color: '#173e2b',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                    }}
                  >
                    {kw}
                  </span>
                ))}
              </div>
            )}

            {currentCard.notes && (
              <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.9rem' }}>
                {currentCard.notes.map((n, idx) => (
                  <li key={idx}>{n}</li>
                ))}
              </ul>
            )}

            <div style={{ marginTop: 12, textAlign: 'right', fontSize: '0.8rem', fontWeight: 700, color: '#1b4a33' }}>
              Tap to open Reference Card →
            </div>
          </div>
        </div>
      )}

      {/* Full Grid of All Cards in Active Category */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
          gap: 12,
        }}
      >
        {cards.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            className="folio-card"
            onClick={() => onOpenCard(cards, idx)}
            style={{
              padding: 14,
              textAlign: 'left',
              borderColor: idx === safeIdx ? 'var(--app-border-strong)' : 'var(--app-border)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--app-ink-muted)', marginBottom: 4 }}>
              {card.unit} · #{idx + 1}
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 4 }}>{card.title}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--app-ink-secondary)', lineHeight: 1.4 }}>
              {card.subtitle}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
