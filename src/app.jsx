/* global React, ReactDOM, Character, SCENES, CATEGORIES, ITEMS, ITEMS_BY_ID, P, PixelCanvas */
const { useState, useEffect, useRef, useCallback, useMemo } = React;

// ---------- Tiny visual atoms ----------
function LogoSVG() {
  return (
    <svg className="logo-svg pixel" viewBox="0 0 16 16" width={28} height={28}>
      <rect x={7} y={2} width={2} height={1} fill="#ffd84a" />
      <rect x={6} y={3} width={1} height={1} fill="#ffd84a" />
      <rect x={9} y={3} width={1} height={1} fill="#ffd84a" />
      <rect x={6} y={4} width={4} height={1} fill="#ffd84a" />
      <rect x={7} y={5} width={2} height={2} fill="#ffd84a" />
      <rect x={8} y={6} width={1} height={2} fill="#ffd84a" />
      <rect x={2} y={9} width={12} height={3} fill="#ffd84a" />
      <rect x={1} y={9} width={1} height={1} fill="#ffd84a" />
      <rect x={14} y={9} width={1} height={1} fill="#ffd84a" />
    </svg>
  );
}

// Per-category thumbnail crops — trims the empty 32×64 area down to where each
// item type actually renders, so thumbnails fill the slot instead of floating.
const THUMB_VIEWBOX = {
  tops:      '8 36 48 48',
  outerwear: '8 36 48 60',
  bottoms:   '12 64 40 60',
  shoes:     '12 102 40 26',
  hat:       '8 0 48 24',
  accessory: '0 0 64 128',
};

function BtnIcon({ kind }) {
  const common = { width: 14, height: 14, viewBox: '0 0 14 14', className: 'pixel ico' };
  if (kind === 'dice') return (
    <svg {...common}>
      <rect x={1} y={1} width={12} height={12} fill="#fff" />
      <rect x={1} y={1} width={12} height={1} fill="#3a2a1e" />
      <rect x={1} y={12} width={12} height={1} fill="#3a2a1e" />
      <rect x={1} y={1} width={1} height={12} fill="#3a2a1e" />
      <rect x={12} y={1} width={1} height={12} fill="#3a2a1e" />
      <rect x={3} y={3} width={2} height={2} fill="#3a2a1e" />
      <rect x={9} y={3} width={2} height={2} fill="#3a2a1e" />
      <rect x={6} y={6} width={2} height={2} fill="#3a2a1e" />
      <rect x={3} y={9} width={2} height={2} fill="#3a2a1e" />
      <rect x={9} y={9} width={2} height={2} fill="#3a2a1e" />
    </svg>
  );
  if (kind === 'strip') return (
    <svg {...common}>
      <rect x={4} y={2} width={6} height={2} fill="#fff" />
      <rect x={2} y={4} width={10} height={4} fill="#fff" />
      <rect x={3} y={5} width={8} height={2} fill="#c93b2f" />
      <rect x={5} y={9} width={4} height={4} fill="#fff" />
    </svg>
  );
  if (kind === 'cam') return (
    <svg {...common}>
      <rect x={1} y={4} width={12} height={8} fill="#3a2a1e" />
      <rect x={4} y={2} width={4}  height={2} fill="#3a2a1e" />
      <rect x={9} y={5} width={1}  height={1} fill="#fff" />
      <rect x={4} y={6} width={4}  height={4} fill="#c93b2f" />
      <rect x={5} y={7} width={2}  height={2} fill="#fff" />
    </svg>
  );
  return null;
}

// ---------- App ----------
function App() {
  const [worn, setWorn] = useState({});
  const [activeCat, setActiveCat] = useState('tops');
  const [scene, setScene] = useState('concert'); // start on stage — he's a rapper
  const [toast, setToast] = useState(null);
  const [bouncing, setBouncing] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const stageRef = useRef(null);
  const characterRef = useRef(null);

  const currentItems = ITEMS[activeCat] || [];

  // toast
  const flash = useCallback((msg) => setToast({ msg, t: Date.now() }), []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1900);
    return () => clearTimeout(t);
  }, [toast]);

  const bounce = () => {
    setBouncing(true);
    setTimeout(() => setBouncing(false), 600);
  };

  const toggleWear = (catId, itemId) => {
    setWorn((w) => {
      const next = { ...w };
      if (next[catId] === itemId) delete next[catId];
      else next[catId] = itemId;
      return next;
    });
    bounce();
  };

  const stripAll = () => { setWorn({}); flash('전부 벗기기 완료!'); bounce(); };

  const randomize = () => {
    const next = {};
    CATEGORIES.forEach(({ id }) => {
      const pool = ITEMS[id] || [];
      if (pool.length && Math.random() < 0.75) {
        next[id] = pool[Math.floor(Math.random() * pool.length)].id;
      }
    });
    setWorn(next);
    flash('랜덤 코디!');
    bounce();
  };

  // ---------- screenshot ----------
  // Mobile-safe: pure nested SVG (no foreignObject — iOS Safari taints canvas on it),
  // PNG via toBlob, and an open-in-new-tab fallback for iOS where <a download> is ignored.
  const screenshot = () => {
    if (!stageRef.current) return;
    const stageEl = stageRef.current.querySelector('.stage-canvas');
    if (!stageEl) return;

    const rect = stageEl.getBoundingClientRect();
    const W = Math.max(1, Math.round(rect.width));
    const H = Math.max(1, Math.round(rect.height));

    const bgSvg = stageEl.querySelector('.stage-bg svg');
    const charSvg = stageEl.querySelector('.character-stand svg');
    if (!bgSvg || !charSvg) return;

    const charRect = charSvg.getBoundingClientRect();
    const charX = charRect.left - rect.left;
    const charY = charRect.top - rect.top;
    const charW = charRect.width;
    const charH = charRect.height;

    const bgVB = bgSvg.getAttribute('viewBox') || `0 0 ${W} ${H}`;
    const bgInner = bgSvg.innerHTML;
    const charInner = charSvg.innerHTML;

    // Match on-screen scene behaviour (xMidYMid slice). Character uses meet.
    const composite =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges">` +
        `<svg x="0" y="0" width="${W}" height="${H}" viewBox="${bgVB}" preserveAspectRatio="xMidYMid slice">${bgInner}</svg>` +
        `<svg x="${charX}" y="${charY}" width="${charW}" height="${charH}" viewBox="0 0 64 128" preserveAspectRatio="xMidYMid meet">${charInner}</svg>` +
      `</svg>`;

    const svgBlob = new Blob([composite], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    const finalize = (pngUrl) => {
      const filename = `taegy-${Date.now()}.png`;
      if (isIOS) {
        // iOS Safari ignores <a download>. Open the PNG in a new tab so the user can
        // long-press → "사진에 추가" / "이미지 저장".
        const win = window.open(pngUrl, '_blank');
        if (!win) {
          // Popup blocked — navigate current tab as last resort.
          window.location.href = pngUrl;
        }
        flash('스크린샷! 길게 눌러 저장');
      } else {
        const a = document.createElement('a');
        a.download = filename;
        a.href = pngUrl;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        flash('스크린샷 저장!');
      }
      setTimeout(() => URL.revokeObjectURL(pngUrl), 10000);
    };

    img.onload = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = document.createElement('canvas');
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.scale(dpr, dpr);
      ctx.drawImage(img, 0, 0, W, H);
      URL.revokeObjectURL(url);
      if (canvas.toBlob) {
        canvas.toBlob((blob) => {
          if (!blob) { flash('스크린샷 실패'); return; }
          finalize(URL.createObjectURL(blob));
        }, 'image/png');
      } else {
        finalize(canvas.toDataURL('image/png'));
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      flash('스크린샷 실패');
    };
    img.src = url;
  };

  // ---------- DnD ----------
  const onItemDragStart = (cat, id) => (e) => {
    e.dataTransfer.setData('text/plain', `${cat}|${id}`);
    e.dataTransfer.effectAllowed = 'copy';
  };
  const onStageDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const onStageDragLeave = () => setDragOver(false);
  const onStageDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const payload = e.dataTransfer.getData('text/plain');
    if (payload && payload.includes('|')) {
      const [cat, id] = payload.split('|');
      toggleWear(cat, id);
    }
  };

  // ---------- keyboard ----------
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      const k = e.key.toLowerCase();
      if (k === 'r') { e.preventDefault(); randomize(); }
      if (k === 'n') { e.preventDefault(); stripAll(); }
      if (k === 's') { e.preventDefault(); screenshot(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const wornCount = Object.keys(worn).length;
  const totalCats = CATEGORIES.length;
  const SceneComp = (SCENES.find((s) => s.id === scene) || SCENES[0]).comp;
  const currentSceneName = (SCENES.find((s) => s.id === scene) || SCENES[0]).name;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <LogoSVG />
          <h1>TAEGY</h1>
          <span className="sub">옷입히기 // gwangsung.co</span>
        </div>
        <div className="topbtns">
          <button className="btn primary" onClick={randomize} title="랜덤 코디 (R)">
            <BtnIcon kind="dice" />RANDOM
          </button>
          <button className="btn danger" onClick={stripAll} title="전부 벗기기 (N)">
            <BtnIcon kind="strip" />NUDE
          </button>
          <button className="btn" onClick={screenshot} title="스크린샷 (S)">
            <BtnIcon kind="cam" />SHOT
          </button>
        </div>
      </header>

      <main className="main">
        {/* Stage */}
        <section className="window stage-wrap">
          <div className="window-title">
            <span className="dots">
              <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
            </span>
            STAGE.EXE — {currentSceneName}
          </div>
          <div className="stage-body" ref={stageRef}>
            <div
              className={`stage-canvas ${dragOver ? 'drag-target' : ''}`}
              onDragOver={onStageDragOver}
              onDragLeave={onStageDragLeave}
              onDrop={onStageDrop}
            >
              <div className="stage-bg">
                <SceneComp />
              </div>
              <div
                className={`character-stand ${bouncing ? 'bouncing' : ''} ${dragOver ? 'dropzone-active' : ''}`}
                ref={characterRef}
              >
                <Character scale={8} worn={worn} hair="black" />
              </div>
              {dragOver && <div className="drop-hint">여기에 놓아 입히기</div>}
            </div>
          </div>
          <div className="bg-row">
            {SCENES.map((s) => {
              const Comp = s.comp;
              return (
                <button
                  key={s.id}
                  className={`bg-thumb ${scene === s.id ? 'active' : ''}`}
                  onClick={() => setScene(s.id)}
                  title={s.name}
                >
                  <Comp />
                  <span className="label">{s.name}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Wardrobe */}
        <section className="window wardrobe">
          <div className="window-title">
            <span className="dots">
              <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
            </span>
            WARDROBE.EXE
          </div>
          <div className="wardrobe-body">
            <div className="outfit-status">
              <span>OUTFIT</span>
              <div className="meter">
                {CATEGORIES.map((c) => (
                  <span key={c.id} className={`pip ${worn[c.id] ? 'on' : ''}`} />
                ))}
              </div>
              <span>{wornCount}/{totalCats}</span>
            </div>
            <div className="cat-tabs">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  className={`cat-tab ${activeCat === c.id ? 'active' : ''}`}
                  onClick={() => setActiveCat(c.id)}
                  title={c.name}
                >
                  <span className="tab-ico">{c.ico}</span>
                  {c.short}
                </button>
              ))}
            </div>
            <div className="item-grid">
              {currentItems.length === 0 ? (
                <div className="empty-slot">
                  <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 14, marginBottom: 10, color: '#3a2a1e' }}>
                    [ COMING SOON ]
                  </div>
                  <div style={{ fontSize: 18 }}>
                    {CATEGORIES.find(c => c.id === activeCat).name} 아이템이 곧 추가됩니다.
                  </div>
                </div>
              ) : (
                currentItems.map((it) => (
                  <button
                    key={it.id}
                    className={`item-slot ${worn[activeCat] === it.id ? 'worn' : ''}`}
                    onClick={() => toggleWear(activeCat, it.id)}
                    title={it.name}
                    draggable
                    onDragStart={onItemDragStart(activeCat, it.id)}
                  >
                    <svg
                      className="pixel item-thumb-svg"
                      viewBox={THUMB_VIEWBOX[activeCat] || '0 0 32 64'}
                      preserveAspectRatio="xMidYMid meet"
                      style={{ shapeRendering: 'crispEdges' }}
                    >
                      {it.under && it.under()}
                      {it.over && it.over()}
                    </svg>
                    <span className="item-name">{it.name}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </section>
      </main>

      <div className="footer">PRESS [R] RANDOM · [N] NUDE · [S] SHOT · gwangsung.co © 2026</div>

      {toast && <div className="toast">{toast.msg}</div>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
