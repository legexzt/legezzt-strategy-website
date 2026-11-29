import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, RotateCcw, Trash2, UserPlus } from 'lucide-react';
import type { OwnerConfig } from '../types/app';

interface Props {
  initialName: string;
  reducedMotion: boolean;
  ownerConfig: OwnerConfig;
  isReturningDisconnected?: boolean;
  onComplete: (name: string) => void;
  onReplayOnboarding?: () => void;
  onRemoveProfile?: () => void;
}

export const EntranceView: React.FC<Props> = ({
  initialName,
  reducedMotion,
  ownerConfig,
  isReturningDisconnected = false,
  onComplete,
  onReplayOnboarding,
  onRemoveProfile,
}) => {
  const [showNameInput, setShowNameInput] = useState<boolean>(false);
  const [nameInput, setNameInput] = useState<string>(initialName);

  useEffect(() => {
    setNameInput(initialName);
  }, [initialName]);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; px: number; py: number; active: boolean }>({
    rx: 0,
    ry: 0,
    px: 45,
    py: 35,
    active: false,
  });

  const inputRef = useRef<HTMLInputElement | null>(null);
  const zSrc = ownerConfig.customHeroZUrl || '/assets/hero-z-cutout.webp';
  const motionEnabled = !reducedMotion && ownerConfig.effects.tiltEnabled;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || showNameInput) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 5,
      ry: (nx - 0.5) * 7,
      px: Math.round(nx * 100),
      py: Math.round(ny * 100),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const openNameField = () => {
    setShowNameInput(true);
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const handleEnter = () => {
    onComplete(nameInput.trim());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(nameInput.trim());
  };

  return (
    <div className="entrance-stage">
      <div className="entrance-ambient-glow" aria-hidden="true" />

      <div
        className="entrance-frame-wrapper"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          {
            '--rear-light-strength': String(ownerConfig.rearLightStrength / 100),
          } as React.CSSProperties
        }
      >
        <div
          className={`entrance-frame ${showNameInput ? 'is-open' : ''}`}
          style={{
            transform: motionEnabled && !showNameInput
              ? `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
              : undefined,
          }}
        >
          <div className="entrance-frame-bevel-glint" aria-hidden="true" />

          <div className="entrance-cavity">
            {/* Optional display-name card pane when opened */}
            {showNameInput && (
              <div className="name-slip-layer">
                <form className="name-slip-card" onSubmit={handleSubmit}>
                  <label htmlFor="student-name-input" className="name-slip-prompt">
                    Optional display name
                  </label>
                  <div className="name-slip-input-row">
                    <input
                      ref={inputRef}
                      id="student-name-input"
                      type="text"
                      className="name-slip-input"
                      value={nameInput}
                      maxLength={40}
                      placeholder="Your name"
                      onChange={(e) => setNameInput(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="name-slip-submit"
                      aria-label="Open study planner"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                    <span className="name-slip-hint">
                      Stored only in this browser.
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowNameInput(false)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: '#234c38',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        textDecoration: 'underline',
                        cursor: 'pointer',
                        padding: '4px 6px',
                      }}
                    >
                      Back
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Main calm dark plaque face */}
            <div className="entrance-sleeve-wrap">
              <div className="entrance-sleeve">
                <div className="entrance-sleeve-content">
                  <div className="hero-z-stage">
                    <div className="hero-z-jade-accent" aria-hidden="true" />
                    <div className="hero-z-contact-shadow" aria-hidden="true" />
                    <img
                      src={zSrc}
                      alt="Legezt Strategy emblem"
                      className="hero-z-img"
                      width={275}
                      height={191}
                    />
                    {ownerConfig.effects.reflectionEnabled && !reducedMotion && (
                      <div
                        className={`hero-z-reflection ${tilt.active ? 'is-moving' : ''}`}
                        aria-hidden="true"
                        style={
                          {
                            maskImage: `url(${zSrc})`,
                            WebkitMaskImage: `url(${zSrc})`,
                            '--rx': `${tilt.px}%`,
                            '--ry': `${tilt.py}%`,
                          } as React.CSSProperties
                        }
                      />
                    )}
                  </div>

                  <h1 className="hero-brand-title" style={{ letterSpacing: '0.18em', textIndent: '0.18em' }}>
                    {isReturningDisconnected && initialName.trim()
                      ? `Welcome back, ${initialName.trim()}`
                      : isReturningDisconnected
                        ? 'Welcome back'
                        : 'Legezt Strategy'}
                  </h1>
                  <p className="entrance-subtext">
                    {isReturningDisconnected
                      ? 'Your local profile is saved on this browser — one tap to resume.'
                      : 'Semester V exam prep'}
                  </p>

                  <div className="entrance-actions">
                    <button
                      type="button"
                      className="folio-btn-primary entrance-primary-btn"
                      onClick={handleEnter}
                    >
                      <span>
                        {isReturningDisconnected
                          ? `Continue as ${nameInput.trim() || 'Guest'}`
                          : 'Open study planner'}
                      </span>
                      <ArrowRight size={17} />
                    </button>

                    {!showNameInput && (
                      <button
                        type="button"
                        className="entrance-name-toggle"
                        onClick={openNameField}
                      >
                        <UserPlus size={15} />
                        <span>
                          {nameInput.trim()
                            ? isReturningDisconnected
                              ? 'Change display name'
                              : `Display name: ${nameInput.trim()}`
                            : 'Add a display name'}
                        </span>
                      </button>
                    )}

                    {isReturningDisconnected && (
                      <div className="entrance-secondary-links">
                        {onReplayOnboarding && (
                          <button
                            type="button"
                            className="entrance-secondary-link"
                            onClick={onReplayOnboarding}
                          >
                            <RotateCcw size={13} aria-hidden="true" />
                            <span>View intro slides</span>
                          </button>
                        )}
                        {onRemoveProfile && (
                          <button
                            type="button"
                            className="entrance-secondary-link entrance-secondary-link--danger"
                            onClick={onRemoveProfile}
                          >
                            <Trash2 size={13} aria-hidden="true" />
                            <span>Remove profile</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
