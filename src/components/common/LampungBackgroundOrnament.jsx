import React from 'react';

/**
 * LampungBackgroundOrnament
 * Provides an authentic, understated architectural Tapis texture backdrop.
 * Replaces loud, rotated cartoon SVG graphics with a subtle, museum-grade
 * geometric woven motif (opacity 3-4%) that provides tactile cultural warmth
 * without obstructing typography or layout readability.
 */
const LampungBackgroundOrnament = () => {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden'
      }}
    >
      {/* Micro-Tapis Geometric Lattice Texture (Parchment Weave) */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          opacity: 0.035
        }}
      >
        <defs>
          <pattern
            id="heritageTapisGrid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            {/* Traditional Diamond (Sasab) Weave Grid */}
            <path
              d="M 24,0 L 48,24 L 24,48 L 0,24 Z"
              fill="none"
              stroke="#181512"
              strokeWidth="0.75"
            />
            <path
              d="M 24,8 L 40,24 L 24,40 L 8,24 Z"
              fill="none"
              stroke="#c88d27"
              strokeWidth="0.5"
            />
            <circle cx="24" cy="24" r="1.5" fill="#842029" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#heritageTapisGrid)" />
      </svg>

      {/* Subtle Top Cultural Watermark Medallion (Very Low Opacity) */}
      <div
        style={{
          position: 'absolute',
          top: '-120px',
          right: '-120px',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200, 141, 39, 0.04) 0%, rgba(200, 141, 39, 0) 70%)',
          pointerEvents: 'none'
        }}
      />
    </div>
  );
};

export default LampungBackgroundOrnament;
