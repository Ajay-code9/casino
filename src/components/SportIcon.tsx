import React, { useId } from 'react';
import type { SportId } from '../data/sports';

interface SportIconProps {
  sportId: SportId;
  className?: string;
}

export const SportIcon: React.FC<SportIconProps> = ({ sportId, className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');

  switch (sportId) {
    case 'home':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M3.2 10.7L11.3 3.6c.4-.35 1-.35 1.4 0l8.1 7.1c.48.42.18 1.2-.46 1.2H18.8v7.6c0 .83-.67 1.5-1.5 1.5h-3.6v-5.2c0-.55-.45-1-1-1h-1.4c-.55 0-1 .45-1 1V21H6.7c-.83 0-1.5-.67-1.5-1.5v-7.6H3.66c-.64 0-.94-.78-.46-1.2z"
            fill="currentColor"
          />
        </svg>
      );

    case 'aviator':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M2.5 19.5C7.2 18.8 11.4 16.5 15.2 12.8"
            stroke="#FF4D6D"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M21.8 5.2c.35-.4-.05-.95-.55-.78L8.4 9.1c-.45.16-.5.78-.08 1.02l3.85 2.15 2.05 4.45c.22.48.9.46 1.09-.03l1.45-3.7 4.08-1.92c.4-.19.56-.67.35-1.06l-.72-1.32 1.33-3.49z"
            fill="#EF233C"
          />
          <path d="M21.2 4.6L12.1 12.2l2.1 1.1L21.2 4.6z" fill="#FF8FA3" />
          <circle cx="19.5" cy="6.2" r="1.1" fill="#FFFFFF" />
        </svg>
      );

    case 'cricket': {
      const gradId = `crk-${uid}`;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#F87171" />
              <stop offset="50%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="9.5" fill={`url(#${gradId})`} stroke="#FCA5A5" strokeOpacity="0.35" strokeWidth="0.8" />
          <path
            d="M5.4 17.8C8.4 14.2 14.2 8.4 17.8 5.4"
            stroke="#FFF1F2"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M4.6 15.8C7.8 12.2 12.2 7.8 15.8 4.6"
            stroke="#FECDD3"
            strokeWidth="1"
            strokeDasharray="1.4 1.6"
            strokeLinecap="round"
          />
          <path
            d="M8.2 19.4C11.8 16.2 16.2 11.8 19.4 8.2"
            stroke="#FECDD3"
            strokeWidth="1"
            strokeDasharray="1.4 1.6"
            strokeLinecap="round"
          />
          <ellipse cx="8.6" cy="7.4" rx="2.1" ry="1.1" transform="rotate(-35 8.6 7.4)" fill="#FFFFFF" fillOpacity="0.35" />
        </svg>
      );
    }

    case 'football': {
      const gradId = `fb-${uid}`;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="9.5" fill={`url(#${gradId})`} stroke="#475569" strokeWidth="0.9" />
          <polygon points="12,8.1 15.6,10.7 14.2,15 9.8,15 8.4,10.7" fill="#1E293B" />
          <path d="M12 8.1V3.2M15.6 10.7l4.8-1.6M14.2 15l3.2 4.3M9.8 15l-3.2 4.3M8.4 10.7L3.6 9.1" stroke="#334155" strokeWidth="1.1" />
          <polygon points="12,2.5 14.4,4.2 12,5.1 9.6,4.2" fill="#1E293B" />
          <polygon points="21.1,9.3 19.5,11.8 18.8,9.1 20.1,7.5" fill="#1E293B" />
          <polygon points="2.9,9.3 4.5,11.8 5.2,9.1 3.9,7.5" fill="#1E293B" />
          <polygon points="17.8,19.4 15.1,19.8 16.4,17.8 18.4,17.5" fill="#1E293B" />
          <polygon points="6.2,19.4 8.9,19.8 7.6,17.8 5.6,17.5" fill="#1E293B" />
        </svg>
      );
    }

    case 'tennis': {
      const gradId = `tns-${uid}`;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ECFCCB" />
              <stop offset="40%" stopColor="#BEF264" />
              <stop offset="100%" stopColor="#65A30D" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="9.5" fill={`url(#${gradId})`} stroke="#4D7C0F" strokeWidth="0.7" />
          <path d="M6.2 4.6C9.8 8.3 9.8 15.7 6.2 19.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M17.8 4.6C14.2 8.3 14.2 15.7 17.8 19.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    }

    case 'sportsbook': {
      const gradId = `trp-${uid}`;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <path d="M7 5.5H4.2c-.4 0-.7.35-.65.75.4 3.4 2 5.45 4.45 5.95" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17 5.5h2.8c.4 0 .7.35.65.75-.4 3.4-2 5.45-4.45 5.95" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6.5 4h11v5.2c0 3.2-2.45 5.8-5.5 5.8s-5.5-2.6-5.5-5.8V4z" fill={`url(#${gradId})`} />
          <rect x="10.4" y="14.5" width="3.2" height="3.6" fill="#D97706" />
          <rect x="7.2" y="18" width="9.6" height="2.6" rx="1" fill="#FBBF24" />
          <path d="M12 6.4l.85 1.72 1.9.28-1.38 1.34.33 1.89L12 10.74l-1.7.89.33-1.89-1.38-1.34 1.9-.28L12 6.4z" fill="#FFFBEB" />
        </svg>
      );
    }

    case 'fantasy11': {
      const gradId = `f11-${uid}`;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.2L4.2 5.4v5.7c0 5.1 3.3 9.7 7.8 11.1 4.5-1.4 7.8-6 7.8-11.1V5.4L12 2.2z"
            fill={`url(#${gradId})`}
            stroke="#FEF9C3"
            strokeWidth="1.1"
          />
          <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fill="#450A0A"
            fontSize="9.5"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            11
          </text>
        </svg>
      );
    }

    case 'kabaddi': {
      const gradId = `kbd-${uid}`;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="9.6" fill={`url(#${gradId})`} fillOpacity="0.22" stroke="#FB923C" strokeWidth="1.5" />
          <circle cx="14.2" cy="6.8" r="2.1" fill="#FDE047" />
          <path
            d="M7.2 11.2l3.8-1.4 3.4 1.6 2.8-1.8M11 9.8l-1.4 4.4 3.6 1.4 1.8 3.6M9.6 14.2l-3.2 3.2"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    case 'politics':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3v2" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.2 9.5a4.8 4.8 0 019.6 0H7.2z" fill="#60A5FA" />
          <rect x="4" y="9.5" width="16" height="2" rx="0.6" fill="#E2E8F0" />
          <path d="M6.5 11.8v6.2M10.2 11.8v6.2M13.8 11.8v6.2M17.5 11.8v6.2" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="3" y="18.2" width="18" height="2.4" rx="0.8" fill="#94A3B8" />
        </svg>
      );

    case 'horse': {
      const gradId = `hrs-${uid}`;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <path
            d="M17.8 20.5H6.2c-.5 0-.8-.5-.6-.95l1.9-3.95c.4-.85.3-1.85-.25-2.6-.75-1.05-1-2.5-.55-4.05.75-2.55 3-4.6 5.65-5.15l.75-1.5c.25-.45.95-.35 1.05.15l.35 1.6c1.55.55 2.8 1.65 3.65 3.1l1.2 2.05c.35.6.15 1.4-.45 1.75l-1.35.8c-.65.38-1.45.2-1.9-.38l-.85-1.07c-.55-.7-1.65-.45-1.85.42-.22.95.12 1.95.88 2.55l2.75 2.18c.45.35.72.9.72 1.48v1.72c0 .47-.38.85-.85.85z"
            fill={`url(#${gradId})`}
          />
          <circle cx="15.2" cy="7.4" r="0.9" fill="#451A03" />
          <path d="M7.5 18.8h9" stroke="#FEF3C7" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    }

    case 'greyhound': {
      const gradId = `gry-${uid}`;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="2" y1="6" x2="22" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
          </defs>
          <path
            d="M21.4 9.2l-2.6-.8-1.4-1.4c-.3-.3-.8-.3-1.1 0l-1.5 1.6H9.8c-1.5 0-3 .6-4.1 1.6l-2.8 2.5c-.4.35-.25 1 .25 1.15l1.9.55-1.7 3.2c-.25.5.12 1.1.68 1.1h.9c.35 0 .67-.2.82-.52l1.85-3.9 2.4-.5 2.6.9 2.6 3.5c.25.33.68.46 1.06.32l.68-.25c.42-.16.58-.66.35-1.05l-2.1-3.55 2.65-2.1 2.7.5c.65.12 1.25-.45 1.1-1.1l-.2-.85c-.06-.3-.27-.55-.55-.65z"
            fill={`url(#${gradId})`}
          />
          <path d="M16.2 9.4h2.2" stroke="#EF4444" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    }

    case 'basketball': {
      const gradId = `bsk-${uid}`;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="45%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#9A3412" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="9.5" fill={`url(#${gradId})`} stroke="#7C2D12" strokeWidth="0.8" />
          <path d="M2.6 12h18.8M12 2.6v18.8" stroke="#431407" strokeWidth="1.25" />
          <path d="M5.4 5.2c3.5 3.7 3.5 9.9 0 13.6" stroke="#431407" strokeWidth="1.25" />
          <path d="M18.6 5.2c-3.5 3.7-3.5 9.9 0 13.6" stroke="#431407" strokeWidth="1.25" />
        </svg>
      );
    }

    case 'baseball': {
      const gradId = `bsb-${uid}`;
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="75%" stopColor="#F1F5F9" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="9.5" fill={`url(#${gradId})`} stroke="#94A3B8" strokeWidth="0.8" />
          <path d="M6.8 4.4c2.6 4.4 2.6 10.8 0 15.2" stroke="#DC2626" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2 1.6" />
          <path d="M17.2 4.4c-2.6 4.4-2.6 10.8 0 15.2" stroke="#DC2626" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2 1.6" />
        </svg>
      );
    }

    case 'table-tennis':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M14.2 14.2l4.8 4.8c.55.55.55 1.45 0 2-.55.55-1.45.55-2 0l-4.8-4.8"
            fill="#D97706"
            stroke="#FDE68A"
            strokeWidth="0.8"
          />
          <circle cx="10.2" cy="9.8" r="6.5" fill="#EF4444" stroke="#FCA5A5" strokeWidth="0.8" />
          <path d="M6.4 15.1l8.7-8.7" stroke="#991B1B" strokeWidth="1.2" strokeOpacity="0.45" />
          <circle cx="18.6" cy="6.2" r="2.6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.6" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#4B9D6B" />
        </svg>
      );
  }
};
