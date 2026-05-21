/* global React */
const { useState, useRef, useEffect, useCallback, useMemo } = React;

// ===== Palette ===== //
const P = {
  // skin
  skin:      '#f4c4a0',
  skinShade: '#d39870',
  skinDark:  '#a0633e',
  // hair
  hair:      '#2a1a14',
  hairLite:  '#4a2e22',
  // face
  eye:       '#1a1a1a',
  eyeWhite:  '#ffffff',
  mouth:     '#9a3d2e',
  blush:     '#e58874',
  // underwear (boxers — red plaid)
  uBase:     '#e3e3e3',
  uShade:    '#b8b8b8',
  uBand:     '#3a2a1e',
  uPlaid:    '#c93b2f',
  uPlaidLt:  '#e87060',
  // misc
  outline:   '#1a0e08',
  shadow:    '#80553a',
};

/**
 * <Px /> — a single "pixel" rect. Used to compose pixel art.
 */
function Px({ x, y, w = 1, h = 1, c }) {
  if (!c) return null;
  return <rect x={x} y={y} width={w} height={h} fill={c} />;
}

/**
 * <PixelCanvas /> — fixed-size SVG that scales crisply.
 * Width/height are LOGICAL pixels (32×64 etc). The displayed size is set by CSS.
 */
function PixelCanvas({ w, h, scale, className = '', style = {}, children, onPointerDown, onClick }) {
  return (
    <svg
      className={`pixel ${className}`}
      viewBox={`0 0 ${w} ${h}`}
      width={w * scale}
      height={h * scale}
      style={style}
      onPointerDown={onPointerDown}
      onClick={onClick}
    >
      {children}
    </svg>
  );
}

/** Renders a string-based pixel map. Each char maps to a color via palette. */
function PixelMap({ data, palette, ox = 0, oy = 0 }) {
  const rows = useMemo(() => data.replace(/^\n+|\n+$/g, '').split('\n'), [data]);
  const rects = [];
  rows.forEach((row, y) => {
    let run = null;
    let runStart = 0;
    for (let x = 0; x <= row.length; x++) {
      const ch = x < row.length ? row[x] : null;
      const col = ch && palette[ch];
      if (col !== run) {
        if (run) rects.push(<rect key={`${y}-${runStart}`} x={ox + runStart} y={oy + y} width={x - runStart} height={1} fill={run} />);
        run = col || null;
        runStart = x;
      }
    }
  });
  return <g>{rects}</g>;
}

// Expose to other Babel scripts
Object.assign(window, { React, useState, useRef, useEffect, useCallback, useMemo, P, Px, PixelCanvas, PixelMap });
