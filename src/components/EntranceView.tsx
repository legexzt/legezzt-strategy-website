import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { OwnerConfig } from '../types/app';

interface Props {
  initialName: string;
  reducedMotion: boolean;
  ownerConfig: OwnerConfig;
  onComplete: (enteredName: string) => void;
}

export const EntranceView: React.FC<Props> = ({
  initialName,
  reducedMotion,
  ownerConfig,
  onComplete,
}) => {
  const [sleeveOpen, setSleeveOpen] = useState(false);
  const [nameInput, setNameInput] = useState(initialName);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [pointerActive, setPointerActive] = useState(false);
  const [pointerMoving, setPointerMoving] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0, refX: 35, refY: 28 });

  const frameRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchMovedRef = useRef(false);
  const moveIdleTimerRef = useRef<number | null>(null);

  const zSrc = ownerConfig.customHeroZUrl || '/assets/hero-z-cutout.webp';
  const motionFactor = reducedMotion ? 0 : Math.max(0, Math.min(1, ownerConfig.motionIntensity / 100));

  // Focus input cleanly AFTER sleeve open animation completes (~450ms) or immediately if reduced motion
  useEffect(() => {
    if (!sleeveOpen || submittedName) return;
    const delay = reducedMotion ? 40 : 460;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [sleeveOpen, submittedName, reducedMotion]);

  // Brief display welcome using exact entered spelling before revealing subject covers
  useEffect(() => {
    if (!submittedName) return;
    const delay = reducedMotion ? 260 : 1150;
    const timer = window.setTimeout(() => {
      onComplete(submittedName);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [submittedName, reducedMotion, onComplete]);

  useEffect(() => {
    return () => {
      if (moveIdleTimerRef.current) window.clearTimeout(moveIdleTimerRef.current);
    };
  }, []);

  const openSleeve = () => {
    if (!sleeveOpen) {
      setSleeveOpen(true);
      setPointerActive(false);
      setPointerMoving(false);
      setTilt({ rx: 0, ry: 0, tx: 0, ty: 0, refX: 35, refY: 28 });
    }
  };

  // Desktop pointer response: max 3 deg tilt, ~4px travel, specular reflection ONLY while moving
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (sleeveOpen || reducedMotion || motionFactor === 0) return;
    if (e.pointerType !== 'mouse') return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const cx = clamp(nx);
    const cy = clamp(ny);

    setPointerActive(true);
    setPointerMoving(true);
    const tiltFactor = ownerConfig.effects.tiltEnabled ? motionFactor : 0;
    setTilt({
      rx: -cy * 3 * tiltFactor,
      ry: cx * 3 * tiltFactor,
      tx: cx * 4 * tiltFactor,
      ty: cy * 4 * tiltFactor,
      refX: Math.round(((cx + 1) / 2) * 100),
      refY: Math.round(((cy + 1) / 2) * 100),
    });

    if (moveIdleTimerRef.current) window.clearTimeout(moveIdleTimerRef.current);
    moveIdleTimerRef.current = window.setTimeout(() => {
      setPointerMoving(false);
    }, 140);
  };

  const handlePointerLeave = () => {
    setPointerActive(false);
    setPointerMoving(false);
    setIsPressed(false);
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0, refX: 35, refY: 28 });
  };

  // Touch handling on mobile: vertical scroll does NOT open frame; tap release opens sleeve
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (sleeveOpen) return;
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
    touchMovedRef.current = false;
    if (!reducedMotion) setIsPressed(true);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (sleeveOpen || touchStartYRef.current === null) return;
    const curY = e.touches[0]?.clientY ?? touchStartYRef.current;
    if (Math.abs(curY - touchStartYRef.current) > 10) {
      touchMovedRef.current = true;
      setIsPressed(false);
    }
  };

  const handleTouchEnd = () => {
    setIsPressed(false);
    if (!sleeveOpen && !touchMovedRef.current) {
      openSleeve();
    }
    touchStartYRef.current = null;
  };

  const handleDesktopClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Touch path already handled cleanly in handleTouchEnd
    if (sleeveOpen || touchMovedRef.current) return;
    if ((e.nativeEvent as PointerEvent).pointerType === 'touch') return;
    openSleeve();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!sleeveOpen && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      openSleeve();
    }
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) {
      inputRef.current?.focus();
      return;
    }
    setSubmittedName(cleaned);
  };

  return (
    <main
      className="entrance-stage"
      style={
        {
          '--rear-light-strength': String(ownerConfig.rearLightStrength / 100),
        } as React.CSSProperties
      }
    >
      {/* Faint rear studio light separating matte frame from dark canvas */}
      <div className="entrance-rear-light" aria-hidden="true" />

      {submittedName ? (
        <section className="welcome-display-stage" aria-live="polite">
          <div className="welcome-eyebrow">LEGEZT STRATEGY · DEC 2026 RADAR</div>
          <div className="welcome-name-line">
            {reducedMotion ? (
              <span>Welcome, {submittedName}.</span>
            ) : (
              <span>
                Welcome,{' '}
                {submittedName.split('').map((ch, idx) => (
                  <span
                    key={`${idx}-${ch}`}
                    className="name-letter-pop"
                    style={{ animationDelay: `${Math.min(idx * 38, 420)}ms` }}
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </span>
            )}
          </div>
          <div
            className="neon-sweep-bar"
            style={{
              height: 2,
              width: 'min(260px, 64vw)',
              margin: '20px auto 0',
              background: 'linear-gradient(90deg, transparent, #6ef7bd, transparent)',
            }}
          />
        </section>
      ) : (
        <div className="entrance-frame-wrapper">
          <div
            ref={frameRef}
            className={`entrance-frame ${sleeveOpen ? 'is-open' : 'is-closed'} ${isPressed ? 'is-pressed' : ''}`}
            role={sleeveOpen ? undefined : 'button'}
            tabIndex={sleeveOpen ? undefined : 0}
            aria-label={sleeveOpen ? 'Legezt Strategy Name Card' : 'Open Legezt Strategy frame to enter'}
            onClick={handleDesktopClick}
            onKeyDown={handleKeyDown}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={
              !sleeveOpen && pointerActive && !reducedMotion
                ? {
                    transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translate3d(${tilt.tx.toFixed(2)}px, ${tilt.ty.toFixed(2)}px, 0)`,
                  }
                : undefined
            }
          >
            <div className="entrance-frame-bevel-glint" aria-hidden="true" />

            <div className="entrance-cavity">
              {/* Warm Ivory Name Slip inside the physical frame */}
              <div className="name-slip-layer" aria-hidden={!sleeveOpen}>
                <form className="name-slip-card" onSubmit={handleNameSubmit}>
                  <label htmlFor="student-name-input" className="name-slip-prompt">
                    What should we call you?
                  </label>
                  <div className="name-slip-input-row">
                    <input
                      ref={inputRef}
                      id="student-name-input"
                      type="text"
                      className="name-slip-input"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Your name"
                      maxLength={40}
                      autoComplete="name"
                      tabIndex={sleeveOpen ? 0 : -1}
                    />
                    <button
                      type="submit"
                      className="name-slip-submit"
                      aria-label="Enter study desk"
                      disabled={!nameInput.trim()}
                      tabIndex={sleeveOpen ? 0 : -1}
                    >
                      <ArrowRight size={20} />
                    </button>
                  </div>
                  <p className="name-slip-hint">
                    Press Enter or tap the arrow to open your Dec 2026 study folio.
                  </p>
                </form>
              </div>

              {/* Sliding Matte Sleeve with Folded Gunmetal Z */}
              <div className="entrance-sleeve-wrap">
                <div className="entrance-sleeve">
                  <div className="entrance-sleeve-content">
                  <div
                    className="hero-z-stage"
                    style={
                      !sleeveOpen && pointerActive && !reducedMotion
                        ? {
                            transform: `translate3d(${(tilt.tx * 0.6).toFixed(2)}px, ${(tilt.ty * 0.6).toFixed(2)}px, 10px)`,
                          }
                        : undefined
                    }
                  >
                    {ownerConfig.effects.reflectionEnabled && (
                      <div className="hero-z-jade-accent" aria-hidden="true" />
                    )}
                    <div
                      className="hero-z-contact-shadow"
                      aria-hidden="true"
                      style={
                        !sleeveOpen && pointerActive && !reducedMotion
                          ? {
                              transform: `translate3d(${(-tilt.tx * 1.15).toFixed(2)}px, ${(-tilt.ty * 0.9).toFixed(2)}px, 0)`,
                            }
                          : undefined
                      }
                    />
                    <img
                      src={zSrc}
                      alt="Legezt Strategy folded gunmetal Z"
                      className="hero-z-img"
                      draggable={false}
                    />
                    {ownerConfig.effects.reflectionEnabled && !reducedMotion && (
                      <div
                        className={`hero-z-reflection ${pointerMoving && !sleeveOpen ? 'is-moving' : ''}`}
                        aria-hidden="true"
                        style={
                          {
                            WebkitMaskImage: `url(${zSrc})`,
                            maskImage: `url(${zSrc})`,
                            '--rx': `${tilt.refX}%`,
                            '--ry': `${tilt.refY}%`,
                          } as React.CSSProperties
                        }
                      />
                    )}
                  </div>

                  <h1 className="hero-brand-title">LEGEZT STRATEGY</h1>
                  {!sleeveOpen && (
                    <p className="hero-enter-cue">
                      <span className="cue-desktop">Click to enter</span>
                      <span className="cue-mobile">Tap to enter</span>
                    </p>
                  )}
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
