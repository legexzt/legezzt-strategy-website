import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, FileText, GitBranch, Sigma } from 'lucide-react';
import { buildRevisionCards, type RevisionTab } from '../data/revisionDeckBuilder';
import { getDiagramsForSubject, getFormulasForSubject } from '../data/subjectFormulas';
import { getUnitStudyStripForSubject } from '../data/subjectKeywordsAndTricks';
import type { SubjectCode } from '../types/app';
import type { ReferenceCardPayload } from './ReferenceCardView';
import { SubjectDiagramSvg } from './SubjectDiagramSvg';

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

  const cards = useMemo(
    () => buildRevisionCards(subjectCode, activeTab),
    [subjectCode, activeTab]
  );

  const safeIdx = Math.min(carouselIdx, Math.max(0, cards.length - 1));
  const currentCard = cards[safeIdx];

  const handleTabChange = (tab: RevisionTab) => {
    setActiveTab(tab);
    setCarouselIdx(0);
  };

  return (
    <section aria-labelledby="revision-notes-heading">
      <div style={{ marginBottom: 18 }}>
        <h1
          id="revision-notes-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', margin: 0 }}
        >
          Revision notes
        </h1>
        <p style={{ margin: '6px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.94rem', maxWidth: '68ch' }}>
          {subjectCode} unit keywords, summary key notes, {subjectFormulas.length} handwritten formulas, and {subjectDiagrams.length} diagrams.
        </p>
      </div>

      {/* 4 Category Selector Cards */}
      <div
        role="group"
        aria-label="Revision note categories"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 10,
          marginBottom: 22,
        }}
      >
        {[
          { id: 'keywords' as RevisionTab, label: 'Keywords', sub: `${unitStrip.length} unit decks`, icon: <BookOpen size={17} /> },
          { id: 'keynotes' as RevisionTab, label: 'Key notes', sub: `${unitStrip.length} unit briefs`, icon: <FileText size={17} /> },
          { id: 'formulas' as RevisionTab, label: 'Formulas', sub: `${subjectFormulas.length} handwritten notes`, icon: <Sigma size={17} /> },
          { id: 'diagrams' as RevisionTab, label: 'Diagrams', sub: `${subjectDiagrams.length} sketch cards`, icon: <GitBranch size={17} /> },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleTabChange(tab.id)}
              className="folio-card"
              style={{
                padding: '14px 16px',
                textAlign: 'left',
                cursor: 'pointer',
                background: active ? 'var(--action-primary)' : 'var(--app-surface)',
                color: active ? 'var(--action-primary-ink)' : 'var(--app-ink)',
                borderColor: active ? 'transparent' : 'var(--app-border-strong)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.94rem' }}>
                {tab.icon}
                <span>{tab.label}</span>
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.84, marginTop: 4 }}>{tab.sub}</div>
            </button>
          );
        })}
      </div>

      {/* Featured Card Stage */}
      {currentCard && (
        <article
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
              style={{ padding: 10, minHeight: 42 }}
            >
              <ChevronLeft size={18} />
            </button>

            <div style={{ textAlign: 'center', flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--app-ink-muted)', fontVariantNumeric: 'tabular-nums' }}>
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
              style={{ padding: 10, minHeight: 42 }}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div
            style={{
              borderRadius: 14,
              padding: 18,
              background: 'var(--folio-paper)',
              color: 'var(--folio-ink)',
              border: '1px solid var(--folio-paper-edge)',
            }}
          >
            <p style={{ margin: '0 0 12px', fontSize: '0.94rem', color: '#38413a', lineHeight: 1.5 }}>{currentCard.subtitle}</p>

            {currentCard.formulaSrc && (
              <img
                src={currentCard.formulaSrc}
                alt={currentCard.title}
                style={{
                  width: '100%',
                  maxHeight: 340,
                  objectFit: 'contain',
                  display: 'block',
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
                      fontSize: '0.86rem',
                      fontWeight: 600,
                    }}
                  >
                    {kw}
                  </span>
                ))}
              </div>
            )}

            {currentCard.notes && (
              <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.95rem', lineHeight: 1.55 }}>
                {currentCard.notes.map((n, idx) => (
                  <li key={idx}>{n}</li>
                ))}
              </ul>
            )}

            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="folio-btn-primary"
                onClick={() => onOpenCard(cards, safeIdx)}
              >
                <span>Open reference card</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </article>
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
            className="folio-card folio-card-interactive"
            onClick={() => onOpenCard(cards, idx)}
            style={{
              padding: 15,
              textAlign: 'left',
              borderColor: idx === safeIdx ? 'var(--app-border-strong)' : 'var(--app-border)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--app-ink-muted)', marginBottom: 4 }}>
              {card.unit} · #{idx + 1}
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: 4 }}>{card.title}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--app-ink-secondary)', lineHeight: 1.45 }}>
              {card.subtitle}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
