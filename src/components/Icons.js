import React from 'react';

export const IconCode = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
  </svg>
);

export const IconGlobe = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

export const IconServer = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
    <line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>
  </svg>
);

export const IconTool = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

export const IconGitHub = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

export const IconLinkedIn = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export const IconMail = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

export const IconPhone = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1-1a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

export const IconSend = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

export const IconArrow = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);

export const IconStar = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

export const IconExternal = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

export const IconCalendar = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

export const IconCheck = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

export const IconLocation = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);

export const IconBriefcase = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
  </svg>
);

export const IconGradCap = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

export const IconBook = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

export const IconTrophy = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="8 21 12 17 16 21"/><line x1="12" y1="17" x2="12" y2="11"/>
    <path d="M7 4H4a2 2 0 0 0-2 2v2a4 4 0 0 0 4 4"/><path d="M17 4h3a2 2 0 0 1 2 2v2a4 4 0 0 1-4 4"/>
    <rect x="7" y="2" width="10" height="12" rx="1"/>
  </svg>
);

export const IconPlay = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);

// Tech SVG logos (inline, brand-colored)
export const LogoHTML = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <path fill="#E44D26" d="M5.902 27.201L3.655 2h24.69l-2.25 25.197L15.985 30z"/>
    <path fill="#F16529" d="M16 27.858l8.123-2.253 1.92-21.499H16z"/>
    <path fill="#EBEBEB" d="M16 13.407h-4.09l-.282-3.165H16V7.151H8.17l.074.83.759 8.517H16zm0 8.562l-.014.004-3.442-.929-.22-2.465H9.24l.433 4.852 6.321 1.758.006-.002z"/>
    <path fill="#fff" d="M15.989 13.407v3.091h3.806l-.358 4.009-3.448.93v3.213l6.325-1.755.046-.522.724-8.11.075-.856h-.89zm0-6.256v3.091h7.466l.062-.694.141-1.567.074-.83z"/>
  </svg>
);

export const LogoCSS = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <path fill="#1572B6" d="M5.902 27.201L3.656 2h24.688l-2.249 25.197L15.985 30z"/>
    <path fill="#33A9DC" d="M16 27.858l8.122-2.253 1.92-21.49H16z"/>
    <path fill="#fff" d="M16 13.191h4.09l.282-3.165H16V6.935H23.83l-.074.83-.759 8.517H16zM16 21.953l-.014.004-3.442-.93-.22-2.465H9.24l.433 4.853 6.321 1.758.006-.002z"/>
    <path fill="#EBEBEB" d="M15.989 13.191v3.091h-3.806l-.358 4.009 3.448.93v3.213l-6.325-1.755-.046-.522-.724-8.11-.075-.856h.89zm0-6.256v3.091H8.523l-.062-.694-.141-1.567-.074-.83z"/>
  </svg>
);

export const LogoJS = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <rect width="32" height="32" rx="3" fill="#F7DF1E"/>
    <path d="M20.809 23.875a2.866 2.866 0 0 0 2.6 1.6c1.09 0 1.787-.545 1.787-1.3 0-.9-.716-1.222-1.916-1.747l-.658-.282c-1.9-.809-3.16-1.822-3.16-3.964 0-1.973 1.5-3.476 3.853-3.476a3.889 3.889 0 0 1 3.742 2.107l-2.048 1.315a1.789 1.789 0 0 0-1.694-1.131 1.149 1.149 0 0 0-1.262 1.13c0 .792.488 1.113 1.617 1.601l.658.282c2.236.959 3.5 1.938 3.5 4.136 0 2.369-1.861 3.667-4.36 3.667a5.055 5.055 0 0 1-4.795-2.691zm-9.295.228c.439.779.837 1.439 1.788 1.439.912 0 1.487-.357 1.487-1.744v-9.428h2.507v9.459c0 2.873-1.683 4.178-4.142 4.178a4.307 4.307 0 0 1-4.159-2.562z"/>
  </svg>
);

export const LogoReact = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <circle cx="16" cy="16" r="3.2" fill="#61DAFB"/>
    <ellipse cx="16" cy="16" rx="14" ry="5.5" fill="none" stroke="#61DAFB" strokeWidth="1.5"/>
    <ellipse cx="16" cy="16" rx="14" ry="5.5" fill="none" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 16 16)"/>
    <ellipse cx="16" cy="16" rx="14" ry="5.5" fill="none" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 16 16)"/>
  </svg>
);

export const LogoNode = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <path fill="#83CD29" d="M16 2L2 10v12l14 8 14-8V10z" opacity=".9"/>
    <path fill="#404137" d="M16 2L2 10v12l14 8V2z" opacity=".1"/>
    <path fill="#fff" d="M16 6.5l-9 5.2v10.4l9 5.2 9-5.2V11.7z" opacity=".1"/>
    <text x="9" y="22" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="sans-serif">N</text>
  </svg>
);

export const LogoMongo = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <path fill="#589636" d="M16 3c-1.5 6-4 9-4 14a4 4 0 008 0c0-5-2.5-8-4-14z"/>
    <path fill="#6CAC48" d="M16 3c1.5 6 4 9 4 14a4 4 0 01-4 4V3z"/>
    <path fill="#C2D6B2" d="M16 28v-7"/>
  </svg>
);

export const LogoExpress = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <rect width="32" height="32" rx="4" fill="#303030"/>
    <text x="4" y="21" fill="#fff" fontSize="10" fontFamily="monospace" fontWeight="bold">Ex</text>
  </svg>
);

export const LogoRedis = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <path fill="#D82C20" d="M2 20.5l14 5.5 14-5.5-14-5.5z"/>
    <path fill="#A41E11" d="M2 20.5v3l14 5.5v-3z"/>
    <path fill="#A41E11" d="M30 20.5v3L16 29v-3z"/>
    <path fill="#D82C20" d="M2 15l14 5.5L30 15 16 9.5z"/>
    <path fill="#A41E11" d="M2 15v3l14 5.5v-3z"/>
    <path fill="#A41E11" d="M30 15v3L16 23.5v-3z"/>
    <path fill="#D82C20" d="M2 9.5L16 15l14-5.5L16 4z"/>
  </svg>
);

export const LogoRabbitMQ = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <rect width="32" height="32" rx="4" fill="#FF6600"/>
    <path fill="#fff" d="M21 9h-2V7h-6v2H11a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V11a2 2 0 00-2-2zm-5 10a3 3 0 110-6 3 3 0 010 6z"/>
    <circle cx="16" cy="16" r="1.5" fill="#FF6600"/>
  </svg>
);

export const LogoGit = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <path fill="#F05032" d="M30.24 14.83L17.17 1.76a2.6 2.6 0 00-3.67 0l-2.58 2.58 3.28 3.28a3.08 3.08 0 013.9 3.93l3.16 3.16a3.08 3.08 0 11-1.85 1.85l-2.95-2.95v7.77a3.08 3.08 0 11-2.53-.07V13.4a3.08 3.08 0 01-1.67-4.04L9 6.11 1.76 13.33a2.6 2.6 0 000 3.67l13.07 13.07a2.6 2.6 0 003.67 0l11.74-11.74a2.6 2.6 0 000-3.5z"/>
  </svg>
);

export const LogoLinux = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <circle cx="16" cy="16" r="14" fill="#FCC624"/>
    <text x="8" y="21" fill="#000" fontSize="12" fontFamily="sans-serif" fontWeight="bold">λ</text>
  </svg>
);

export const LogoVercel = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <path fill="#fff" d="M16 4L30 28H2z"/>
  </svg>
);

export const LogoPython = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <path fill="#3776AB" d="M16 2c-4 0-7 1-7 4v3h7v1H6C3 10 2 13 2 16s1 6 4 6h2v-4c0-3 2-4 5-4h6c3 0 5-1 5-4V6c0-3-2-4-5-4H16zm-1 3a1 1 0 110 2 1 1 0 010-2z"/>
    <path fill="#FFD43B" d="M22 12v4c0 3-2 4-5 4H11c-3 0-5 1-5 4v4c0 3 2 4 5 4h7c3 0 5-1 5-4v-3h-7v-1h10c3 0 4-2 4-5s-1-6-4-6h-4zm1 12a1 1 0 110 2 1 1 0 010-2z"/>
  </svg>
);

export const LogoBootstrap = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <rect width="32" height="32" rx="6" fill="#7952B3"/>
    <path fill="#fff" d="M8 8h9c3 0 5 1.5 5 4.5 0 2-1 3.5-3 4v.1c2.5.4 4 2 4 4.4C23 24 21 26 18 26H8V8zm4 7h4c1.5 0 2.5-.7 2.5-2.2s-1-2.3-2.5-2.3h-4v4.5zm0 7.5h4.5c2 0 3-1 3-2.7 0-1.6-1.1-2.6-3-2.6H12V22.5z"/>
  </svg>
);

export const LogoSQL = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <rect width="32" height="32" rx="4" fill="#00758F"/>
    <text x="4" y="21" fill="#fff" fontSize="10" fontFamily="monospace" fontWeight="bold">SQL</text>
  </svg>
);

export const LogoPostman = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <circle cx="16" cy="16" r="14" fill="#FF6C37"/>
    <text x="9" y="21" fill="#fff" fontSize="12" fontFamily="sans-serif" fontWeight="bold">P</text>
  </svg>
);

export const LogoDocker = () => (
  <svg viewBox="0 0 32 32" width="28" height="28">
    <rect width="32" height="32" rx="4" fill="#2496ED"/>
    <path fill="#fff" d="M25.8 13.5c-.3-.2-1-.5-2-.4-.2-1.1-.9-2-1.9-2.6l-.4-.2-.2.4c-.3.5-.4 1.3-.3 1.9.1.5.3 1 .7 1.3-.3.2-.9.4-1.6.4H4.5c-.1 1.2.1 2.5.8 3.6.7 1.1 1.8 1.9 3.1 2.3.6.1 1.2.2 1.8.2 1.7 0 3.2-.6 4.3-1.6.8.6 1.8.9 2.9.9h.8l.5-.1c.4-.1.7-.3.9-.6l.2-.4-.4-.2c-.6-.3-.9-.8-.9-1.4 0-.4.1-.7.3-1h.3c.9 0 1.7-.3 2.2-.8.3-.3.5-.6.6-1l.1-.4-.4-.1zm-11 3h-2v-2h2v2zm2.5 0h-2v-2h2v2zm2.5 0h-2v-2h2v2zm2.5 0h-2v-2h2v2zm-7.5-2.5h-2v-2h2v2zm2.5 0h-2v-2h2v2zm2.5 0h-2v-2h2v2zm-5-2.5h-2v-2h2v2zm2.5 0h-2v-2h2v2z"/>
  </svg>
);
