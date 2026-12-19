import React, { useId } from 'react';
import type { GameArtVariant } from '../data/games';

interface GameCoverArtworkProps {
  variant: GameArtVariant;
  title: string;
  accentHex: string;
}

/**
 * Bespoke, full-bleed 3:4 portrait game cover illustrations (viewBox 300x400).
 * Every single game variant renders a visually distinct commercial-style scene
 * with rich lighting, atmospheric backdrop, and detailed central subject artwork.
 * Also serves as a zero-broken-image fallback for raster covers.
 */
export const GameCoverArtwork: React.FC<GameCoverArtworkProps> = ({
  variant,
  title,
  accentHex,
}) => {
  const uid = useId().replace(/:/g, '');
  const g = (name: string) => `cov-${uid}-${name}`;

  const renderScene = () => {
    switch (variant) {
      case 'dice':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="35%" r="75%">
                <stop offset="0%" stopColor="#6D1032" />
                <stop offset="48%" stopColor="#2C0818" />
                <stop offset="100%" stopColor="#0D0308" />
              </radialGradient>
              <radialGradient id={g('glow')} cx="52%" cy="42%" r="48%">
                <stop offset="0%" stopColor="#FB7185" stopOpacity="0.6" />
                <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FB7185" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={g('die1')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF5D7A" />
                <stop offset="45%" stopColor="#E11D48" />
                <stop offset="100%" stopColor="#6D0820" />
              </linearGradient>
              <linearGradient id={g('die2')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#92400E" />
              </linearGradient>
              <filter id={g('bloom')} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('glow')})`} />
            {/* Dramatic casino spotlight beams */}
            <polygon points="150,155 0,0 75,0" fill="#FDA4AF" opacity="0.14" />
            <polygon points="150,155 225,0 300,0" fill="#FDE047" opacity="0.14" />
            {/* Glowing probability radar arc */}
            <circle cx="150" cy="175" r="118" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.12" />
            <path d="M40 245 A112 112 0 0 1 174 66" fill="none" stroke="#34D399" strokeWidth="10" strokeLinecap="round" filter={`url(#${g('bloom')})`} opacity="0.88" />
            <path d="M182 68 A112 112 0 0 1 260 245" fill="none" stroke="#FF2E5B" strokeWidth="10" strokeLinecap="round" filter={`url(#${g('bloom')})`} opacity="0.92" />
            {/* Felt floor ellipse shadow */}
            <ellipse cx="150" cy="284" rx="108" ry="22" fill="#000000" opacity="0.52" />
            {/* Tumbling luxury ruby acrylic die */}
            <g transform="translate(66 104) rotate(-18)">
              <rect x="6" y="8" width="98" height="98" rx="20" fill="#000" opacity="0.45" />
              <rect x="0" y="0" width="98" height="98" rx="20" fill={`url(#${g('die1')})`} stroke="#FECDD3" strokeWidth="2.5" />
              <path d="M14 14 Q48 4 84 14" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
              <circle cx="27" cy="27" r="8" fill="#FFF" />
              <circle cx="71" cy="27" r="8" fill="#FFF" />
              <circle cx="49" cy="49" r="8" fill="#FFF" />
              <circle cx="27" cy="71" r="8" fill="#FFF" />
              <circle cx="71" cy="71" r="8" fill="#FFF" />
            </g>
            {/* Tumbling brushed gold die */}
            <g transform="translate(148 158) rotate(16)">
              <rect x="6" y="8" width="92" height="92" rx="18" fill="#000" opacity="0.45" />
              <rect x="0" y="0" width="92" height="92" rx="18" fill={`url(#${g('die2')})`} stroke="#FEF9C3" strokeWidth="2.5" />
              <path d="M14 14 Q46 5 78 14" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
              <circle cx="25" cy="25" r="7.5" fill="#1C0E04" />
              <circle cx="67" cy="25" r="7.5" fill="#1C0E04" />
              <circle cx="25" cy="67" r="7.5" fill="#1C0E04" />
              <circle cx="67" cy="67" r="7.5" fill="#1C0E04" />
            </g>
            {/* Floating light sparks */}
            <circle cx="52" cy="84" r="3.5" fill="#FEF08A" filter={`url(#${g('bloom')})`} />
            <circle cx="252" cy="112" r="4.5" fill="#34D399" filter={`url(#${g('bloom')})`} />
            <circle cx="236" cy="256" r="3" fill="#FDA4AF" />
          </>
        );

      case 'limbo':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="38%" r="72%">
                <stop offset="0%" stopColor="#4C1D95" />
                <stop offset="52%" stopColor="#1E0845" />
                <stop offset="100%" stopColor="#090316" />
              </radialGradient>
              <radialGradient id={g('glow')} cx="50%" cy="44%" r="48%">
                <stop offset="0%" stopColor="#E879F9" stopOpacity="0.65" />
                <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#C084FC" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={g('blade')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#F43F5E" />
                <stop offset="100%" stopColor="#9333EA" />
              </linearGradient>
              <filter id={g('bloom')} x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('glow')})`} />
            {/* Cyber grid floor */}
            <g opacity="0.42" stroke="#38BDF8" strokeWidth="1.2">
              <line x1="0" y1="258" x2="300" y2="258" />
              <line x1="0" y1="286" x2="300" y2="286" />
              <line x1="0" y1="322" x2="300" y2="322" />
              <line x1="150" y1="258" x2="-10" y2="390" />
              <line x1="150" y1="258" x2="72" y2="390" />
              <line x1="150" y1="258" x2="228" y2="390" />
              <line x1="150" y1="258" x2="310" y2="390" />
            </g>
            {/* Glowing orbital target rings */}
            <ellipse cx="150" cy="182" rx="108" ry="34" fill="none" stroke="#38BDF8" strokeWidth="3.5" filter={`url(#${g('bloom')})`} opacity="0.78" />
            <ellipse cx="150" cy="144" rx="76" ry="22" fill="none" stroke="#F0ABFC" strokeWidth="3.5" filter={`url(#${g('bloom')})`} opacity="0.88" />
            <ellipse cx="150" cy="108" rx="46" ry="13" fill="none" stroke="#FDE047" strokeWidth="2.5" opacity="0.82" />
            {/* Supersonic plasma beam & dart */}
            <path d="M150 286 L150 62" stroke="#38BDF8" strokeWidth="16" strokeLinecap="round" filter={`url(#${g('bloom')})`} opacity="0.55" />
            <path d="M150 282 L150 66" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
            <polygon points="150,36 184,102 150,84 116,102" fill={`url(#${g('blade')})`} stroke="#FFFFFF" strokeWidth="2" filter={`url(#${g('bloom')})`} />
            {/* Radiant bokeh embers */}
            <circle cx="88" cy="104" r="3" fill="#38BDF8" filter={`url(#${g('bloom')})`} />
            <circle cx="218" cy="126" r="3.5" fill="#FDE047" filter={`url(#${g('bloom')})`} />
            <circle cx="68" cy="212" r="2.5" fill="#E879F9" />
            <circle cx="236" cy="204" r="2.5" fill="#38BDF8" />
          </>
        );

      case 'fortune-scratch':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="38%" r="72%">
                <stop offset="0%" stopColor="#B91C3C" />
                <stop offset="55%" stopColor="#5C071B" />
                <stop offset="100%" stopColor="#1D0208" />
              </radialGradient>
              <radialGradient id={g('lantern')} cx="50%" cy="42%" r="48%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={g('silk')} cx="38%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#FF5277" />
                <stop offset="55%" stopColor="#E11D48" />
                <stop offset="100%" stopColor="#7F0924" />
              </radialGradient>
              <filter id={g('bloom')} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('lantern')})`} />
            {/* Sunburst festival rays */}
            <g opacity="0.16" fill="#FEF08A">
              <polygon points="150,162 20,0 70,0" />
              <polygon points="150,162 230,0 280,0" />
              <polygon points="150,162 300,108 300,168" />
              <polygon points="150,162 0,108 0,168" />
            </g>
            {/* Ornate gold double frame */}
            <rect x="22" y="28" width="256" height="266" rx="16" fill="none" stroke="#FBBF24" strokeWidth="2.5" opacity="0.65" />
            <rect x="30" y="36" width="240" height="250" rx="12" fill="none" stroke="#FDE047" strokeWidth="1" opacity="0.45" />
            {/* Volumetric silk imperial lantern */}
            <line x1="150" y1="28" x2="150" y2="76" stroke="#FDE047" strokeWidth="4" />
            <ellipse cx="150" cy="162" rx="74" ry="82" fill={`url(#${g('silk')})`} stroke="#FBBF24" strokeWidth="4.5" filter={`url(#${g('bloom')})`} />
            <ellipse cx="150" cy="162" rx="44" ry="82" fill="none" stroke="#FEF08A" strokeWidth="2.2" opacity="0.85" />
            <ellipse cx="150" cy="162" rx="18" ry="82" fill="none" stroke="#FEF08A" strokeWidth="1.5" opacity="0.55" />
            <rect x="118" y="74" width="64" height="15" rx="5" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.5" />
            <rect x="118" y="236" width="64" height="15" rx="5" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.5" />
            {/* Golden tassel & coin */}
            <line x1="150" y1="251" x2="150" y2="286" stroke="#FBBF24" strokeWidth="4" />
            <circle cx="150" cy="162" r="27" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2.5" />
            <rect x="142" y="154" width="16" height="16" rx="2.5" fill="#9B102E" />
            {/* Floating gold bokeh sparkles */}
            <circle cx="64" cy="96" r="4" fill="#FEF08A" filter={`url(#${g('bloom')})`} />
            <circle cx="240" cy="108" r="3.5" fill="#FEF08A" filter={`url(#${g('bloom')})`} />
            <circle cx="58" cy="236" r="3" fill="#FDE047" />
            <circle cx="244" cy="224" r="4" fill="#FDE047" />
          </>
        );

      case 'lucky-coins':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="38%" r="72%">
                <stop offset="0%" stopColor="#168042" />
                <stop offset="55%" stopColor="#083B1F" />
                <stop offset="100%" stopColor="#03160B" />
              </radialGradient>
              <radialGradient id={g('halo')} cx="50%" cy="42%" r="48%">
                <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={g('coin')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF9C3" />
                <stop offset="40%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
              <filter id={g('bloom')} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('halo')})`} />
            {/* Radial clover glow rays */}
            <g opacity="0.16" fill="#4ADE80">
              <polygon points="150,150 0,30 0,100" />
              <polygon points="150,150 300,30 300,100" />
              <polygon points="150,150 95,0 140,0" />
              <polygon points="150,150 175,0 220,0" />
            </g>
            {/* Polished 3D gold horseshoe */}
            <path d="M84 102 A66 72 0 1 0 216 102" fill="none" stroke={`url(#${g('coin')})`} strokeWidth="24" strokeLinecap="round" filter={`url(#${g('bloom')})`} />
            <path d="M92 106 A58 64 0 1 0 208 106" fill="none" stroke="#FEF9C3" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
            {/* Center embossed ₹ coin */}
            <circle cx="150" cy="128" r="40" fill={`url(#${g('coin')})`} stroke="#FEF9C3" strokeWidth="3.5" />
            <circle cx="150" cy="128" r="29" fill="none" stroke="#92400E" strokeWidth="2.5" />
            <text x="150" y="141" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="34">₹</text>
            {/* Cascading coins */}
            <g transform="translate(86 218) rotate(-14)">
              <ellipse cx="0" cy="4" rx="28" ry="26" fill="#92400E" />
              <circle cx="0" cy="0" r="26" fill={`url(#${g('coin')})`} stroke="#FEF08A" strokeWidth="2.5" />
            </g>
            <g transform="translate(212 208) rotate(14)">
              <ellipse cx="0" cy="4" rx="30" ry="28" fill="#92400E" />
              <circle cx="0" cy="0" r="28" fill={`url(#${g('coin')})`} stroke="#FEF08A" strokeWidth="2.5" />
            </g>
            <circle cx="150" cy="248" r="24" fill={`url(#${g('coin')})`} stroke="#FEF08A" strokeWidth="2.5" />
            {/* Emerald sparkles */}
            <path d="M62 76 L67 88 L79 93 L67 98 L62 110 L57 98 L45 93 L57 88 Z" fill="#FEF08A" />
            <path d="M238 118 L242 127 L251 131 L242 135 L238 144 L234 135 L225 131 L234 127 Z" fill="#FFFFFF" />
          </>
        );

      case 'treasure-scratch':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="46%" r="72%">
                <stop offset="0%" stopColor="#7C3A10" />
                <stop offset="52%" stopColor="#331706" />
                <stop offset="100%" stopColor="#0E0602" />
              </radialGradient>
              <radialGradient id={g('beam')} cx="50%" cy="48%" r="48%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.88" />
                <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
              <filter id={g('bloom')} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('beam')})`} />
            {/* Radiant treasure rays erupting out of chest */}
            <polygon points="150,164 42,0 112,0" fill="#FEF08A" opacity="0.22" />
            <polygon points="150,164 188,0 258,0" fill="#FEF08A" opacity="0.22" />
            {/* Ornate brass chest lid */}
            <path d="M58 152 Q150 66 242 152 Z" fill="#5C280A" stroke="#FBBF24" strokeWidth="5" />
            <path d="M108 112 Q150 84 192 112" fill="none" stroke="#FEF08A" strokeWidth="3" opacity="0.65" />
            {/* Jewel & gold pile glowing inside */}
            <circle cx="106" cy="164" r="24" fill="#FACC15" filter={`url(#${g('bloom')})`} />
            <circle cx="150" cy="150" r="28" fill="#FEF08A" filter={`url(#${g('bloom')})`} />
            <circle cx="194" cy="164" r="24" fill="#F59E0B" />
            <polygon points="150,114 174,142 150,170 126,142" fill="#EF4444" stroke="#FECACA" strokeWidth="2.5" />
            <polygon points="150,114 162,142 150,170 138,142" fill="#FFFFFF" opacity="0.25" />
            <polygon points="98,144 114,160 98,176 82,160" fill="#10B981" stroke="#A7F3D0" strokeWidth="2" />
            <polygon points="202,144 218,160 202,176 186,160" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2" />
            {/* Chest wooden base with iron-gold straps */}
            <rect x="54" y="168" width="192" height="96" rx="12" fill="#3D1704" stroke="#F59E0B" strokeWidth="5" />
            <rect x="78" y="168" width="16" height="96" fill="#D97706" opacity="0.65" />
            <rect x="206" y="168" width="16" height="96" fill="#D97706" opacity="0.65" />
            <rect x="134" y="182" width="32" height="36" rx="6" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2" />
            <circle cx="150" cy="198" r="6" fill="#3D1704" />
          </>
        );

      case 'super-scratch':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="42%" r="72%">
                <stop offset="0%" stopColor="#1E40AF" />
                <stop offset="55%" stopColor="#1E1B4B" />
                <stop offset="100%" stopColor="#09081C" />
              </radialGradient>
              <linearGradient id={g('shield')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF3B5C" />
                <stop offset="55%" stopColor="#E11D48" />
                <stop offset="100%" stopColor="#881337" />
              </linearGradient>
              <filter id={g('bloom')} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            {/* Radial electric bursts */}
            <polygon
              points="150,42 180,104 248,92 206,152 258,204 192,216 184,282 150,228 116,282 108,216 42,204 94,152 52,92 120,104"
              fill="#38BDF8"
              opacity="0.28"
              filter={`url(#${g('bloom')})`}
            />
            <polygon
              points="150,62 174,112 228,104 194,152 234,196 182,206 176,260 150,218 124,260 118,206 66,196 106,152 72,104 126,112"
              fill="#FACC15"
              opacity="0.22"
            />
            {/* Glossy ruby superhero shield */}
            <polygon
              points="150,78 230,116 208,228 150,268 92,228 70,116"
              fill={`url(#${g('shield')})`}
              stroke="#FEF08A"
              strokeWidth="5"
              filter={`url(#${g('bloom')})`}
            />
            <polygon points="150,94 214,124 196,216 150,250 104,216 86,124" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.35" />
            {/* High-voltage golden lightning bolt */}
            <polygon points="168,102 112,184 148,184 132,248 192,160 154,160" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="2.5" filter={`url(#${g('bloom')})`} />
          </>
        );

      case 'royal-bingo':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="38%" r="72%">
                <stop offset="0%" stopColor="#9B1139" />
                <stop offset="52%" stopColor="#4A071B" />
                <stop offset="100%" stopColor="#160208" />
              </radialGradient>
              <radialGradient id={g('spot')} cx="50%" cy="42%" r="48%">
                <stop offset="0%" stopColor="#FDE047" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
              <filter id={g('bloom')} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('spot')})`} />
            {/* Velvet theater curtain beams */}
            <polygon points="150,152 0,0 85,0" fill="#FDE047" opacity="0.16" />
            <polygon points="150,152 215,0 300,0" fill="#FDE047" opacity="0.16" />
            {/* Royal brass cage */}
            <circle cx="150" cy="154" r="88" fill="#1F040C" stroke="#FACC15" strokeWidth="7" filter={`url(#${g('bloom')})`} />
            <ellipse cx="150" cy="154" rx="88" ry="28" fill="none" stroke="#FEF08A" strokeWidth="2.2" opacity="0.65" />
            <ellipse cx="150" cy="154" rx="36" ry="88" fill="none" stroke="#FEF08A" strokeWidth="2.2" opacity="0.65" />
            <path d="M82 224 L56 278 L244 278 L218 224" fill="none" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Shaded glossy bingo balls */}
            <circle cx="118" cy="176" r="22" fill="#EF4444" stroke="#FFF" strokeWidth="2.5" />
            <circle cx="166" cy="186" r="24" fill="#3B82F6" stroke="#FFF" strokeWidth="2.5" />
            <circle cx="186" cy="138" r="20" fill="#10B981" stroke="#FFF" strokeWidth="2.5" />
            <circle cx="136" cy="128" r="22" fill="#FACC15" stroke="#FFF" strokeWidth="2.5" />
            <circle cx="112" cy="168" r="6" fill="#FFFFFF" opacity="0.4" />
            <circle cx="158" cy="178" r="6" fill="#FFFFFF" opacity="0.4" />
            <text x="136" y="134" textAnchor="middle" fill="#111" fontWeight="900" fontSize="14">B12</text>
            <text x="166" y="192" textAnchor="middle" fill="#FFF" fontWeight="900" fontSize="14">G48</text>
          </>
        );

      case 'golden-keno':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="38%" r="72%">
                <stop offset="0%" stopColor="#854D0E" />
                <stop offset="52%" stopColor="#3B1D04" />
                <stop offset="100%" stopColor="#120701" />
              </radialGradient>
              <filter id={g('bloom')} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            {/* Gold cabinet frame */}
            <rect x="22" y="48" width="256" height="234" rx="16" fill="#160902" stroke="#FACC15" strokeWidth="4" filter={`url(#${g('bloom')})`} />
            <rect x="28" y="54" width="244" height="222" rx="12" fill="none" stroke="#FEF08A" strokeWidth="1.2" opacity="0.4" />
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const n = r * 4 + c + 21;
                const hit = [21, 26, 31, 36, 24].includes(n);
                return (
                  <g key={`${r}-${c}`} transform={`translate(${40 + c * 56}, ${68 + r * 50})`}>
                    <rect
                      width="46"
                      height="40"
                      rx="8"
                      fill={hit ? '#F59E0B' : '#2C1606'}
                      stroke={hit ? '#FEF9C3' : '#92400E'}
                      strokeWidth={hit ? '2.5' : '1.5'}
                      filter={hit ? `url(#${g('bloom')})` : undefined}
                    />
                    <text x="23" y="26" textAnchor="middle" fill={hit ? '#1C0D02' : '#FDE68A'} fontFamily="monospace" fontWeight="900" fontSize="16">
                      {n}
                    </text>
                  </g>
                );
              })
            )}
          </>
        );

      case 'bingo-fortune':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="38%" r="72%">
                <stop offset="0%" stopColor="#16A34A" />
                <stop offset="55%" stopColor="#073D1E" />
                <stop offset="100%" stopColor="#02140A" />
              </radialGradient>
              <filter id={g('bloom')} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            {/* Radiant diagonal winning card */}
            <rect x="36" y="48" width="228" height="236" rx="16" fill="#092414" stroke="#4ADE80" strokeWidth="4" filter={`url(#${g('bloom')})`} />
            <rect x="36" y="48" width="228" height="46" rx="16" fill="#16A34A" />
            <text x="150" y="79" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="22" letterSpacing="8">
              BINGO
            </text>
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => {
                const stamped = r === c;
                return (
                  <g key={`${r}-${c}`} transform={`translate(${56 + c * 64}, ${108 + r * 54})`}>
                    <rect width="54" height="44" rx="9" fill="#123821" stroke={stamped ? '#FACC15' : '#22C55E'} strokeWidth={stamped ? '2.5' : '1.5'} />
                    {stamped ? (
                      <>
                        <circle cx="27" cy="22" r="16" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2.5" filter={`url(#${g('bloom')})`} />
                        <text x="27" y="27" textAnchor="middle" fill="#1C1917" fontWeight="900" fontSize="14">★</text>
                      </>
                    ) : (
                      <text x="27" y="27" textAnchor="middle" fill="#BBF7D0" fontFamily="monospace" fontWeight="800" fontSize="16">
                        {r * 9 + c * 7 + 11}
                      </text>
                    )}
                  </g>
                );
              })
            )}
          </>
        );

      case 'lucky-number':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="40%" r="72%">
                <stop offset="0%" stopColor="#86198F" />
                <stop offset="55%" stopColor="#3B074D" />
                <stop offset="100%" stopColor="#120219" />
              </radialGradient>
              <filter id={g('bloom')} x="-35%" y="-35%" width="170%" height="170%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            {/* Crystal astro dial */}
            <circle cx="150" cy="170" r="102" fill="#1D0328" stroke="#E879F9" strokeWidth="5" filter={`url(#${g('bloom')})`} />
            <circle cx="150" cy="170" r="80" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeDasharray="10 7" />
            <circle cx="150" cy="170" r="62" fill="#3B074D" stroke="#F0ABFC" strokeWidth="1.5" opacity="0.7" />
            <text x="150" y="198" textAnchor="middle" fill="#FEF08A" fontFamily="sans-serif" fontWeight="900" fontSize="82" filter={`url(#${g('bloom')})`}>
              7
            </text>
            <circle cx="68" cy="88" r="18" fill="#38BDF8" stroke="#FFF" strokeWidth="2.5" />
            <text x="68" y="94" textAnchor="middle" fill="#FFF" fontWeight="900" fontSize="14">9</text>
            <circle cx="234" cy="102" r="18" fill="#34D399" stroke="#FFF" strokeWidth="2.5" />
            <text x="234" y="108" textAnchor="middle" fill="#052E16" fontWeight="900" fontSize="14">3</text>
            <circle cx="222" cy="246" r="16" fill="#FB7185" stroke="#FFF" strokeWidth="2.5" />
            <text x="222" y="251" textAnchor="middle" fill="#FFF" fontWeight="900" fontSize="13">5</text>
          </>
        );

      case 'mega-draw':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="38%" r="74%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="55%" stopColor="#1E3A8A" />
                <stop offset="100%" stopColor="#070E29" />
              </radialGradient>
              <filter id={g('bloom')} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            {/* Arena stadium spotlights */}
            <polygon points="0,0 82,0 165,244 115,244" fill="#60A5FA" opacity="0.28" />
            <polygon points="300,0 218,0 135,244 185,244" fill="#FACC15" opacity="0.28" />
            {/* Glowing arena lottery dome */}
            <circle cx="150" cy="166" r="84" fill="#172554" stroke="#FACC15" strokeWidth="6" filter={`url(#${g('bloom')})`} />
            <circle cx="150" cy="166" r="70" fill="none" stroke="#93C5FD" strokeWidth="2" opacity="0.45" />
            <circle cx="116" cy="152" r="25" fill="#F43F5E" stroke="#FFF" strokeWidth="2.5" />
            <circle cx="178" cy="142" r="27" fill="#FACC15" stroke="#FFF" strokeWidth="2.5" />
            <circle cx="152" cy="194" r="30" fill="#10B981" stroke="#FFF" strokeWidth="3" />
            <circle cx="144" cy="184" r="8" fill="#FFFFFF" opacity="0.4" />
            <text x="152" y="203" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="24">88</text>
          </>
        );

      case 'astro-ascent':
        return (
          <>
            <defs>
              <linearGradient id={g('bg')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#12052E" />
                <stop offset="55%" stopColor="#4C1D95" />
                <stop offset="100%" stopColor="#090318" />
              </linearGradient>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <circle cx="62" cy="86" r="32" fill="#7C3AED" opacity="0.7" />
            <ellipse cx="62" cy="86" rx="54" ry="12" fill="none" stroke="#DDD6FE" strokeWidth="3" transform="rotate(-18 62 86)" />
            <path d="M24 282 Q145 256 226 106" fill="none" stroke="#C084FC" strokeWidth="6" strokeLinecap="round" />
            <g transform="translate(226 106) rotate(32)">
              <path d="M0 -34 C14 -14 14 14 10 26 L-10 26 C-14 14 -14 -14 0 -34 Z" fill="#F8FAFC" stroke="#C084FC" strokeWidth="2" />
              <circle cx="0" cy="-6" r="6" fill="#38BDF8" />
              <polygon points="-6,26 0,48 6,26" fill="#FACC15" />
            </g>
          </>
        );

      case 'rocket-x':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="50%" cy="46%" r="74%">
                <stop offset="0%" stopColor="#9A3412" />
                <stop offset="52%" stopColor="#3D1206" />
                <stop offset="100%" stopColor="#0F0402" />
              </radialGradient>
              <linearGradient id={g('hull')} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
              <filter id={g('bloom')} x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            {/* Voluminous launch flame exhaust plume */}
            <polygon points="150,194 42,354 258,354" fill="#EA580C" opacity="0.45" filter={`url(#${g('bloom')})`} />
            <polygon points="150,200 84,336 216,336" fill="#FB923C" opacity="0.65" filter={`url(#${g('bloom')})`} />
            <polygon points="150,206 116,320 184,320" fill="#FEF08A" opacity="0.88" />
            {/* Radar rings behind rocket */}
            <circle cx="150" cy="144" r="96" fill="none" stroke="#FB923C" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.38" />
            {/* Heavy metallic booster rocket */}
            <g transform="translate(150 144)">
              <path d="M0 -78 C28 -38 30 14 24 66 L-24 66 C-30 14 -28 -38 0 -78 Z" fill={`url(#${g('hull')})`} stroke="#FB923C" strokeWidth="3.5" />
              <rect x="-24" y="-12" width="48" height="16" fill="#EA580C" />
              <polygon points="-24,18 -48,68 -22,58" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1.5" />
              <polygon points="24,18 48,68 22,58" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1.5" />
              <text x="0" y="38" textAnchor="middle" fill="#DC2626" fontWeight="900" fontSize="28">X</text>
            </g>
            {/* Glowing embers */}
            <circle cx="72" cy="240" r="3" fill="#FEF08A" filter={`url(#${g('bloom')})`} />
            <circle cx="228" cy="228" r="4" fill="#FB923C" filter={`url(#${g('bloom')})`} />
          </>
        );

      case 'skyward':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="55%" cy="35%" r="74%">
                <stop offset="0%" stopColor="#0D9488" />
                <stop offset="52%" stopColor="#073D3B" />
                <stop offset="100%" stopColor="#031616" />
              </radialGradient>
              <filter id={g('bloom')} x="-35%" y="-35%" width="170%" height="170%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            {/* Twilight clouds & atmospheric sun */}
            <circle cx="226" cy="92" r="56" fill="#5EEAD4" opacity="0.22" filter={`url(#${g('bloom')})`} />
            <ellipse cx="76" cy="238" rx="74" ry="22" fill="#99F6E4" opacity="0.22" />
            <ellipse cx="228" cy="206" rx="68" ry="18" fill="#5EEAD4" opacity="0.22" />
            {/* Glowing flight arc */}
            <path d="M18 280 Q142 232 240 88" fill="none" stroke="#5EEAD4" strokeWidth="9" strokeLinecap="round" filter={`url(#${g('bloom')})`} />
            <path d="M18 280 Q142 232 240 88" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M18 280 Q142 232 240 88 L240 280 Z" fill="#14B8A6" opacity="0.26" />
            {/* Supersonic delta glider */}
            <g transform="translate(230 92) rotate(-32)">
              <polygon points="40,0 -30,-24 -14,0 -30,24" fill="#FFFFFF" stroke="#2DD4BF" strokeWidth="2.5" filter={`url(#${g('bloom')})`} />
              <polygon points="12,0 -20,-11 -11,0 -20,11" fill="#0D9488" />
            </g>
          </>
        );

      case 'crash-x':
        return (
          <>
            <defs>
              <radialGradient id={g('bg')} cx="55%" cy="38%" r="74%">
                <stop offset="0%" stopColor="#881337" />
                <stop offset="52%" stopColor="#3B0712" />
                <stop offset="100%" stopColor="#0E0205" />
              </radialGradient>
              <filter id={g('bloom')} x="-35%" y="-35%" width="170%" height="170%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            {/* Precision radar crosshairs matching Aviator */}
            <circle cx="150" cy="176" r="105" fill="none" stroke="#FB7185" strokeWidth="1.2" opacity="0.28" />
            <circle cx="150" cy="176" r="68" fill="none" stroke="#FB7185" strokeWidth="1" strokeDasharray="5 5" opacity="0.32" />
            {[80, 140, 200, 260].map((y) => (
              <line key={y} x1="20" y1={y} x2="280" y2={y} stroke="#F43F5E" strokeWidth="1" opacity="0.24" />
            ))}
            {/* Blazing crimson telemetry arc */}
            <path d="M20 278 Q158 266 244 76" fill="none" stroke="#FF2A54" strokeWidth="10" strokeLinecap="round" filter={`url(#${g('bloom')})`} />
            <path d="M20 278 Q158 266 244 76" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M20 278 Q158 266 244 76 L244 278 Z" fill="#E11D48" opacity="0.38" />
            <polygon points="260,54 216,90 238,94 246,116" fill="#FFFFFF" stroke="#FF2A54" strokeWidth="2.5" filter={`url(#${g('bloom')})`} />
            <text x="108" y="168" fill="#FFFFFF" fontFamily="monospace" fontWeight="900" fontSize="48" filter={`url(#${g('bloom')})`}>
              X
            </text>
          </>
        );

      case 'speed-auto-roulette':
        return (
          <>
            <defs>
              <linearGradient id={g('bg')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1B060D" />
                <stop offset="52%" stopColor="#580D22" />
                <stop offset="100%" stopColor="#0E0408" />
              </linearGradient>
              <radialGradient id={g('glow')} cx="50%" cy="44%" r="52%">
                <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('glow')})`} />
            {/* Turbo motion arcs */}
            <path d="M40 120 A118 118 0 0 1 258 112" fill="none" stroke="#FB7185" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
            <path d="M52 246 A114 114 0 0 0 248 242" fill="none" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
            {/* Precision chrome & crimson auto wheel */}
            <circle cx="150" cy="172" r="90" fill="#18181B" stroke="#E4E4E7" strokeWidth="6" />
            <circle cx="150" cy="172" r="74" fill="#27272A" stroke="#F43F5E" strokeWidth="10" strokeDasharray="16 14" />
            <circle cx="150" cy="172" r="54" fill="#111114" stroke="#FBBF24" strokeWidth="3" />
            {/* Zero emerald pocket highlight */}
            <polygon points="150,98 160,118 140,118" fill="#10B981" />
            {/* Central chrome turret */}
            <circle cx="150" cy="172" r="20" fill="#F4F4F5" stroke="#A1A1AA" strokeWidth="3" />
            <line x1="150" y1="138" x2="150" y2="206" stroke="#E4E4E7" strokeWidth="4" strokeLinecap="round" />
            <line x1="116" y1="172" x2="184" y2="172" stroke="#E4E4E7" strokeWidth="4" strokeLinecap="round" />
            {/* Speed ball streak */}
            <circle cx="212" cy="144" r="7" fill="#FFFFFF" />
            <path d="M196 122 Q212 130 212 144" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          </>
        );

      case 'ruleta-del-sol':
        return (
          <>
            <defs>
              <linearGradient id={g('bg')} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B1504" />
                <stop offset="50%" stopColor="#8C370A" />
                <stop offset="100%" stopColor="#1B0A02" />
              </linearGradient>
              <radialGradient id={g('sun')} cx="50%" cy="42%" r="55%">
                <stop offset="0%" stopColor="#FDE047" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('sun')})`} />
            {/* Golden sunbeams */}
            <g opacity="0.22" fill="#FDE047">
              <polygon points="150,168 90,0 135,0" />
              <polygon points="150,168 165,0 210,0" />
              <polygon points="150,168 300,72 300,130" />
              <polygon points="150,168 0,72 0,130" />
              <polygon points="150,168 300,210 300,260" />
              <polygon points="150,168 0,210 0,260" />
            </g>
            {/* Gilded Mediterranean roulette wheel */}
            <circle cx="150" cy="172" r="88" fill="#451A03" stroke="#FBBF24" strokeWidth="7" />
            <circle cx="150" cy="172" r="70" fill="#7C2D12" stroke="#DC2626" strokeWidth="11" strokeDasharray="15 15" />
            <circle cx="150" cy="172" r="50" fill="#291205" stroke="#FEF08A" strokeWidth="2.5" />
            {/* Radiant sun emblem center */}
            <circle cx="150" cy="172" r="24" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3" />
            <circle cx="150" cy="172" r="10" fill="#FEF9C3" />
            {/* Decorative gold chips at foreground */}
            <ellipse cx="80" cy="264" rx="26" ry="10" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
            <ellipse cx="222" cy="266" rx="24" ry="9" fill="#DC2626" stroke="#FCA5A5" strokeWidth="2" />
          </>
        );

      case 'teen-patti-3-card':
        return (
          <>
            <defs>
              <linearGradient id={g('bg')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#240540" />
                <stop offset="52%" stopColor="#581C87" />
                <stop offset="100%" stopColor="#120321" />
              </linearGradient>
              <radialGradient id={g('halo')} cx="50%" cy="44%" r="52%">
                <stop offset="0%" stopColor="#E879F9" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('halo')})`} />
            {/* Ornate arch border */}
            <path d="M36 290 L36 124 Q150 38 264 124 L264 290" fill="none" stroke="#FBBF24" strokeWidth="2.5" opacity="0.55" />
            {/* Fanned 3-card Trail of Aces */}
            <g transform="translate(86 122) rotate(-18)">
              <rect x="0" y="0" width="76" height="114" rx="9" fill="#FFFDF7" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="12" y="26" fill="#DC2626" fontWeight="900" fontSize="20">A</text>
              <text x="38" y="72" textAnchor="middle" fill="#DC2626" fontSize="34">♥</text>
            </g>
            <g transform="translate(114 106)">
              <rect x="0" y="0" width="76" height="114" rx="9" fill="#FFFFFF" stroke="#FACC15" strokeWidth="3" />
              <text x="12" y="26" fill="#111827" fontWeight="900" fontSize="20">A</text>
              <text x="38" y="72" textAnchor="middle" fill="#111827" fontSize="36">♠</text>
            </g>
            <g transform="translate(154 114) rotate(18)">
              <rect x="0" y="0" width="76" height="114" rx="9" fill="#FFFDF7" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="12" y="26" fill="#DC2626" fontWeight="900" fontSize="20">A</text>
              <text x="38" y="72" textAnchor="middle" fill="#DC2626" fontSize="34">♦</text>
            </g>
            {/* Gold & violet casino chips */}
            <circle cx="88" cy="252" r="24" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3" strokeDasharray="8 5" />
            <circle cx="212" cy="254" r="22" fill="#9333EA" stroke="#F5D0FE" strokeWidth="3" strokeDasharray="8 5" />
          </>
        );

      case 'one-day-teen-patti':
        return (
          <>
            <defs>
              <linearGradient id={g('bg')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#042419" />
                <stop offset="55%" stopColor="#0F5C41" />
                <stop offset="100%" stopColor="#03160F" />
              </linearGradient>
              <radialGradient id={g('felt')} cx="50%" cy="46%" r="54%">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('felt')})`} />
            {/* Table felt gold trim arc */}
            <ellipse cx="150" cy="260" rx="140" ry="72" fill="none" stroke="#FBBF24" strokeWidth="3" opacity="0.55" />
            {/* Player A & Player B split cards */}
            <g transform="translate(54 114) rotate(-10)">
              <rect x="0" y="0" width="78" height="114" rx="9" fill="#FFFFFF" stroke="#34D399" strokeWidth="2.5" />
              <text x="12" y="26" fill="#111827" fontWeight="900" fontSize="20">K</text>
              <text x="39" y="74" textAnchor="middle" fill="#111827" fontSize="34">♣</text>
            </g>
            <g transform="translate(172 106) rotate(12)">
              <rect x="0" y="0" width="78" height="114" rx="9" fill="#FFFFFF" stroke="#FBBF24" strokeWidth="2.5" />
              <text x="12" y="26" fill="#DC2626" fontWeight="900" fontSize="20">Q</text>
              <text x="39" y="74" textAnchor="middle" fill="#DC2626" fontSize="34">♥</text>
            </g>
            {/* Central crown crest */}
            <circle cx="150" cy="222" r="28" fill="#14532D" stroke="#FACC15" strokeWidth="3.5" />
            <polygon points="134,230 139,212 150,221 161,212 166,230" fill="#FDE047" />
          </>
        );

      // Vector fallbacks matching the game cover artwork
      default:
        return (
          <>
            <defs>
              <linearGradient id={g('bg')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1B1C20" />
                <stop offset="55%" stopColor="#2A2B32" />
                <stop offset="100%" stopColor="#121316" />
              </linearGradient>
              <radialGradient id={g('glow')} cx="50%" cy="40%" r="55%">
                <stop offset="0%" stopColor={accentHex} stopOpacity="0.55" />
                <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="300" height="400" fill={`url(#${g('bg')})`} />
            <rect width="300" height="400" fill={`url(#${g('glow')})`} />
            <circle cx="150" cy="166" r="68" fill="none" stroke={accentHex} strokeWidth="4" opacity="0.7" />
            <polygon points="150,112 194,166 150,220 106,166" fill={accentHex} opacity="0.35" stroke="#FFFFFF" strokeWidth="2.5" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 300 400"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full block select-none"
      role="img"
      aria-label={`${title} artwork`}
    >
      {renderScene()}
    </svg>
  );
};
