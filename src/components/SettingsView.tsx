import React, { useEffect, useState } from 'react';
import { Check, LogOut, RotateCcw, Trash2 } from 'lucide-react';
import type { MlStudentState, ThemeName } from '../types/app';

interface Props {
  mlState: MlStudentState;
  activeTheme: ThemeName;
  reducedMotion: boolean;
  motionIsExplicit: boolean;
  onUpdateName: (name: string) => void;
  onDisconnect: () => void;
  onRemoveProfile: () => void;
  onSelectTheme: (theme: ThemeName) => void;
  onToggleReducedMotion: (val: boolean) => void;
  onResetReducedMotion: () => void;
}

const THEME_OPTIONS: Array<{
  id: ThemeName;
  name: string;
  desc: string;
  bg: string;
  surface: string;
  ink: string;
  accent: string;
}> = [
  {
    id: 'graphite',
    name: 'Graphite',
    desc: 'Warm dark slate workspace with sage-emerald accents',
    bg: '#111513',
    surface: '#1A211D',
    ink: '#F1EEE5',
    accent: '#83C6A6',
  },
  {
    id: 'paper',
    name: 'Paper',
    desc: 'Daylight ivory paper sheet with deep forest green ink',
    bg: '#F7F4EA',
    surface: '#FFFDF6',
    ink: '#26312A',
    accent: '#276248',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    desc: 'Cool deep-navy late-night study palette',
    bg: '#0E1629',
    surface: '#16213B',
    ink: '#EDF2FB',
    accent: '#8CB4FF',
  },
];

export const SettingsView: React.FC<Props> = ({
  mlState,
  activeTheme,
  reducedMotion,
  motionIsExplicit,
  onUpdateName,
  onDisconnect,
  onRemoveProfile,
  onSelectTheme,
  onToggleReducedMotion,
  onResetReducedMotion,
}) => {
  const [draftName, setDraftName] = useState(mlState.studentName);
  const [nameError, setNameError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    setDraftName(mlState.studentName);
  }, [mlState.studentName]);

  const trimmedDraft = draftName.trim();
  const isDirty = trimmedDraft !== mlState.studentName;

  const validateName = (raw: string): string | null => {
    const clean = raw.trim();
    if (raw.length > 0 && clean.length === 0) {
      return 'Display name cannot contain only spaces. Clear the field to study without a name.';
    }
    if (clean.length > 40) {
      return 'Display name must be 40 characters or fewer.';
    }
    if (/[<>]/.test(clean)) {
      return 'Display name cannot contain < or > characters.';
    }
    return null;
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateName(draftName);
    if (err) {
      setNameError(err);
      setStatusMessage(null);
      return;
    }
    setNameError(null);
    onUpdateName(trimmedDraft);
    setDraftName(trimmedDraft);
    setStatusMessage(
      trimmedDraft ? `Saved display name "${trimmedDraft}".` : 'Cleared display name.'
    );
  };

  const handleCancelName = () => {
    setDraftName(mlState.studentName);
    setNameError(null);
    setStatusMessage('Reverted unsaved display name edits.');
  };

  return (
    <section aria-labelledby="settings-heading">
      <div style={{ marginBottom: 24 }}>
        <h1
          id="settings-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', margin: 0 }}
        >
          Settings
        </h1>
        <p style={{ margin: '6px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.94rem' }}>
          Manage your study profile, color theme, and motion preferences on this device.
        </p>
      </div>

      {/* 1. Profile */}
      <form
        className="folio-card"
        style={{ padding: 22, marginBottom: 18 }}
        onSubmit={handleSaveName}
        noValidate
      >
        <h2
          className="serif-heading"
          style={{ fontSize: '1.25rem', margin: '0 0 12px' }}
        >
          Profile
        </h2>

        <label
          htmlFor="settings-display-name"
          style={{
            display: 'block',
            fontSize: '0.88rem',
            fontWeight: 600,
            color: 'var(--app-ink)',
            marginBottom: 6,
          }}
        >
          Display name
        </label>
        <p
          id="settings-name-help"
          style={{
            margin: '0 0 10px',
            fontSize: '0.82rem',
            color: 'var(--app-ink-secondary)',
          }}
        >
          Optional label shown in your workspace header. Saved only in this browser.
        </p>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            id="settings-display-name"
            type="text"
            value={draftName}
            maxLength={40}
            aria-describedby={nameError ? 'settings-name-error' : 'settings-name-help'}
            aria-invalid={Boolean(nameError)}
            onChange={(e) => {
              setDraftName(e.target.value);
              if (nameError) setNameError(null);
              if (statusMessage) setStatusMessage(null);
            }}
            placeholder="Optional display name"
            style={{
              flex: 1,
              minWidth: 220,
              minHeight: 44,
              padding: '10px 14px',
              borderRadius: 10,
              border: `1px solid ${nameError ? 'var(--badge-high-ink)' : 'var(--app-border-strong)'}`,
              background: 'var(--app-surface-raised)',
              color: 'var(--app-ink)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.96rem',
            }}
          />

          <button
            type="submit"
            className="folio-btn-primary"
            style={{ minHeight: 44 }}
          >
            <Check size={16} />
            <span>Save</span>
          </button>

          <button
            type="button"
            className="folio-btn-secondary"
            disabled={!isDirty && !nameError}
            onClick={handleCancelName}
            style={{ minHeight: 44 }}
          >
            <RotateCcw size={15} />
            <span>Cancel</span>
          </button>
        </div>

        {nameError && (
          <p
            id="settings-name-error"
            role="alert"
            style={{
              margin: '10px 0 0',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: 'var(--badge-high-ink)',
            }}
          >
            {nameError}
          </p>
        )}

        {statusMessage && !nameError && (
          <p
            role="status"
            style={{
              margin: '10px 0 0',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Check size={14} />
            <span>{statusMessage}</span>
          </p>
        )}

        <div className="settings-profile-actions">
          <div className="settings-profile-status">
            Signed in as{' '}
            <strong>{mlState.studentName.trim() || 'Guest'}</strong>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="folio-btn-secondary"
              style={{ minHeight: 40 }}
              onClick={onDisconnect}
            >
              <LogOut size={15} aria-hidden="true" />
              <span>Disconnect (keep name)</span>
            </button>
            <button
              type="button"
              className="folio-btn-secondary settings-danger-btn"
              style={{ minHeight: 40 }}
              onClick={onRemoveProfile}
            >
              <Trash2 size={15} aria-hidden="true" />
              <span>Remove profile</span>
            </button>
          </div>
        </div>
      </form>

      {/* 2. Appearance */}
      <div className="folio-card" style={{ padding: 22, marginBottom: 18 }}>
        <h2 className="serif-heading" style={{ fontSize: '1.25rem', margin: '0 0 6px' }}>
          Appearance
        </h2>
        <p style={{ margin: '0 0 14px', fontSize: '0.85rem', color: 'var(--app-ink-secondary)' }}>
          Choose a reading surface contrast tailored to daytime notes or evening revision.
        </p>

        <div
          role="radiogroup"
          aria-label="Color theme"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 12,
          }}
        >
          {THEME_OPTIONS.map((t) => {
            const active = activeTheme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectTheme(t.id)}
                style={{
                  textAlign: 'left',
                  padding: 16,
                  borderRadius: 12,
                  border: active
                    ? '2px solid var(--accent)'
                    : '1px solid var(--app-border-strong)',
                  background: active ? 'var(--accent-soft)' : 'var(--app-surface-raised)',
                  color: 'var(--app-ink)',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    height: 36,
                    borderRadius: 8,
                    background: t.bg,
                    border: '1px solid rgba(128,128,128,0.28)',
                    padding: '6px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}
                >
                  <span style={{ width: 32, height: 8, borderRadius: 4, background: t.ink, opacity: 0.9 }} />
                  <span style={{ width: 14, height: 14, borderRadius: 999, background: t.accent }} />
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 4,
                  }}
                >
                  <strong style={{ fontSize: '0.96rem' }}>{t.name}</strong>
                  {active && (
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--accent)',
                        fontWeight: 700,
                      }}
                    >
                      Active
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--app-ink-secondary)', lineHeight: 1.4 }}>
                  {t.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Accessibility */}
      <div className="folio-card" style={{ padding: 22 }}>
        <h2 className="serif-heading" style={{ fontSize: '1.25rem', margin: '0 0 12px' }}>
          Accessibility
        </h2>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 4 }}>
              Reduce motion
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--app-ink-secondary)', lineHeight: 1.45 }}>
              Disables hover tilt, sleeve animation, and view transitions. Currently{' '}
              {motionIsExplicit ? 'using your saved setting' : 'following your system preference'}.
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            {motionIsExplicit && (
              <button
                type="button"
                className="folio-btn-secondary"
                onClick={onResetReducedMotion}
                style={{ minHeight: 40, padding: '8px 12px', fontSize: '0.82rem' }}
              >
                Use system default
              </button>
            )}
            <button
              type="button"
              role="switch"
              aria-checked={reducedMotion}
              aria-label="Reduce motion"
              onClick={() => onToggleReducedMotion(!reducedMotion)}
              className={reducedMotion ? 'folio-btn-primary' : 'folio-btn-secondary'}
              style={{ minWidth: 88, minHeight: 44 }}
            >
              {reducedMotion ? 'On' : 'Off'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
