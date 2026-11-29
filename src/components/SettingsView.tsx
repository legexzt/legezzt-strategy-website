import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronRight,
  Eye,
  Lock,
  RotateCcw,
  Save,
  Sliders,
  Upload,
  User,
} from 'lucide-react';
import { DEFAULT_OWNER_CONFIG } from '../data/mlEngine';
import type { MlStudentState, OwnerConfig, ThemeName } from '../types/app';

interface Props {
  mlState: MlStudentState;
  activeTheme: ThemeName;
  reducedMotion: boolean;
  publishedOwnerConfig: OwnerConfig;
  previewOwnerConfig: OwnerConfig | null;
  onUpdateName: (name: string) => void;
  onSelectTheme: (theme: ThemeName) => void;
  onToggleReducedMotion: (val: boolean) => void;
  onOpenProofLibrary: () => void;
  onPreviewOwnerConfig: (cfg: OwnerConfig) => void;
  onPublishOwnerConfig: (cfg: OwnerConfig) => void;
  onRestoreOwnerDefaults: () => void;
}

const THEME_PREVIEWS: Array<{
  id: ThemeName;
  name: string;
  subtitle: string;
  canvasBg: string;
  canvasInk: string;
  paperBg: string;
  paperInk: string;
  btnBg: string;
  btnInk: string;
}> = [
  {
    id: 'graphite',
    name: 'Graphite',
    subtitle: 'Charcoal · Gunmetal · Ivory',
    canvasBg: '#121513',
    canvasInk: '#f0ebe1',
    paperBg: '#f2ece0',
    paperInk: '#1a1e1b',
    btnBg: '#1f5a3e',
    btnInk: '#f4f1ea',
  },
  {
    id: 'paper',
    name: 'Paper',
    subtitle: 'Warm Off-White · Graphite · Forest',
    canvasBg: '#f1ece0',
    canvasInk: '#1b201c',
    paperBg: '#faf7f0',
    paperInk: '#191d1a',
    btnBg: '#1f4f38',
    btnInk: '#f7f4ec',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    subtitle: 'Deep Navy · Cool Silver · Pale Blue',
    canvasBg: '#090f1d',
    canvasInk: '#eef4fb',
    paperBg: '#eef3fa',
    paperInk: '#0f172a',
    btnBg: '#155e75',
    btnInk: '#f0f9ff',
  },
];

export const SettingsView: React.FC<Props> = ({
  mlState,
  activeTheme,
  reducedMotion,
  publishedOwnerConfig,
  previewOwnerConfig,
  onUpdateName,
  onSelectTheme,
  onToggleReducedMotion,
  onOpenProofLibrary,
  onPreviewOwnerConfig,
  onPublishOwnerConfig,
  onRestoreOwnerDefaults,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(mlState.studentName);

  const [ownerUnlocked, setOwnerUnlocked] = useState(false);
  const [ownerPasscode, setOwnerPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const [draftOwner, setDraftOwner] = useState<OwnerConfig>(
    previewOwnerConfig ?? publishedOwnerConfig
  );
  const [ownerToast, setOwnerToast] = useState<string | null>(null);

  const zPreviewSrc = draftOwner.customHeroZUrl || '/assets/hero-z-thumb.webp';

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftName.trim();
    if (!cleaned) return;
    onUpdateName(cleaned);
    setEditingName(false);
  };

  const handleUnlockOwner = (e: React.FormEvent) => {
    e.preventDefault();
    const code = ownerPasscode.trim().toUpperCase();
    if (code === 'LEGEXZT' || code === 'JIBRAAN' || code === 'OWNER') {
      setOwnerUnlocked(true);
      setPasscodeError('');
      setDraftOwner(previewOwnerConfig ?? publishedOwnerConfig);
    } else {
      setPasscodeError('Passcode mismatch (use owner key).');
    }
  };

  const handleFileUpload = (
    field: 'customHeroZUrl' | 'customBefaCoverUrl',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraftOwner((prev) => ({ ...prev, [field]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section aria-labelledby="settings-heading">
      <div style={{ marginBottom: 20 }}>
        <h1
          id="settings-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', margin: 0 }}
        >
          Settings
        </h1>
        <p style={{ margin: '5px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.92rem' }}>
          Manage your account, curated theme appearance, motion preference and source proof archive.
        </p>
      </div>

      {/* Account: Display Name */}
      <div className="folio-card" style={{ padding: 18, marginBottom: 14 }}>
        <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--app-ink-muted)', marginBottom: 8 }}>
          ACCOUNT
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <User size={19} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>Display name</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--app-ink-secondary)' }}>
                Shown across your Legezt Strategy folio.
              </div>
            </div>
          </div>

          {editingName ? (
            <form onSubmit={handleSaveName} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                maxLength={40}
                style={{
                  padding: '7px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--app-border-strong)',
                  background: 'var(--app-bg)',
                  color: 'var(--app-ink)',
                }}
              />
              <button type="submit" className="folio-btn-primary" style={{ padding: '7px 12px', fontSize: '0.82rem' }}>
                Save
              </button>
            </form>
          ) : (
            <button
              type="button"
              className="folio-btn-secondary"
              onClick={() => {
                setDraftName(mlState.studentName);
                setEditingName(true);
              }}
              style={{ padding: '7px 12px', fontSize: '0.86rem' }}
            >
              <span>{mlState.studentName || 'Set Name'}</span>
              <ChevronRight size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Appearance: 3 Curated Themes with Z + Paper + Action Preview (Visual Brief §7) */}
      <div className="folio-card" style={{ padding: 18, marginBottom: 14 }}>
        <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--app-ink-muted)', marginBottom: 6 }}>
          APPEARANCE (SAVED BETWEEN VISITS)
        </div>
        <p style={{ margin: '0 0 14px', fontSize: '0.84rem', color: 'var(--app-ink-secondary)' }}>
          Preview each theme with the brushed Z, a warm paper sample and an action button.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 12,
          }}
        >
          {THEME_PREVIEWS.map((t) => {
            const selected = activeTheme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTheme(t.id)}
                style={{
                  textAlign: 'left',
                  padding: 12,
                  borderRadius: 14,
                  border: selected ? '2px solid var(--accent-glow)' : '1px solid var(--app-border)',
                  background: t.canvasBg,
                  color: t.canvasInk,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{t.name}</div>
                    <div style={{ fontSize: '0.74rem', opacity: 0.78 }}>{t.subtitle}</div>
                  </div>
                  {selected && (
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 999,
                        background: t.btnBg,
                        color: t.btnInk,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check size={14} />
                    </span>
                  )}
                </div>

                {/* Live Mini Preview: Actual Z + Paper Sample + Action Button */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: 10,
                    borderRadius: 10,
                    background: t.paperBg,
                    color: t.paperInk,
                  }}
                >
                  <img
                    src={zPreviewSrc}
                    alt={`${t.name} theme Z preview`}
                    style={{ width: 42, height: 30, objectFit: 'contain', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.82rem', fontWeight: 600 }}>
                      Paper Note
                    </div>
                    <div style={{ fontSize: '0.68rem', opacity: 0.72 }}>Unit II · 12M</div>
                  </div>
                  <span
                    style={{
                      padding: '5px 9px',
                      borderRadius: 7,
                      background: t.btnBg,
                      color: t.btnInk,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    Open
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preferences: Reduced Motion */}
      <div className="folio-card" style={{ padding: 18, marginBottom: 14 }}>
        <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--app-ink-muted)', marginBottom: 8 }}>
          PREFERENCES
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>Reduced motion</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--app-ink-secondary)' }}>
              Minimise tilt, specular reflection, ticker sweep and replace transitions with crisp fades.
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={reducedMotion}
            aria-label="Toggle reduced motion"
            onClick={() => onToggleReducedMotion(!reducedMotion)}
            style={{
              width: 54,
              height: 30,
              borderRadius: 999,
              border: '1px solid var(--app-border)',
              background: reducedMotion ? 'var(--action-primary)' : 'var(--app-bg)',
              padding: 3,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: reducedMotion ? 'flex-end' : 'flex-start',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                background: reducedMotion ? '#f5f2ea' : 'var(--app-ink-muted)',
                display: 'block',
              }}
            />
          </button>
        </div>
      </div>

      {/* Want to see my proof? */}
      <button
        type="button"
        className="folio-card"
        onClick={onOpenProofLibrary}
        style={{
          width: '100%',
          padding: 18,
          marginBottom: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'left',
          background: 'var(--accent-soft)',
          borderColor: 'var(--app-border-strong)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BookOpen size={20} />
          <div>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>Want to see my proof?</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--app-ink-secondary)' }}>
              Open the 3D proof library with original extracted LR21 papers and source provenance.
            </div>
          </div>
        </div>
        <ChevronRight size={18} />
      </button>

      {/* Owner-Only Admin Area (Visual Brief §7) */}
      <div className="folio-card" style={{ padding: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sliders size={17} />
            <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Owner Studio (Admin)</span>
          </div>
          {previewOwnerConfig && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#ffb84d' }}>
              PREVIEW MODE ACTIVE
            </span>
          )}
        </div>

        {!ownerUnlocked ? (
          <form onSubmit={handleUnlockOwner} style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <Lock size={15} style={{ color: 'var(--app-ink-muted)' }} />
            <input
              type="password"
              value={ownerPasscode}
              onChange={(e) => setOwnerPasscode(e.target.value)}
              placeholder="Owner passphrase (LEGEXZT)"
              aria-label="Owner passphrase"
              style={{
                padding: '8px 12px',
                borderRadius: 9,
                border: '1px solid var(--app-border)',
                background: 'var(--app-bg)',
                color: 'var(--app-ink)',
                fontSize: '0.85rem',
                flex: '1 1 200px',
              }}
            />
            <button type="submit" className="folio-btn-secondary" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
              Unlock Owner Controls
            </button>
            {passcodeError && (
              <span style={{ width: '100%', fontSize: '0.78rem', color: '#ff6b86' }}>{passcodeError}</span>
            )}
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.82rem' }}>
                <span>Default Theme (New Visitors)</span>
                <select
                  value={draftOwner.defaultTheme}
                  onChange={(e) =>
                    setDraftOwner((d) => ({ ...d, defaultTheme: e.target.value as ThemeName }))
                  }
                  style={{
                    padding: '8px 10px',
                    borderRadius: 8,
                    border: '1px solid var(--app-border)',
                    background: 'var(--app-bg)',
                    color: 'var(--app-ink)',
                  }}
                >
                  <option value="graphite">Graphite</option>
                  <option value="paper">Paper</option>
                  <option value="midnight">Midnight</option>
                </select>
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.82rem' }}>
                <span>Accent Color ({draftOwner.accentColor})</span>
                <input
                  type="color"
                  value={draftOwner.accentColor}
                  onChange={(e) => setDraftOwner((d) => ({ ...d, accentColor: e.target.value }))}
                  style={{ width: '100%', height: 36, borderRadius: 8, border: '1px solid var(--app-border)', background: 'transparent' }}
                />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.82rem' }}>
                <span>Rear-Light Strength ({draftOwner.rearLightStrength}%)</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={draftOwner.rearLightStrength}
                  onChange={(e) =>
                    setDraftOwner((d) => ({ ...d, rearLightStrength: Number(e.target.value) }))
                  }
                />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.82rem' }}>
                <span>Motion Intensity ({draftOwner.motionIntensity}%)</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={draftOwner.motionIntensity}
                  onChange={(e) =>
                    setDraftOwner((d) => ({ ...d, motionIntensity: Number(e.target.value) }))
                  }
                />
              </label>
            </div>

            {/* Artwork Replacement Controls */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
              <label className="folio-btn-secondary" style={{ fontSize: '0.82rem', justifyContent: 'flex-start' }}>
                <Upload size={15} />
                <span>Replace Hero Z Artwork</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('customHeroZUrl', e)}
                  style={{ display: 'none' }}
                />
              </label>

              <label className="folio-btn-secondary" style={{ fontSize: '0.82rem', justifyContent: 'flex-start' }}>
                <Upload size={15} />
                <span>Replace BEFA Cover Artwork</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('customBefaCoverUrl', e)}
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            {/* Individual Effect Toggles */}
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.84rem' }}>
              {(
                [
                  ['tiltEnabled', '3D Frame Tilt'],
                  ['reflectionEnabled', 'Z Specular Reflection'],
                  ['tickerEnabled', 'Live Prediction Ticker'],
                  ['paperLinesEnabled', 'Ruled Paper Lines'],
                ] as const
              ).map(([key, label]) => (
                <label key={key} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={draftOwner.effects[key]}
                    onChange={(e) =>
                      setDraftOwner((d) => ({
                        ...d,
                        effects: { ...d.effects, [key]: e.target.checked },
                      }))
                    }
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            {/* Preview / Publish / Restore Defaults */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 6 }}>
              <button
                type="button"
                className="folio-btn-secondary"
                onClick={() => {
                  onPreviewOwnerConfig(draftOwner);
                  setOwnerToast('Preview applied locally.');
                }}
              >
                <Eye size={15} />
                <span>Preview</span>
              </button>

              <button
                type="button"
                className="folio-btn-primary"
                onClick={() => {
                  onPublishOwnerConfig(draftOwner);
                  setOwnerToast('Published to site defaults.');
                }}
              >
                <Save size={15} />
                <span>Publish</span>
              </button>

              <button
                type="button"
                className="folio-btn-secondary"
                onClick={() => {
                  setDraftOwner(DEFAULT_OWNER_CONFIG);
                  onRestoreOwnerDefaults();
                  setOwnerToast('Defaults restored.');
                }}
              >
                <RotateCcw size={15} />
                <span>Restore Defaults</span>
              </button>

              {ownerToast && (
                <span style={{ alignSelf: 'center', fontSize: '0.8rem', color: 'var(--accent-glow)' }}>
                  {ownerToast}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
