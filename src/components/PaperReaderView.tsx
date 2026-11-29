import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Smartphone,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  PROOF_PDF_CATALOG,
  getProofPdfById,
  type ProofPageMatch,
} from '../data/proofCatalog';
import { SUBJECT_BY_CODE } from '../data/subjectsCatalog';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface Props {
  paperId: string;
  onBack: () => void;
}

const PdfPageCanvas: React.FC<{
  pdfDoc: pdfjsLib.PDFDocumentProxy | null;
  pageNumber: number;
  zoomPct: number;
  maxWidth: number;
}> = ({ pdfDoc, pageNumber, zoomPct, maxWidth }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    async function render() {
      if (!pdfDoc || pageNumber < 1 || pageNumber > pdfDoc.numPages) return;
      setStatus('loading');
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const baseVp = page.getViewport({ scale: 1 });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetCssWidth = Math.max(240, maxWidth) * (zoomPct / 100);
        const cssScale = targetCssWidth / baseVp.width;
        const vp = page.getViewport({ scale: cssScale * dpr });

        canvas.width = Math.floor(vp.width);
        canvas.height = Math.floor(vp.height);
        canvas.style.width = `${Math.floor(vp.width / dpr)}px`;
        canvas.style.height = `${Math.floor(vp.height / dpr)}px`;

        renderTask = page.render({ canvasContext: ctx, viewport: vp, canvas });
        await renderTask.promise;
        if (!cancelled) setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    }

    render();
    return () => {
      cancelled = true;
      try {
        renderTask?.cancel();
      } catch {
        // ignore cancel error
      }
    };
  }, [pdfDoc, pageNumber, zoomPct, maxWidth]);

  if (!pdfDoc || pageNumber > pdfDoc.numPages) {
    return (
      <div style={{ padding: 28, opacity: 0.45, fontStyle: 'italic', fontFamily: 'var(--font-serif)', color: '#1b1e1b' }}>
        End of document.
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', padding: 10 }}>
      {status === 'loading' && (
        <div style={{ position: 'absolute', top: 18, fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: '#555' }}>
          Rendering page {pageNumber}...
        </div>
      )}
      <canvas
        ref={canvasRef}
        style={{
          maxWidth: zoomPct <= 100 ? '100%' : 'none',
          height: 'auto',
          display: 'block',
          background: '#fff',
          boxShadow: '0 4px 14px rgba(0,0,0,0.16)',
          borderRadius: 4,
        }}
      />
    </div>
  );
};

export const PaperReaderView: React.FC<Props> = ({ paperId, onBack }) => {
  const docMeta = useMemo(
    () => getProofPdfById(paperId) ?? PROOF_PDF_CATALOG[0],
    [paperId]
  );

  const [pdfProxy, setPdfProxy] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [numPages, setNumPages] = useState<number>(docMeta.pageCount);
  const [pageIdx, setPageIdx] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'spread' | 'single'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'single' : 'spread'
  );
  const [zoomPct, setZoomPct] = useState<number>(100);
  const [turning, setTurning] = useState(false);
  const [showSquareDetails, setShowSquareDetails] = useState(false);

  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; sx: number; sy: number; ox: number; oy: number }>({
    active: false,
    sx: 0,
    sy: 0,
    ox: 0,
    oy: 0,
  });
  const swipeStartXRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    setPdfProxy(null);
    setLoadError(null);
    setPageIdx(1);
    setPan({ x: 0, y: 0 });

    const task = pdfjsLib.getDocument({ url: docMeta.pdfUrl });
    task.promise
      .then((loaded) => {
        if (cancelled) return;
        setPdfProxy(loaded);
        setNumPages(loaded.numPages);
      })
      .catch(() => {
        if (!cancelled) setLoadError('Could not render PDF inline. Use Open PDF link above.');
      });

    return () => {
      cancelled = true;
      task.destroy().catch(() => {});
    };
  }, [docMeta.pdfUrl]);

  const step = viewMode === 'spread' && numPages > 1 ? 2 : 1;

  const turnTo = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(numPages, nextPage));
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

  const visiblePageNums = useMemo(() => {
    if (viewMode === 'spread' && pageIdx + 1 <= numPages) {
      return [pageIdx, pageIdx + 1];
    }
    return [pageIdx];
  }, [viewMode, pageIdx, numPages]);

  const pagePredictionSummary = useMemo(() => {
    const allMatches: ProofPageMatch[] = [];
    for (const p of visiblePageNums) {
      const m = docMeta.pages[String(p)];
      if (m?.matches) {
        for (const item of m.matches) {
          if (!allMatches.some((x) => x.topic === item.topic)) {
            allMatches.push(item);
          }
        }
      }
    }
    allMatches.sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1));
    const top = allMatches[0] ?? null;
    if (!top) {
      const fallback = docMeta.pages[String(pageIdx)];
      return {
        pct: fallback?.topPct ?? null,
        verdict: fallback?.topVerdict ?? 'no repeat data',
        tier: fallback?.topTier ?? 'NONE',
        matches: allMatches,
      };
    }
    return {
      pct: top.pct,
      verdict: top.verdict,
      tier: top.tier,
      matches: allMatches,
    };
  }, [docMeta.pages, pageIdx, visiblePageNums]);

  const boxAccent =
    pagePredictionSummary.tier === 'HIGH'
      ? '#00e08b'
      : pagePredictionSummary.tier === 'MEDIUM'
        ? '#ffb84d'
        : '#9aa6b4';
  const subjectTopicTotal = SUBJECT_BY_CODE.get(docMeta.subject)?.topicCount ?? 0;

  const resetZoom = () => {
    setZoomPct(100);
    setPan({ x: 0, y: 0 });
  };

  return (
    <section aria-labelledby="paper-reader-heading">
      {/* Header Controls */}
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="folio-btn-secondary" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Sources</span>
          </button>
          <h1
            id="paper-reader-heading"
            className="serif-heading"
            style={{ fontSize: 'clamp(1.15rem, 2.2vw, 1.45rem)', margin: 0 }}
          >
            {docMeta.title}
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <a
            href={docMeta.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="folio-btn-secondary"
            style={{ padding: '7px 11px', fontSize: '0.8rem', textDecoration: 'none' }}
          >
            <ExternalLink size={14} />
            <span>Open PDF</span>
          </a>

          <button
            type="button"
            aria-pressed={viewMode === 'spread'}
            onClick={() => setViewMode('spread')}
            className={viewMode === 'spread' ? 'folio-btn-primary' : 'folio-btn-secondary'}
            style={{ padding: '7px 11px', fontSize: '0.8rem' }}
          >
            <BookOpen size={14} />
            <span>Two pages</span>
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'single'}
            onClick={() => setViewMode('single')}
            className={viewMode === 'single' ? 'folio-btn-primary' : 'folio-btn-secondary'}
            style={{ padding: '7px 11px', fontSize: '0.8rem' }}
          >
            <Smartphone size={14} />
            <span>Single page</span>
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
              style={{ border: 'none', background: 'transparent', color: 'var(--app-ink)', padding: '4px 6px' }}
            >
              <ZoomOut size={15} />
            </button>
            <button
              type="button"
              aria-label="Reset zoom"
              title="Reset zoom"
              onClick={resetZoom}
              style={{ border: 'none', background: 'transparent', color: 'var(--app-ink)', fontFamily: 'inherit', padding: '4px 6px' }}
            >
              {zoomPct}%
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoomPct((z) => Math.min(200, z + 25))}
              style={{ border: 'none', background: 'transparent', color: 'var(--app-ink)', padding: '4px 6px' }}
            >
              <ZoomIn size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* PDF Stage + Top SQUARE Prediction-% Box (§2) */}
      <div style={{ position: 'relative' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
              flexWrap: 'wrap',
              justifyContent: 'flex-end',
            }}
          >
            {showSquareDetails && pagePredictionSummary.matches.length > 0 && (
              <div
                className="folio-card"
                style={{
                  padding: '10px 12px',
                  maxWidth: 360,
                  fontSize: '0.78rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--app-ink-muted)' }}>
                  PAGE {visiblePageNums.join('–')} TOPIC MATCHES
                </div>
                {pagePredictionSummary.matches.map((m) => (
                  <div key={m.topic} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ color: 'var(--app-ink)' }}>{m.topic}</span>
                    <strong style={{ fontFamily: 'var(--font-mono)', flexShrink: 0, color: m.tier === 'HIGH' ? 'var(--badge-high-ink)' : 'var(--badge-med-ink)' }}>
                      {m.tier}
                    </strong>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowSquareDetails((v) => !v)}
              aria-expanded={showSquareDetails}
              aria-label="Question matches"
              style={{
                width: 136,
                minHeight: 126,
                padding: 10,
                borderRadius: 12,
                border: `2px solid ${boxAccent}`,
                background: 'rgba(13, 16, 14, 0.94)',
                color: '#f3eee3',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 4,
                boxShadow: '0 10px 26px rgba(0,0,0,0.42)',
                flexShrink: 0,
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', opacity: 0.78, letterSpacing: '0.06em' }}>
                PAGE {visiblePageNums.join('–')} MATCHES
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: pagePredictionSummary.matches.length > 0 ? '1.7rem' : '0.95rem',
                  fontWeight: 600,
                  lineHeight: 1.05,
                  color: boxAccent,
                }}
              >
                {pagePredictionSummary.matches.length > 0
                  ? `${pagePredictionSummary.matches.length}${subjectTopicTotal > 0 ? ` / ${subjectTopicTotal}` : ''}`
                  : 'None'}
              </span>
              <span style={{ fontSize: '0.72rem', lineHeight: 1.25, color: '#e5dfd3' }}>
                {pagePredictionSummary.matches.length > 0
                  ? `matched of ${subjectTopicTotal || docMeta.subject} ${docMeta.subject} topics`
                  : 'No archived topic matches on this page'}
              </span>
              {pagePredictionSummary.matches.length > 0 && (
                <span style={{ fontSize: '0.66rem', opacity: 0.8, display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                  Question matches {showSquareDetails ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Pan/Swipe PDF Canvas Frame */}
        <div
          style={{ overflow: 'auto', borderRadius: 12, touchAction: zoomPct > 100 ? 'none' : 'pan-y' }}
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
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0)`,
              transition: dragRef.current.active ? 'none' : 'transform 160ms ease',
            }}
          >
            {loadError ? (
              <div style={{ padding: 28, gridColumn: '1 / -1', textAlign: 'center', color: '#1b1e1b' }}>
                <p>{loadError}</p>
                <a href={docMeta.pdfUrl} target="_blank" rel="noopener noreferrer" className="folio-btn-primary">
                  Open PDF
                </a>
              </div>
            ) : viewMode === 'spread' ? (
              <>
                <div style={{ position: 'relative', borderRight: '1px solid rgba(27,30,27,0.14)', overflow: 'auto' }}>
                  <PdfPageCanvas pdfDoc={pdfProxy} pageNumber={pageIdx} zoomPct={zoomPct} maxWidth={440} />
                </div>
                <div style={{ position: 'relative', overflow: 'auto' }}>
                  <PdfPageCanvas pdfDoc={pdfProxy} pageNumber={pageIdx + 1} zoomPct={zoomPct} maxWidth={440} />
                </div>
              </>
            ) : (
              <div style={{ position: 'relative', overflow: 'auto' }}>
                <PdfPageCanvas pdfDoc={pdfProxy} pageNumber={pageIdx} zoomPct={zoomPct} maxWidth={340} />
              </div>
            )}

            {/* Corner-only Page Curl Trigger */}
            {pageIdx + step <= numPages && (
              <button
                type="button"
                aria-label="Turn next page from corner"
                className={`proof-curl-corner ${turning ? 'is-turning' : ''}`}
                onClick={() => turnTo(pageIdx + step)}
              />
            )}
          </div>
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
          disabled={pageIdx <= 1}
          onClick={() => turnTo(pageIdx - step)}
        >
          <ArrowLeft size={15} />
          <span>Previous</span>
        </button>

        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--app-ink-secondary)' }}>
          Page {pageIdx} of {numPages}
        </span>

        <button
          type="button"
          className="folio-btn-primary"
          disabled={pageIdx + step > numPages && pageIdx >= numPages}
          onClick={() => turnTo(pageIdx + step)}
        >
          <span>Next</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
};
