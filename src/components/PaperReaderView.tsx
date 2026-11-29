import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Smartphone,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { befaPapers, befaRawQuestions } from '../data/befaData';

interface Props {
  paperId: string;
  onBack: () => void;
}

export const PaperReaderView: React.FC<Props> = ({ paperId, onBack }) => {
  const paper = useMemo(
    () => befaPapers.find((p) => p.id === paperId) ?? befaPapers[0],
    [paperId]
  );
  const questions = useMemo(
    () => befaRawQuestions.filter((q) => q.paper === paper.id),
    [paper.id]
  );

  // Split verbatim questions cleanly into Part A (SAQs) and Part B (LAQs) pages
  const pages = useMemo(() => {
    const partA = questions.filter((q) => q.marks === 2);
    const partB = questions.filter((q) => q.marks > 2);
    const midB = Math.ceil(partB.length / 2);
    const list = [
      {
        title: `${paper.id} · Part A — Short Answers (6 × 2 = 12 Marks)`,
        items: partA,
      },
      {
        title: `${paper.id} · Part B — Long Essays (Page 1)`,
        items: partB.slice(0, midB),
      },
    ];
    if (partB.slice(midB).length > 0) {
      list.push({
        title: `${paper.id} · Part B — Long Essays (Page 2)`,
        items: partB.slice(midB),
      });
    }
    return list;
  }, [paper.id, questions]);

  const [viewMode, setViewMode] = useState<'spread' | 'single'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'single' : 'spread'
  );
  const [pageIdx, setPageIdx] = useState(0);
  const [zoomPct, setZoomPct] = useState(100);
  const [turning, setTurning] = useState(false);

  // Pan state when zoomed in
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; sx: number; sy: number; ox: number; oy: number }>({
    active: false,
    sx: 0,
    sy: 0,
    ox: 0,
    oy: 0,
  });
  const swipeStartXRef = useRef<number | null>(null);

  const step = viewMode === 'spread' ? 2 : 1;
  const maxPageIdx = Math.max(0, pages.length - 1);

  const turnTo = (next: number) => {
    const clamped = Math.max(0, Math.min(maxPageIdx, next));
    if (clamped === pageIdx) return;
    setTurning(true);
    window.setTimeout(() => {
      setPageIdx(clamped);
      setTurning(false);
    }, 170);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') turnTo(pageIdx + step);
      if (e.key === 'ArrowLeft') turnTo(pageIdx - step);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const resetZoom = () => {
    setZoomPct(100);
    setPan({ x: 0, y: 0 });
  };

  const renderPageContent = (pageIndex: number) => {
    const pg = pages[pageIndex];
    if (!pg) {
      return (
        <div style={{ padding: 28, opacity: 0.45, fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>
          End of {paper.id} transcript.
        </div>
      );
    }
    return (
      <div style={{ padding: '24px 24px 36px' }}>
        <div style={{ textAlign: 'center', borderBottom: '1px solid rgba(27,30,27,0.2)', paddingBottom: 10, marginBottom: 14 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', fontWeight: 600 }}>
            {paper.exam}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', opacity: 0.72, marginTop: 3 }}>
            {pg.title} · {paper.course_code} · {paper.date}
          </div>
        </div>

        <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 11, fontSize: '0.9rem', lineHeight: 1.5 }}>
          {pg.items.map((q) => (
            <li key={`${q.paper}-${q.qno}`} value={undefined}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                <span>
                  <strong style={{ fontFamily: 'var(--font-mono)', marginRight: 6 }}>{q.qno}.</strong>
                  {q.text}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', flexShrink: 0, opacity: 0.8 }}>
                  [{q.marks}]
                </span>
              </div>
            </li>
          ))}
        </ol>

        <div style={{ position: 'absolute', bottom: 12, left: 24, fontFamily: 'var(--font-mono)', fontSize: '0.72rem', opacity: 0.65 }}>
          Page {pageIndex + 1} of {pages.length}
        </div>
      </div>
    );
  };

  return (
    <section aria-labelledby="paper-reader-heading">
      {/* Header Controls (matches Desktop/Mobile p16) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          flexWrap: 'wrap',
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button type="button" className="folio-btn-secondary" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Proof Library</span>
          </button>
          <h1
            id="paper-reader-heading"
            className="serif-heading"
            style={{ fontSize: '1.35rem', margin: 0 }}
          >
            BEFA Original Paper · {paper.id} ({paper.year})
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setViewMode('spread')}
            className={viewMode === 'spread' ? 'folio-btn-primary' : 'folio-btn-secondary'}
            style={{ padding: '7px 11px', fontSize: '0.8rem' }}
          >
            <BookOpen size={14} />
            <span>Book (Spread)</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('single')}
            className={viewMode === 'single' ? 'folio-btn-primary' : 'folio-btn-secondary'}
            style={{ padding: '7px 11px', fontSize: '0.8rem' }}
          >
            <Smartphone size={14} />
            <span>Mobile (Single)</span>
          </button>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 10px',
              borderRadius: 10,
              border: '1px solid var(--app-border)',
              background: 'var(--app-surface)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
            }}
          >
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => {
                const next = Math.max(75, zoomPct - 25);
                setZoomPct(next);
                if (next <= 100) setPan({ x: 0, y: 0 });
              }}
              style={{ border: 'none', background: 'transparent', color: 'var(--app-ink)' }}
            >
              <ZoomOut size={15} />
            </button>
            <button
              type="button"
              onClick={resetZoom}
              style={{ border: 'none', background: 'transparent', color: 'var(--app-ink)', fontFamily: 'inherit' }}
            >
              {zoomPct}%
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoomPct((z) => Math.min(200, z + 25))}
              style={{ border: 'none', background: 'transparent', color: 'var(--app-ink)' }}
            >
              <ZoomIn size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Pan/Swipe Viewport */}
      <div
        style={{ overflow: 'hidden', borderRadius: 12, touchAction: zoomPct > 100 ? 'none' : 'pan-y' }}
        onPointerDown={(e) => {
          if (zoomPct <= 100) return;
          dragRef.current = {
            active: true,
            sx: e.clientX,
            sy: e.clientY,
            ox: pan.x,
            oy: pan.y,
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active || zoomPct <= 100) return;
          setPan({
            x: dragRef.current.ox + (e.clientX - dragRef.current.sx),
            y: dragRef.current.oy + (e.clientY - dragRef.current.sy),
          });
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onTouchStart={(e) => {
          if (zoomPct > 100) return;
          swipeStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (zoomPct > 100 || swipeStartXRef.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? swipeStartXRef.current;
          const dx = endX - swipeStartXRef.current;
          if (dx < -48) turnTo(pageIdx + step);
          if (dx > 48) turnTo(pageIdx - step);
          swipeStartXRef.current = null;
        }}
      >
        <div
          className={viewMode === 'spread' ? 'proof-book-spread' : 'proof-book-single'}
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomPct / 100})`,
            transformOrigin: 'center top',
            transition: dragRef.current.active ? 'none' : 'transform 160ms ease',
          }}
        >
          {viewMode === 'spread' ? (
            <>
              <div style={{ position: 'relative', borderRight: '1px solid rgba(27,30,27,0.12)' }}>
                {renderPageContent(pageIdx)}
              </div>
              <div style={{ position: 'relative' }}>
                {renderPageContent(pageIdx + 1)}
              </div>
            </>
          ) : (
            <div style={{ position: 'relative' }}>{renderPageContent(pageIdx)}</div>
          )}

          {/* Corner-only Page Curl Trigger (Visual Brief §6) */}
          {pageIdx + step <= maxPageIdx && (
            <button
              type="button"
              aria-label="Turn next page from corner"
              className={`proof-curl-corner ${turning ? 'is-turning' : ''}`}
              onClick={() => turnTo(pageIdx + step)}
            />
          )}
        </div>
      </div>

      {/* Bottom Previous / Page Counter / Next */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          marginTop: 16,
        }}
      >
        <button
          type="button"
          className="folio-btn-secondary"
          disabled={pageIdx === 0}
          onClick={() => turnTo(pageIdx - step)}
        >
          <ArrowLeft size={15} />
          <span>Previous</span>
        </button>

        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--app-ink-secondary)' }}>
          Page {pageIdx + 1} of {pages.length}
        </span>

        <button
          type="button"
          className="folio-btn-primary"
          disabled={pageIdx + step > maxPageIdx && pageIdx >= maxPageIdx}
          onClick={() => turnTo(pageIdx + step)}
        >
          <span>Next</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
};
