import React, { useId } from 'react';

export type TribalDividerVariant = 'celebration' | 'leaves' | 'checks' | 'diamonds';

interface TribalDividerProps {
  variant: TribalDividerVariant;
  className?: string;
}

/**
 * Reusable Odisha tribal heritage horizontal pattern divider backed by ../jagati/svg tiles.
 */
export const TribalDivider: React.FC<TribalDividerProps> = ({
  variant,
  className = '',
}) => (
  <div
    className={`jf-divider jf-${variant}${className ? ` ${className}` : ''}`}
    aria-hidden="true"
  />
);

/**
 * Subtle Odisha leaf-inspired tribal corner decoration for showcase photographs.
 */
export const TribalPhotoCorners: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className="absolute top-2.5 right-2.5 h-6 w-6 opacity-90 drop-shadow-xs"
    >
      <path d="M4 6H30V32" stroke="#FFFCF7" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M22 6Q16 14 26 20Q30 14 22 6Z" fill="#DF6519" fillOpacity="0.92" />
      <circle cx="14" cy="11" r="2" fill="#104F37" />
    </svg>
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className="absolute bottom-2.5 left-2.5 h-6 w-6 rotate-180 opacity-90 drop-shadow-xs"
    >
      <path d="M4 6H30V32" stroke="#FFFCF7" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M22 6Q16 14 26 20Q30 14 22 6Z" fill="#104F37" fillOpacity="0.92" />
      <circle cx="14" cy="11" r="2" fill="#DF6519" />
    </svg>
  </div>
);

/**
 * Faint leaf motif watermark tucked cleanly in the corner of donation cards.
 */
export const DonationLeafWatermark: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 120 72"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none opacity-[0.075] ${className}`}
  >
    <path d="M10 56C44 52 78 36 108 14" stroke="#0E4D35" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M42 48Q28 34 38 20Q52 28 42 48Z" stroke="#0E4D35" strokeWidth="1.8" fill="#0E4D35" fillOpacity="0.25" />
    <path d="M68 38Q54 22 66 10Q80 20 68 38Z" stroke="#DF6519" strokeWidth="1.8" fill="#DF6519" fillOpacity="0.25" />
    <path d="M90 25Q82 14 94 6Q102 16 90 25Z" stroke="#0B4F7A" strokeWidth="1.8" fill="#0B4F7A" fillOpacity="0.25" />
  </svg>
);

interface HorizontalWovenBorderProps {
  variant?: 'diamond' | 'pasapalli' | 'kumbha' | 'spire';
  className?: string;
}

/**
 * Refined horizontal geometric divider trims in JAGATI's triad palette
 * (Deep Green #0E4D35, Deep Blue #0B4F7A, Saffron #E06419) on crisp white.
 */
export const HorizontalWovenBorder: React.FC<HorizontalWovenBorderProps> = ({
  variant = 'diamond',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  if (variant === 'pasapalli') {
    const pid = `pasapalli-${uid}`;
    return (
      <div className={`w-full overflow-hidden border-y border-rule bg-surface transition-colors ${className}`} aria-hidden>
        <svg className="block w-full h-[10px]" preserveAspectRatio="none">
          <defs>
            <pattern id={pid} width="48" height="10" patternUnits="userSpaceOnUse">
              <rect width="48" height="10" fill="var(--color-surface)" />
              <rect x="2" y="2" width="3" height="3" fill="#0E4D35" />
              <rect x="8" y="2" width="3" height="3" fill="#0E4D35" />
              <rect x="5" y="5" width="3" height="3" fill="#E06419" />
              <rect x="18" y="2" width="3" height="3" fill="#0B4F7A" />
              <rect x="24" y="2" width="3" height="3" fill="#0B4F7A" />
              <rect x="21" y="5" width="3" height="3" fill="#0E4D35" />
              <rect x="34" y="2" width="3" height="3" fill="#E06419" />
              <rect x="40" y="2" width="3" height="3" fill="#E06419" />
              <rect x="37" y="5" width="3" height="3" fill="#0B4F7A" />
            </pattern>
          </defs>
          <rect width="100%" height="10" fill={`url(#${pid})`} />
        </svg>
      </div>
    );
  }

  if (variant === 'kumbha') {
    const kid = `kumbha-${uid}`;
    return (
      <div className={`w-full overflow-hidden border-y border-rule bg-surface transition-colors ${className}`} aria-hidden>
        <svg className="block w-full h-[10px]" preserveAspectRatio="none">
          <defs>
            <pattern id={kid} width="32" height="10" patternUnits="userSpaceOnUse">
              <rect width="32" height="10" fill="var(--color-surface)" />
              <polygon points="0,10 8,2 16,10" fill="#0E4D35" />
              <polygon points="16,10 24,2 32,10" fill="#0B4F7A" />
              <polygon points="6,10 8,6 10,10" fill="#E06419" />
              <polygon points="22,10 24,6 26,10" fill="var(--color-surface)" />
            </pattern>
          </defs>
          <rect width="100%" height="10" fill={`url(#${kid})`} />
        </svg>
      </div>
    );
  }

  if (variant === 'spire') {
    const sid = `spire-${uid}`;
    return (
      <div className={`w-full overflow-hidden bg-surface border-t border-rule transition-colors ${className}`} aria-hidden>
        <svg className="block w-full h-[22px]" preserveAspectRatio="none">
          <defs>
            <pattern id={sid} width="140" height="22" patternUnits="userSpaceOnUse">
              <rect width="140" height="22" fill="var(--color-surface)" />
              <rect x="0" y="19" width="140" height="3" fill="#0B4F7A" />
              <rect x="54" y="16" width="32" height="3" fill="#0E4D35" />
              <rect x="59" y="13" width="22" height="3" fill="#E06419" />
              <rect x="64" y="10" width="12" height="3" fill="#0B4F7A" />
              <rect x="69" y="3" width="2" height="7" fill="#0E4D35" />
              <polygon points="71,3 78,5 71,7" fill="#E06419" />
              <polygon points="22,19 26,13 30,19" fill="#0E4D35" />
              <polygon points="110,19 114,13 118,19" fill="#0E4D35" />
            </pattern>
          </defs>
          <rect width="100%" height="22" fill={`url(#${sid})`} />
        </svg>
      </div>
    );
  }

  const did = `diamond-${uid}`;
  return (
    <div className={`w-full overflow-hidden border-y border-rule bg-surface transition-colors ${className}`} aria-hidden>
      <svg className="block w-full h-[10px]" preserveAspectRatio="none">
        <defs>
          <pattern id={did} width="36" height="10" patternUnits="userSpaceOnUse">
            <rect width="36" height="10" fill="var(--color-surface)" />
            <polygon points="9,2 13,5 9,8 5,5" fill="#E06419" />
            <polygon points="27,2 31,5 27,8 23,5" fill="#0B4F7A" />
            <rect x="17" y="4" width="2" height="2" fill="#0E4D35" />
          </pattern>
        </defs>
        <rect width="100%" height="10" fill={`url(#${did})`} />
      </svg>
    </div>
  );
};

interface WovenMotifStampProps {
  motif?: 'fish' | 'star' | 'rosette' | 'spire';
  className?: string;
}

export const WovenMotifStamp: React.FC<WovenMotifStampProps> = ({
  motif = 'star',
  className = 'h-5 w-5',
}) => {
  if (motif === 'fish') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
        <polygon points="3,12 10,6 17,12 10,18" stroke="currentColor" strokeWidth="1.6" />
        <polygon points="17,12 22,7 22,17" fill="currentColor" />
        <rect x="7" y="11" width="2" height="2" fill="currentColor" />
      </svg>
    );
  }
  if (motif === 'rosette') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
        <polygon points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="10" width="4" height="4" fill="currentColor" />
      </svg>
    );
  }
  if (motif === 'spire') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
        <rect x="3" y="19" width="18" height="3" fill="currentColor" />
        <rect x="6" y="15" width="12" height="3" fill="currentColor" />
        <rect x="9" y="11" width="6" height="3" fill="currentColor" />
        <rect x="11" y="4" width="2" height="7" fill="currentColor" />
        <polygon points="13,4 19,6 13,8" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <polygon points="12,3 21,12 12,21 3,12" stroke="currentColor" strokeWidth="1.6" />
      <polygon points="12,7 17,12 12,17 7,12" fill="currentColor" />
    </svg>
  );
};
