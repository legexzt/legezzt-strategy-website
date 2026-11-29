import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, LogOut, Settings, Trash2, User } from 'lucide-react';

interface ProfileMenuProps {
  studentName: string;
  variant: 'sidebar' | 'mobile';
  onOpenSettings: () => void;
  onDisconnect: () => void;
  onRemoveProfile: () => void;
}

export const ProfileMenu: React.FC<ProfileMenuProps> = ({
  studentName,
  variant,
  onOpenSettings,
  onDisconnect,
  onRemoveProfile,
}) => {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const openViaKeyboardRef = useRef(false);

  const displayName = studentName.trim() || 'Guest';

  useEffect(() => {
    if (!open) return;

    if (openViaKeyboardRef.current) {
      openViaKeyboardRef.current = false;
      window.requestAnimationFrame(() => {
        itemRefs.current[0]?.focus();
      });
    }

    const handlePointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      openViaKeyboardRef.current = true;
      if (e.key === 'ArrowDown' && !open) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === 'ArrowDown' && open) {
        e.preventDefault();
        itemRefs.current[0]?.focus();
      }
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = itemRefs.current.filter((el): el is HTMLButtonElement => Boolean(el));
    if (items.length === 0) return;

    const currentIdx = items.indexOf(document.activeElement as HTMLButtonElement);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(currentIdx + 1) % items.length].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(currentIdx - 1 + items.length) % items.length].focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      items[0].focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      items[items.length - 1].focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`profile-menu-root profile-menu-root--${variant}`}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`profile-menu-trigger profile-menu-trigger--${variant}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Profile menu for ${displayName}`}
        onKeyDown={handleTriggerKeyDown}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="profile-menu-avatar" aria-hidden="true">
          <User size={14} />
        </span>
        <span className="profile-menu-trigger-text">
          <span className="profile-menu-trigger-name">{displayName}</span>
          {variant === 'sidebar' && (
            <span className="profile-menu-trigger-sub">Profile &amp; session</span>
          )}
        </span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`profile-menu-chevron${open ? ' is-open' : ''}`}
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Profile options"
          className={`profile-menu-popover profile-menu-popover--${variant}`}
          onKeyDown={handleMenuKeyDown}
        >
          <div className="profile-menu-header">
            <div className="profile-menu-header-label">Local profile</div>
            <div className="profile-menu-header-name">{displayName}</div>
            <div className="profile-menu-header-note">Saved on this browser</div>
          </div>

          <div className="profile-menu-divider" role="separator" />

          <button
            ref={(el) => {
              itemRefs.current[0] = el;
            }}
            type="button"
            role="menuitem"
            className="profile-menu-item"
            onClick={() => {
              setOpen(false);
              onOpenSettings();
            }}
          >
            <Settings size={15} aria-hidden="true" />
            <span>Profile &amp; display settings</span>
          </button>

          <button
            ref={(el) => {
              itemRefs.current[1] = el;
            }}
            type="button"
            role="menuitem"
            className="profile-menu-item"
            onClick={() => {
              setOpen(false);
              onDisconnect();
            }}
          >
            <LogOut size={15} aria-hidden="true" />
            <span>Disconnect (keep name)</span>
          </button>

          <button
            ref={(el) => {
              itemRefs.current[2] = el;
            }}
            type="button"
            role="menuitem"
            className="profile-menu-item profile-menu-item--danger"
            onClick={() => {
              setOpen(false);
              onRemoveProfile();
            }}
          >
            <Trash2 size={15} aria-hidden="true" />
            <span>Remove profile</span>
          </button>
        </div>
      )}
    </div>
  );
};
