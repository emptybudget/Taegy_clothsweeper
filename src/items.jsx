/* global React */
/**
 * Items render in the character's 64×128 grid as TWO passes:
 *   under()  → drawn before arms (covers torso/legs/feet — natural anatomy)
 *   over()   → drawn after arms (sleeves on deltoid, hats, glasses, chains)
 *
 * Layer order:
 *   back-body → bottoms.under → shoes.under → tops.under → outerwear.under
 *   → arms → tops.over → outerwear.over → accessory.over → hat.over
 *
 * Anchors: shoulders y=42, waist y=66, knee y=104, feet y=120.
 * Most items (other than the 6 currently exported) are still defined as
 * helpers — re-enable them in the export arrays as you redesign each one.
 */

const CATEGORIES = [
  { id: 'tops',      name: '상의',   ico: '👕', short: 'TOP' },
  { id: 'bottoms',   name: '하의',   ico: '👖', short: 'BTM' },
  { id: 'shoes',     name: '신발',   ico: '👟', short: 'SHO' },
  { id: 'outerwear', name: '아우터', ico: '🧥', short: 'OUT' },
  { id: 'hat',       name: '모자',   ico: '🎩', short: 'HAT' },
  { id: 'accessory', name: '소품',   ico: '🕶️', short: 'ACC' },
];

const DARK = '#1a0e08';

// ============================================================
// SLEEVE PIECES (over-arm layer)
// ============================================================

const ShortSleeves = (b, s) => (
  <g>
    {/* LEFT — simple 3x3 over deltoid, with edge depth */}
    <rect x={14}  y={42} width={6} height={6} fill={b} />
    <rect x={14}  y={42} width={2} height={6} fill={s} />
    <rect x={18}  y={42} width={2} height={6} fill={s} />
    <rect x={14}  y={46} width={6} height={2} fill={s} opacity="0.55" />

    {/* RIGHT — simple 3x3 over deltoid */}
    <rect x={44} y={42} width={6} height={6} fill={b} />
    <rect x={44} y={42} width={2} height={6} fill={s} />
    <rect x={48} y={42} width={2} height={6} fill={s} />
    <rect x={44} y={46} width={6} height={2} fill={s} opacity="0.55" />
  </g>
);

const CapSleeves = (b, s) => (
  <g>
    <rect x={14}  y={42} width={6} height={4} fill={b} />
    <rect x={44} y={42} width={6} height={4} fill={b} />
    <rect x={14}  y={42} width={2} height={4} fill={s} />
    <rect x={18}  y={42} width={2} height={4} fill={s} />
    <rect x={44} y={42} width={2} height={4} fill={s} />
    <rect x={48} y={42} width={2} height={4} fill={s} />
    <rect x={14}  y={44} width={6} height={2} fill={s} opacity="0.5" />
    <rect x={44} y={44} width={6} height={2} fill={s} opacity="0.5" />
  </g>
);

const TankStraps = (b, s) => (
  <g>
    <rect x={22} y={42} width={4} height={2} fill={b} />
    <rect x={38} y={42} width={4} height={2} fill={b} />
    <rect x={24} y={42} width={2} height={2} fill={s} />
    <rect x={40} y={42} width={2} height={2} fill={s} />
  </g>
);

// Long sleeve LEFT — follows akimbo path with proper outer/inner edges
const LongSleeveLeft = (b, s) => (
  <g>
    {/* body segments */}
    <rect x={14}  y={42} width={6} height={6} fill={b} />
    <rect x={12}  y={48} width={6} height={6} fill={b} />
    <rect x={10}  y={54} width={6} height={4} fill={b} />
    <rect x={8}  y={56} width={4} height={4} fill={b} />
    <rect x={10}  y={58} width={6} height={4} fill={b} />
    <rect x={12}  y={62} width={6} height={2} fill={b} />
    {/* outer-edge shading (follows shoulder → elbow tip) */}
    <rect x={14}  y={42} width={2} height={6} fill={s} />
    <rect x={12}  y={48} width={2} height={6} fill={s} />
    <rect x={10}  y={54} width={2} height={4} fill={s} />
    <rect x={8}  y={56} width={2} height={4} fill={s} />
    {/* inner-edge shading (body-side) */}
    <rect x={18}  y={42} width={2} height={6} fill={s} />
    <rect x={16}  y={48} width={2} height={6} fill={s} />
    <rect x={14}  y={54} width={2} height={4} fill={s} />
    {/* cuff at wrist */}
    <rect x={14}  y={64} width={4} height={2} fill={s} />
  </g>
);

// Long sleeve RIGHT — straight tube with shading
const LongSleeveRight = (b, s) => (
  <g>
    <rect x={44} y={42} width={6} height={38} fill={b} />
    <rect x={44} y={42} width={2} height={38} fill={s} />
    <rect x={48} y={42} width={2} height={38} fill={s} />
    <rect x={44} y={42} width={6} height={2} fill={s} />
    {/* cuff */}
    <rect x={44} y={76} width={6} height={4} fill={s} />
  </g>
);

const LongSleeves = (b, s) => (
  <g>
    {LongSleeveLeft(b, s)}
    {LongSleeveRight(b, s)}
  </g>
);

// ============================================================
// TOP BODIES (under-arm layer)
// ============================================================

/** Standard rectangular torso fill, cols 9-22 rows 21-38 (18 rows = mid-hip length). */
const TorsoBody = (b, s, neck = DARK) => (
  <g>
    {/* main body */}
    <rect x={18}  y={42} width={28} height={36} fill={b} />
    {/* side shading */}
    <rect x={18}  y={42} width={2}  height={36} fill={s} />
    <rect x={44} y={42} width={2}  height={36} fill={s} />
    {/* subtle chest shading curve */}
    <rect x={18}  y={52} width={28} height={2}  fill={s} opacity="0.3" />
    {/* hem */}
    <rect x={18}  y={76} width={28} height={2} fill={s} />
    {/* neckline rib + dark hole */}
    <rect x={28} y={42} width={8} height={4} fill={neck} />
    <rect x={28} y={46} width={8} height={2} fill={s} />
  </g>
);

const TShirt = (b, s, n = DARK) => ({
  under: () => TorsoBody(b, s, n),
  over:  () => ShortSleeves(b, s),
});

const StripedTee = (b, s, stripe, n = DARK) => ({
  under: () => (
    <g>
      {TorsoBody(b, s, n)}
      {/* horizontal stripes */}
      <rect x={18}  y={48} width={28} height={2} fill={stripe} />
      <rect x={18}  y={54} width={28} height={2} fill={stripe} />
      <rect x={18}  y={60} width={28} height={2} fill={stripe} />
      <rect x={18}  y={66} width={28} height={2} fill={stripe} />
      <rect x={18}  y={72} width={28} height={2} fill={stripe} />
    </g>
  ),
  over: () => (
    <g>
      {ShortSleeves(b, s)}
      <rect x={14}  y={44} width={6} height={2} fill={stripe} />
      <rect x={44} y={44} width={6} height={2} fill={stripe} />
    </g>
  ),
});

const GraphicTee = (b, s, glyph, n = DARK) => ({
  under: () => (
    <g>
      {TorsoBody(b, s, n)}
      {/* big "T" logo */}
      <rect x={26} y={56} width={12} height={2} fill={glyph} />
      <rect x={30} y={56} width={4} height={12} fill={glyph} />
    </g>
  ),
  over: () => ShortSleeves(b, s),
});

const TankTop = (b, s) => ({
  under: () => (
    <g>
      {/* narrower body — exposes shoulders */}
      <rect x={22} y={44} width={20} height={34} fill={b} />
      <rect x={22} y={44} width={2}  height={34} fill={s} />
      <rect x={40} y={44} width={2}  height={34} fill={s} />
      <rect x={22} y={76} width={20} height={2}  fill={s} />
      {/* deep neck V */}
      <rect x={28} y={44} width={8} height={2} fill={s} />
      <rect x={30} y={46} width={4} height={2} fill={s} opacity="0.5" />
    </g>
  ),
  over: () => TankStraps(b, s),
});

const MuscleTee = (b, s) => ({
  under: () => (
    <g>
      <rect x={18}  y={44} width={28} height={34} fill={b} />
      <rect x={18}  y={44} width={2}  height={34} fill={s} />
      <rect x={44} y={44} width={2}  height={34} fill={s} />
      <rect x={18}  y={76} width={28} height={2}  fill={s} />
      <rect x={28} y={44} width={8} height={2} fill={s} />
    </g>
  ),
  over: () => CapSleeves(b, s),
});

const Polo = (b, s, collar) => ({
  under: () => (
    <g>
      {TorsoBody(b, s, collar)}
      {/* placket */}
      <rect x={30} y={46} width={4} height={12} fill={s} />
      <rect x={32} y={48} width={2} height={2} fill="#ffd84a" />
      <rect x={32} y={54} width={2} height={2} fill="#ffd84a" />
      {/* collar flaps */}
      <rect x={26} y={42} width={4} height={4} fill={collar} />
      <rect x={34} y={42} width={4} height={4} fill={collar} />
      <rect x={26} y={44} width={2} height={2} fill={s} />
      <rect x={36} y={44} width={2} height={2} fill={s} />
    </g>
  ),
  over: () => ShortSleeves(b, s),
});

const ButtonUp = (b, s, btn = '#fff', n = DARK) => ({
  under: () => (
    <g>
      <rect x={18}  y={42} width={28} height={36} fill={b} />
      <rect x={18}  y={42} width={2}  height={36} fill={s} />
      <rect x={44} y={42} width={2}  height={36} fill={s} />
      <rect x={18}  y={76} width={28} height={2} fill={s} />
      {/* collar */}
      <rect x={26} y={40} width={12} height={4} fill={b} />
      <rect x={26} y={40} width={2} height={4} fill={s} />
      <rect x={36} y={40} width={2} height={4} fill={s} />
      <rect x={28} y={40} width={8} height={2} fill={s} />
      {/* placket */}
      <rect x={30} y={44} width={4} height={32} fill={s} />
      {/* buttons */}
      <rect x={32} y={48} width={2} height={2} fill={btn} />
      <rect x={32} y={56} width={2} height={2} fill={btn} />
      <rect x={32} y={64} width={2} height={2} fill={btn} />
      <rect x={32} y={72} width={2} height={2} fill={btn} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const PlaidShirt = (b, s, a) => {
  const base = ButtonUp(b, s);
  return {
    under: () => (
      <g>
        {base.under()}
        <rect x={18}  y={50} width={28} height={2} fill={a} opacity="0.7" />
        <rect x={18}  y={58} width={28} height={2} fill={a} opacity="0.7" />
        <rect x={18}  y={66} width={28} height={2} fill={a} opacity="0.7" />
        <rect x={24} y={42} width={2}  height={34} fill={a} opacity="0.6" />
        <rect x={38} y={42} width={2}  height={34} fill={a} opacity="0.6" />
        {/* re-assert placket */}
        <rect x={30} y={44} width={4} height={32} fill={s} />
        <rect x={32} y={48} width={2} height={2} fill="#fff" />
        <rect x={32} y={56} width={2} height={2} fill="#fff" />
        <rect x={32} y={64} width={2} height={2} fill="#fff" />
      </g>
    ),
    over: () => (
      <g>
        {LongSleeves(b, s)}
        {/* plaid lines on sleeves */}
        <rect x={44} y={50} width={6} height={2} fill={a} opacity="0.6" />
        <rect x={44} y={64} width={6} height={2} fill={a} opacity="0.6" />
      </g>
    ),
  };
};

const Hoodie = (b, s, draw = '#fff') => ({
  under: () => (
    <g>
      {/* hood collar fold */}
      <rect x={20} y={38} width={24} height={6} fill={b} />
      <rect x={20} y={38} width={2}  height={6} fill={s} />
      <rect x={42} y={38} width={2}  height={6} fill={s} />
      <rect x={28} y={40} width={8}  height={4} fill={s} />
      {/* body */}
      <rect x={18}  y={42} width={28} height={36} fill={b} />
      <rect x={18}  y={42} width={2}  height={36} fill={s} />
      <rect x={44} y={42} width={2}  height={36} fill={s} />
      <rect x={18}  y={76} width={28} height={2} fill={s} />
      {/* kangaroo pocket */}
      <rect x={22} y={58} width={20} height={10} fill={s} opacity="0.45" />
      <rect x={22} y={58} width={20} height={2} fill={s} />
      <rect x={22} y={62} width={2}  height={6} fill={s} />
      <rect x={40} y={62} width={2}  height={6} fill={s} />
      <rect x={22} y={66} width={20} height={2} fill={s} />
      {/* drawstrings */}
      <rect x={28} y={44} width={2} height={8} fill={draw} />
      <rect x={34} y={44} width={2} height={8} fill={draw} />
      <rect x={28} y={52} width={2} height={2} fill={draw} />
      <rect x={34} y={52} width={2} height={2} fill={draw} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const TOPS = [
  { id:'t-white', name:'흰 티', category:'tops', ...TShirt('#f0f0f0','#b8b8b8') },
];

// ============================================================
// BOTTOMS (under layer only — pants/shorts)
// ============================================================

const PantsBody = (b, s, accent) => (
  <g>
    {/* waistband */}
    <rect x={16}  y={66} width={32} height={4} fill={b} />
    <rect x={16}  y={66} width={32} height={2} fill={s} />
    {/* belt loops */}
    <rect x={20} y={66} width={2} height={4} fill={s} />
    <rect x={30} y={66} width={2} height={4} fill={s} />
    <rect x={32} y={66} width={2} height={4} fill={s} />
    <rect x={42} y={66} width={2} height={4} fill={s} />
    {/* hip */}
    <rect x={16}  y={70} width={32} height={18} fill={b} />
    <rect x={16}  y={70} width={2}  height={18} fill={s} />
    <rect x={46} y={70} width={2}  height={18} fill={s} />
    {/* pockets */}
    <rect x={20} y={72} width={4} height={8} fill={s} opacity="0.55" />
    <rect x={40} y={72} width={4} height={8} fill={s} opacity="0.55" />
    {/* center seam */}
    <rect x={30} y={70} width={2} height={18} fill={s} />
    <rect x={32} y={70} width={2} height={18} fill={s} />
    {/* legs (+ inseam fill so thigh gap doesn't bleed through) */}
    <rect x={20} y={88} width={10} height={32} fill={b} />
    <rect x={34} y={88} width={10} height={32} fill={b} />
    <rect x={30} y={88} width={4}  height={32} fill={s} />
    <rect x={20} y={88} width={2} height={32} fill={s} />
    <rect x={28} y={88} width={2} height={32} fill={s} />
    <rect x={34} y={88} width={2} height={32} fill={s} />
    <rect x={42} y={88} width={2} height={32} fill={s} />
    {/* hem cuff */}
    <rect x={20} y={118} width={10} height={2} fill={s} />
    <rect x={34} y={118} width={10} height={2} fill={s} />
    <rect x={30} y={118} width={4}  height={2} fill={s} />
    {accent && (
      <g>
        <rect x={22} y={72} width={2} height={8} fill={accent} />
        <rect x={44} y={72} width={2} height={8} fill={accent} />
        <rect x={22} y={74} width={2} height={2} fill={accent} />
        <rect x={44} y={74} width={2} height={2} fill={accent} />
      </g>
    )}
  </g>
);

const Jeans = (b, s) => ({
  under: () => (
    <g>
      {PantsBody(b, s, '#ffd84a')}
      {/* fade highlights */}
      <rect x={22} y={100} width={6} height={2} fill="#fff" opacity="0.18" />
      <rect x={36} y={100} width={6} height={2} fill="#fff" opacity="0.18" />
      {/* knee distress */}
      <rect x={24} y={102} width={4} height={2} fill={s} />
      <rect x={38} y={102} width={4} height={2} fill={s} />
    </g>
  ),
});

const Joggers = (b, s, accent) => ({
  under: () => (
    <g>
      {/* elastic waistband */}
      <rect x={16} y={66} width={32} height={6} fill={b} />
      <rect x={16} y={66} width={32} height={2} fill={s} />
      <rect x={16} y={70} width={32} height={2} fill={s} />
      {/* drawstring */}
      <rect x={28} y={68} width={8} height={2} fill={accent || '#fff'} />
      <rect x={28} y={70} width={2} height={4} fill={accent || '#fff'} />
      <rect x={34} y={70} width={2} height={4} fill={accent || '#fff'} />
      {/* hip */}
      <rect x={16}  y={72} width={32} height={16} fill={b} />
      <rect x={16}  y={72} width={2}  height={16} fill={s} />
      <rect x={46} y={72} width={2}  height={16} fill={s} />
      <rect x={30} y={72} width={2} height={16} fill={s} opacity="0.5" />
      <rect x={32} y={72} width={2} height={16} fill={s} opacity="0.5" />
      {/* legs */}
      <rect x={20} y={88} width={10} height={28} fill={b} />
      <rect x={34} y={88} width={10} height={28} fill={b} />
      <rect x={20} y={88} width={2} height={28} fill={s} />
      <rect x={28} y={88} width={2} height={28} fill={s} />
      <rect x={34} y={88} width={2} height={28} fill={s} />
      <rect x={42} y={88} width={2} height={28} fill={s} />
      {/* ankle cuffs */}
      <rect x={20} y={116} width={10} height={4} fill={s} />
      <rect x={34} y={116} width={10} height={4} fill={s} />
      {/* side stripes */}
      {accent && (
        <g>
          <rect x={22} y={72} width={2} height={44} fill={accent} />
          <rect x={42} y={72} width={2} height={44} fill={accent} />
        </g>
      )}
    </g>
  ),
});

const Cargo = (b, s) => ({
  under: () => (
    <g>
      {PantsBody(b, s)}
      {/* cargo side pockets */}
      <rect x={20} y={94} width={6} height={8} fill={s} />
      <rect x={22} y={96} width={2} height={4} fill={b} />
      <rect x={38} y={94} width={6} height={8} fill={s} />
      <rect x={40} y={96} width={2} height={4} fill={b} />
      <rect x={22} y={102} width={2} height={2} fill={s} />
      <rect x={40} y={102} width={2} height={2} fill={s} />
    </g>
  ),
});

const Shorts = (b, s, accent) => ({
  under: () => (
    <g>
      <rect x={16}  y={66} width={32} height={4} fill={b} />
      <rect x={16}  y={66} width={32} height={2} fill={s} />
      <rect x={16}  y={70} width={32} height={18} fill={b} />
      <rect x={16}  y={70} width={2}  height={18} fill={s} />
      <rect x={46} y={70} width={2}  height={18} fill={s} />
      <rect x={30} y={70} width={2} height={18} fill={s} />
      <rect x={32} y={70} width={2} height={18} fill={s} />
      {/* thigh portion */}
      <rect x={20} y={88} width={10} height={14} fill={b} />
      <rect x={34} y={88} width={10} height={14} fill={b} />
      <rect x={20} y={88} width={2} height={14} fill={s} />
      <rect x={28} y={88} width={2} height={14} fill={s} />
      <rect x={34} y={88} width={2} height={14} fill={s} />
      <rect x={42} y={88} width={2} height={14} fill={s} />
      {/* baggy hem */}
      <rect x={20} y={100} width={10} height={2} fill={s} />
      <rect x={34} y={100} width={10} height={2} fill={s} />
      {accent && (
        <g>
          <rect x={22} y={96} width={6} height={2} fill={accent} />
          <rect x={36} y={96} width={6} height={2} fill={accent} />
        </g>
      )}
    </g>
  ),
});

const BOTTOMS = [
  { id:'jeans-blue', name:'청바지', category:'bottoms', ...Jeans('#3a5a8a','#1a3a6a') },
];

// ============================================================
// SHOES (under layer)
// ============================================================

const Sneaker = (b, s, sole = '#fff', laces = '#fff') => {
  const foot = (xOff) => (
    <g>
      <rect x={xOff} y={118} width={12} height={6} fill={b} />
      <rect x={xOff} y={118} width={2} height={6} fill={s} />
      <rect x={xOff} y={118} width={12} height={2} fill={s} />
      <rect x={xOff+4} y={120} width={4} height={4} fill={s} />
      <rect x={xOff} y={124} width={12} height={2} fill={sole} />
      <rect x={xOff+1} y={120} width={4} height={2} fill={laces} />
      <rect x={xOff+1} y={122} width={2} height={2} fill={laces} />
      {/* swoosh accent */}
      <rect x={xOff+2} y={122} width={4} height={2} fill={laces} opacity="0.6" />
    </g>
  );
  return { under: () => (<g>{foot(9)}{foot(17)}</g>) };
};

const HighTop = (b, s, sole = '#fff') => {
  const foot = (xOff) => (
    <g>
      <rect x={xOff+1} y={112} width={8} height={8} fill={b} />
      <rect x={xOff+1} y={112} width={2} height={8} fill={s} />
      <rect x={xOff+4} y={112} width={2} height={8} fill={s} />
      <rect x={xOff} y={118} width={12} height={6} fill={b} />
      <rect x={xOff} y={118} width={2} height={6} fill={s} />
      <rect x={xOff+4} y={120} width={4} height={4} fill={s} />
      <rect x={xOff} y={124} width={12} height={2} fill={sole} />
      <rect x={xOff+2} y={114} width={4} height={2} fill="#fff" />
      <rect x={xOff+2} y={118} width={4} height={2} fill="#fff" />
    </g>
  );
  return { under: () => (<g>{foot(9)}{foot(17)}</g>) };
};

const Boot = (b, s) => {
  const foot = (xOff) => (
    <g>
      <rect x={xOff+1} y={104} width={8} height={16} fill={b} />
      <rect x={xOff+1} y={104} width={2} height={16} fill={s} />
      <rect x={xOff+4} y={104} width={2} height={16} fill={s} />
      <rect x={xOff+1} y={104} width={8} height={2} fill={s} />
      <rect x={xOff} y={118} width={12} height={6} fill={b} />
      <rect x={xOff} y={118} width={2} height={6} fill={s} />
      <rect x={xOff+4} y={120} width={4} height={4} fill={s} />
      <rect x={xOff} y={124} width={12} height={2} fill="#000" />
      <rect x={xOff+2} y={106} width={4} height={2} fill="#fff" />
      <rect x={xOff+2} y={110} width={4} height={2} fill="#fff" />
      <rect x={xOff+2} y={114} width={4} height={2} fill="#fff" />
    </g>
  );
  return { under: () => (<g>{foot(9)}{foot(17)}</g>) };
};

const DressShoe = (b, s) => {
  const foot = (xOff) => (
    <g>
      <rect x={xOff} y={120} width={12} height={4} fill={b} />
      <rect x={xOff} y={120} width={2} height={4} fill={s} />
      <rect x={xOff+5} y={120} width={2} height={4} fill={s} />
      <rect x={xOff+3} y={120} width={6} height={2} fill={s} />
      <rect x={xOff} y={124} width={12} height={2} fill="#000" />
      <rect x={xOff+1} y={120} width={4} height={2} fill="#fff" opacity="0.3" />
    </g>
  );
  return { under: () => (<g>{foot(9)}{foot(17)}</g>) };
};

const Sandal = (b) => {
  const foot = (xOff) => (
    <g>
      <rect x={xOff} y={122} width={12} height={2} fill={b} />
      <rect x={xOff+2} y={120} width={2} height={2} fill={b} />
      <rect x={xOff} y={124} width={12} height={2} fill="#000" />
    </g>
  );
  return { under: () => (<g>{foot(9)}{foot(17)}</g>) };
};

const SHOES = [
  { id:'sn-white', name:'흰 운동화', category:'shoes', ...Sneaker('#f0f0f0','#b8b8b8','#fff','#1a1a1a') },
];

// ============================================================
// OUTERWEAR (body in under-layer, long sleeves in over-layer)
// ============================================================

const JacketBody = (b, s, opts = {}) => (
  <g>
    {/* body — cols 8-23 rows 21-38 (slightly wider than shirt) */}
    <rect x={16}  y={42} width={32} height={36} fill={b} />
    <rect x={16}  y={42} width={2}  height={36} fill={s} />
    <rect x={46} y={42} width={2}  height={36} fill={s} />
    {/* hem */}
    <rect x={16}  y={76} width={32} height={2} fill={s} />
    {/* collar / lapel */}
    {opts.lapel !== false && (
      <g>
        <rect x={24} y={40} width={6} height={4} fill={b} />
        <rect x={36} y={40} width={6} height={4} fill={b} />
        <rect x={26} y={44} width={4} height={6} fill={opts.lapelDark || DARK} />
        <rect x={36} y={44} width={4} height={6} fill={opts.lapelDark || DARK} />
      </g>
    )}
    {/* zipper */}
    {opts.zip && (
      <g>
        <rect x={30} y={42} width={2} height={36} fill={s} />
        <rect x={32} y={42} width={2} height={36} fill={opts.zip} />
        <rect x={32} y={42} width={2} height={2}  fill="#fff" />
      </g>
    )}
    {/* buttons row */}
    {opts.buttons && (
      <g>
        <rect x={32} y={48} width={2} height={2} fill={opts.buttons} />
        <rect x={32} y={56} width={2} height={2} fill={opts.buttons} />
        <rect x={32} y={64} width={2} height={2} fill={opts.buttons} />
        <rect x={32} y={72} width={2} height={2} fill={opts.buttons} />
      </g>
    )}
    {/* chest pockets */}
    {opts.pockets && (
      <g>
        <rect x={20} y={48} width={6} height={6} fill={s} />
        <rect x={38} y={48} width={6} height={6} fill={s} />
        <rect x={20} y={48} width={6} height={2} fill={b} opacity="0.6" />
        <rect x={38} y={48} width={6} height={2} fill={b} opacity="0.6" />
      </g>
    )}
  </g>
);

const DenimJacket = (b, s) => ({
  under: () => JacketBody(b, s, { pockets: true, buttons: '#ffd84a', lapel: false }),
  over:  () => LongSleeves(b, s),
});

const LeatherJacket = (b, s, zip = '#c0c0c0') => ({
  under: () => (
    <g>
      {JacketBody(b, s, { lapel: false, zip })}
      <rect x={20} y={46} width={2} height={20} fill="#fff" opacity="0.15" />
      <rect x={22} y={62} width={2} height={2} fill={zip} />
      <rect x={40} y={62} width={2} height={2} fill={zip} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const HoodieZip = (b, s, accent = '#fff') => ({
  under: () => (
    <g>
      {/* simple hood collar fold around neck (no rabbit ears) */}
      <rect x={20} y={38} width={24} height={6} fill={b} />
      <rect x={20} y={38} width={2}  height={6} fill={s} />
      <rect x={42} y={38} width={2}  height={6} fill={s} />
      <rect x={28} y={40} width={8}  height={4} fill={s} />
      {/* body */}
      <rect x={16}  y={42} width={32} height={36} fill={b} />
      <rect x={16}  y={42} width={2}  height={36} fill={s} />
      <rect x={46} y={42} width={2}  height={36} fill={s} />
      {/* center zip */}
      <rect x={30} y={42} width={2} height={36} fill={s} />
      <rect x={32} y={42} width={2} height={36} fill={accent} />
      {/* pocket */}
      <rect x={20} y={60} width={24} height={10} fill={s} opacity="0.45" />
      <rect x={20} y={60} width={24} height={2} fill={s} />
      {/* drawstring */}
      <rect x={28} y={44} width={2} height={6} fill={accent} />
      <rect x={34} y={44} width={2} height={6} fill={accent} />
      {/* hem */}
      <rect x={16}  y={76} width={32} height={2} fill={s} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const Blazer = (b, s, accent = '#ffd84a') => ({
  under: () => (
    <g>
      {JacketBody(b, s, { pockets: false, buttons: '#1a1a1a' })}
      {/* big notched lapels */}
      <rect x={22} y={40} width={6} height={4} fill={b} />
      <rect x={36} y={40} width={6} height={4} fill={b} />
      <rect x={24} y={44} width={6} height={12} fill="#1a1a1a" />
      <rect x={34} y={44} width={6} height={12} fill="#1a1a1a" />
      <rect x={28} y={56} width={2} height={4} fill="#1a1a1a" opacity="0.4" />
      <rect x={34} y={56} width={2} height={4} fill="#1a1a1a" opacity="0.4" />
      {/* pocket square */}
      <rect x={22} y={52} width={4} height={4} fill={accent} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const Varsity = (b, s, sleeve, slShade) => ({
  under: () => (
    <g>
      <rect x={18}  y={42} width={28} height={36} fill={b} />
      <rect x={18}  y={42} width={2}  height={36} fill={s} />
      <rect x={44} y={42} width={2}  height={36} fill={s} />
      <rect x={18}  y={76} width={28} height={2} fill={sleeve} />
      {/* ribbed knit collar */}
      <rect x={24} y={40} width={16} height={4} fill={sleeve} />
      <rect x={24} y={40} width={16} height={2} fill={slShade} />
      {/* big letter "T" */}
      <rect x={26} y={50} width={12} height={2} fill={sleeve} />
      <rect x={30} y={50} width={4} height={16} fill={sleeve} />
      {/* button placket */}
      <rect x={30} y={44} width={4} height={32} fill={s} />
      {/* buttons */}
      <rect x={32} y={48} width={2} height={2} fill="#ffd84a" />
      <rect x={32} y={56} width={2} height={2} fill="#ffd84a" />
      <rect x={32} y={64} width={2} height={2} fill="#ffd84a" />
    </g>
  ),
  over: () => LongSleeves(sleeve, slShade),
});

const Puffer = (b, s) => ({
  under: () => (
    <g>
      <rect x={16}  y={40} width={32} height={38} fill={b} />
      <rect x={16}  y={40} width={2}  height={38} fill={s} />
      <rect x={46} y={40} width={2}  height={38} fill={s} />
      {/* quilt horizontal seams */}
      <rect x={16}  y={48} width={32} height={2} fill={s} />
      <rect x={16}  y={56} width={32} height={2} fill={s} />
      <rect x={16}  y={64} width={32} height={2} fill={s} />
      <rect x={16}  y={72} width={32} height={2} fill={s} />
      {/* puffy chunk highlights */}
      <rect x={20} y={42} width={8} height={2} fill="#fff" opacity="0.22" />
      <rect x={36} y={42} width={8} height={2} fill="#fff" opacity="0.22" />
      {/* zip */}
      <rect x={30} y={40} width={2} height={38} fill={s} />
      <rect x={32} y={40} width={2} height={38} fill="#c0c0c0" />
      {/* collar high */}
      <rect x={22} y={38} width={20} height={4} fill={b} />
      <rect x={22} y={38} width={20} height={2} fill={s} />
    </g>
  ),
  over: () => (
    <g>
      {/* sleeves with quilt seams */}
      {LongSleeves(b, s)}
      <rect x={44} y={50} width={6} height={2} fill={s} />
      <rect x={44} y={58} width={6} height={2} fill={s} />
      <rect x={44} y={68} width={6} height={2} fill={s} />
    </g>
  ),
});

const TrenchCoat = (b, s) => ({
  under: () => (
    <g>
      {/* long body extending to thighs */}
      <rect x={16}  y={42} width={32} height={52} fill={b} />
      <rect x={16}  y={42} width={2}  height={52} fill={s} />
      <rect x={46} y={42} width={2}  height={52} fill={s} />
      {/* lapels */}
      <rect x={22} y={40} width={6} height={6} fill={b} />
      <rect x={36} y={40} width={6} height={6} fill={b} />
      <rect x={22} y={44} width={2} height={4} fill={s} />
      <rect x={40} y={44} width={2} height={4} fill={s} />
      {/* belt */}
      <rect x={16}  y={64} width={32} height={4} fill={s} />
      <rect x={30} y={64} width={4} height={4} fill="#ffd84a" />
      {/* button rows */}
      <rect x={26} y={52} width={2} height={2} fill="#1a1a1a" />
      <rect x={36} y={52} width={2} height={2} fill="#1a1a1a" />
      <rect x={26} y={74} width={2} height={2} fill="#1a1a1a" />
      <rect x={36} y={74} width={2} height={2} fill="#1a1a1a" />
      {/* shoulder cape */}
      <rect x={18}  y={44} width={28} height={4} fill={s} />
      {/* hem */}
      <rect x={16}  y={92} width={32} height={2} fill={s} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const BomberJacket = (b, s, knit) => ({
  under: () => (
    <g>
      <rect x={16}  y={42} width={32} height={32} fill={b} />
      <rect x={16}  y={42} width={2}  height={32} fill={s} />
      <rect x={46} y={42} width={2}  height={32} fill={s} />
      {/* ribbed collar */}
      <rect x={22} y={38} width={20} height={4} fill={knit} />
      <rect x={22} y={40} width={20} height={2} fill={s} />
      {/* ribbed hem */}
      <rect x={16}  y={74} width={32} height={4} fill={knit} />
      <rect x={16}  y={76} width={32} height={2} fill={s} />
      {/* center zip */}
      <rect x={30} y={42} width={2} height={32} fill={s} />
      <rect x={32} y={42} width={2} height={32} fill="#c0c0c0" />
      {/* chest patches */}
      <rect x={20} y={48} width={6} height={4} fill={knit} />
      <rect x={38} y={48} width={6} height={4} fill="#ffd84a" />
    </g>
  ),
  over: () => (
    <g>
      {LongSleeves(b, s)}
      {/* ribbed cuffs */}
      <rect x={10}  y={64} width={6} height={2} fill={knit} />
      <rect x={44} y={76} width={6} height={4} fill={knit} />
    </g>
  ),
});

const Vest = (b, s) => ({
  under: () => (
    <g>
      <rect x={18}  y={42} width={28} height={34} fill={b} />
      <rect x={18}  y={42} width={2}  height={34} fill={s} />
      <rect x={44} y={42} width={2}  height={34} fill={s} />
      {/* hem */}
      <rect x={18}  y={74} width={28} height={2} fill={s} />
      {/* center buttons */}
      <rect x={30} y={44} width={4} height={32} fill={s} />
      <rect x={32} y={48} width={2} height={2} fill="#ffd84a" />
      <rect x={32} y={56} width={2} height={2} fill="#ffd84a" />
      <rect x={32} y={64} width={2} height={2} fill="#ffd84a" />
      {/* lapels */}
      <rect x={26} y={42} width={4} height={8} fill={s} />
      <rect x={34} y={42} width={4} height={8} fill={s} />
      {/* welt pockets */}
      <rect x={20} y={58} width={6} height={2} fill={s} />
      <rect x={38} y={58} width={6} height={2} fill={s} />
    </g>
  ),
});

const OUTERWEAR = [
  { id:'denim-jkt', name:'데님 자켓', category:'outerwear', ...DenimJacket('#5a82b8','#2e5288') },
];

// ============================================================
// HATS (over-layer)
// ============================================================

const Cap = (b, s, brim, logo) => ({
  over: () => (
    <g>
      <rect x={18}  y={8} width={28} height={10} fill={b} />
      <rect x={18}  y={8} width={2}  height={10} fill={s} />
      <rect x={44} y={8} width={2}  height={10} fill={s} />
      <rect x={20} y={6} width={24} height={2} fill={b} />
      <rect x={22} y={4} width={20} height={2} fill={b} />
      {/* brim */}
      <rect x={18}  y={18} width={28} height={2} fill={brim || b} />
      <rect x={16}  y={20} width={32} height={2} fill={brim || s} />
      {logo && <rect x={30} y={12} width={4} height={4} fill={logo} />}
    </g>
  ),
});

const Snapback = (b, s, accent) => ({
  over: () => (
    <g>
      <rect x={18}  y={8} width={28} height={10} fill={b} />
      <rect x={18}  y={8} width={2}  height={10} fill={s} />
      <rect x={44} y={8} width={2}  height={10} fill={s} />
      <rect x={20} y={6} width={24} height={2} fill={b} />
      <rect x={22} y={4} width={20} height={2} fill={b} />
      {/* flat brim — 2 rows */}
      <rect x={16}  y={18}  width={32} height={4} fill={b} />
      <rect x={16}  y={20} width={32} height={2} fill={s} />
      {/* logo + tag */}
      <rect x={28} y={12} width={8} height={4} fill={accent} />
      <rect x={44} y={10} width={4} height={4} fill={accent} />
    </g>
  ),
});

const Beanie = (b, s, cuff) => ({
  over: () => (
    <g>
      <rect x={18}  y={8} width={28} height={10} fill={b} />
      <rect x={20} y={6} width={24} height={2} fill={b} />
      <rect x={22} y={4} width={20} height={2} fill={b} />
      {/* cuff fold */}
      <rect x={18}  y={16} width={28} height={4} fill={cuff || s} />
      <rect x={18}  y={18} width={28} height={2} fill={s} />
      {/* knit texture */}
      {[3,5,7].map((y, i) => (
        <rect key={i} x={20} y={y} width={24} height={2} fill={s} opacity="0.25" />
      ))}
      {/* pom-pom */}
      <rect x={30} y={2} width={4} height={2} fill={cuff || s} />
    </g>
  ),
});

const Bucket = (b, s) => ({
  over: () => (
    <g>
      {/* crown — rounded cylinder */}
      <rect x={20} y={6} width={24} height={2} fill={b} />
      <rect x={18}  y={8} width={28} height={8} fill={b} />
      {/* crown shading */}
      <rect x={18}  y={8} width={2} height={8} fill={s} />
      <rect x={44} y={8} width={2} height={8} fill={s} />
      <rect x={20} y={6} width={2} height={2} fill={s} />
      <rect x={42} y={6} width={2} height={2} fill={s} />
      <rect x={20} y={8} width={24} height={2} fill="#fff" opacity="0.12" />
      {/* hat band */}
      <rect x={18}  y={14} width={28} height={2} fill={s} />
      {/* wide flat brim, slight downturn */}
      <rect x={14}  y={16} width={36} height={2} fill={b} />
      <rect x={12}  y={18} width={40} height={2} fill={b} />
      <rect x={12}  y={18} width={40} height={2} fill={s} opacity="0.5" />
    </g>
  ),
});

const Fedora = (b, s, band) => ({
  over: () => (
    <g>
      {/* crown — full head width */}
      <rect x={18}  y={6} width={28} height={10} fill={b} />
      <rect x={18}  y={6} width={2}  height={10} fill={s} />
      <rect x={44} y={6} width={2}  height={10} fill={s} />
      {/* center crown pinch */}
      <rect x={30} y={6} width={4} height={8} fill={s} opacity="0.6" />
      <rect x={20} y={6} width={6} height={2} fill="#fff" opacity="0.15" />
      <rect x={38} y={6} width={6} height={2} fill="#fff" opacity="0.15" />
      {/* hat band */}
      <rect x={18}  y={14} width={28} height={2} fill={band} />
      {/* brim — slightly wider than crown */}
      <rect x={16}  y={16} width={32} height={2} fill={b} />
      <rect x={14}  y={18} width={36} height={2} fill={b} />
      <rect x={14}  y={18} width={36} height={2} fill={s} opacity="0.4" />
      {/* edge curl-up */}
      <rect x={12}  y={16} width={2} height={2} fill={b} />
      <rect x={50} y={16} width={2} height={2} fill={b} />
    </g>
  ),
});

const Cowboy = (b, s, band = '#1a0e08') => ({
  over: () => (
    <g>
      {/* wide curled brim */}
      <rect x={12}  y={16} width={40} height={4} fill={b} />
      <rect x={12}  y={18} width={40} height={2} fill={s} />
      {/* curled-up tips */}
      <rect x={10}  y={14} width={4} height={4} fill={b} />
      <rect x={50} y={14} width={4} height={4} fill={b} />
      <rect x={10}  y={14} width={2} height={4} fill={s} />
      <rect x={52} y={14} width={2} height={4} fill={s} />
      {/* tall crown — full head width */}
      <rect x={18}  y={6} width={28} height={10} fill={b} />
      <rect x={18}  y={6} width={2}  height={10} fill={s} />
      <rect x={44} y={6} width={2}  height={10} fill={s} />
      {/* pinched cattleman crease */}
      <rect x={26} y={6} width={2} height={8} fill={s} />
      <rect x={36} y={6} width={2} height={8} fill={s} />
      <rect x={30} y={6} width={4} height={2} fill={s} />
      {/* hat band */}
      <rect x={18}  y={14} width={28} height={2} fill={band} />
      <rect x={30} y={14} width={4} height={2} fill="#c8a020" />
      {/* brim top highlight */}
      <rect x={16}  y={16} width={32} height={2} fill="#fff" opacity="0.08" />
    </g>
  ),
});

const Crown = () => ({
  over: () => (
    <g>
      {/* wide band */}
      <rect x={18}  y={12} width={28} height={4} fill="#f4c43a" />
      <rect x={18}  y={14} width={28} height={2} fill="#a8881a" />
      {/* 5 spikes — outer pair shorter, center tallest */}
      <rect x={18}  y={10} width={4} height={2} fill="#f4c43a" />
      <rect x={18}  y={8} width={2} height={2} fill="#f4c43a" />

      <rect x={24} y={6} width={4} height={6} fill="#f4c43a" />
      <rect x={24} y={6} width={2} height={2} fill="#fde066" />

      <rect x={30} y={4} width={4} height={8} fill="#f4c43a" />
      <rect x={30} y={4} width={2} height={2} fill="#fde066" />

      <rect x={36} y={6} width={4} height={6} fill="#f4c43a" />
      <rect x={36} y={6} width={2} height={2} fill="#fde066" />

      <rect x={42} y={8} width={2} height={2} fill="#f4c43a" />
      <rect x={42} y={10} width={4} height={2} fill="#f4c43a" />
      {/* center gem */}
      <rect x={30} y={12} width={4} height={2} fill="#e54d6b" />
      <rect x={30} y={12} width={2} height={2} fill="#fbb3c1" />
    </g>
  ),
});

const Headphones = (b, s) => ({
  over: () => (
    <g>
      {/* top arc band crossing skull */}
      <rect x={22} y={2} width={20} height={2} fill={b} />
      <rect x={20} y={4} width={2}  height={2} fill={b} />
      <rect x={42} y={4} width={2}  height={2} fill={b} />
      <rect x={18}  y={6} width={2}  height={4} fill={b} />
      <rect x={44} y={6} width={2}  height={4} fill={b} />
      {/* outer band shading */}
      <rect x={22} y={2} width={20} height={2} fill={s} opacity="0.5" />
      {/* ear cups sit over ears (cols 9 / 22 at y=13-15) */}
      <rect x={12}  y={22} width={8} height={10} fill={b} />
      <rect x={44} y={22} width={8} height={10} fill={b} />
      {/* cup shading */}
      <rect x={12}  y={22} width={2} height={10} fill={s} />
      <rect x={18}  y={22} width={2} height={10} fill={s} />
      <rect x={44} y={22} width={2} height={10} fill={s} />
      <rect x={50} y={22} width={2} height={10} fill={s} />
      <rect x={12}  y={30} width={8} height={2} fill={s} />
      <rect x={44} y={30} width={8} height={2} fill={s} />
      {/* cushion ring */}
      <rect x={14}  y={24} width={4} height={6} fill={s} opacity="0.5" />
      <rect x={46} y={24} width={4} height={6} fill={s} opacity="0.5" />
      {/* LED indicator */}
      <rect x={14}  y={28} width={2} height={2} fill="#44ccff" />
      <rect x={48} y={28} width={2} height={2} fill="#44ccff" />
    </g>
  ),
});

const Durag = (b) => ({
  over: () => (
    <g>
      <rect x={18}  y={8} width={28} height={10} fill={b} />
      <rect x={20} y={6} width={24} height={2} fill={b} />
      <rect x={22} y={4} width={20} height={2} fill={b} />
      <rect x={44} y={12} width={8} height={6} fill={b} />
      <rect x={48} y={18} width={6} height={4} fill={b} />
      <rect x={22} y={10} width={8} height={2} fill="#fff" opacity="0.18" />
    </g>
  ),
});

const Bandana = (b, a) => ({
  over: () => (
    <g>
      <rect x={18}  y={10} width={28} height={6} fill={b} />
      <rect x={18}  y={10} width={28} height={2} fill={a} />
      {/* paisley dots */}
      <rect x={22} y={12} width={2} height={2} fill={a} />
      <rect x={28} y={12} width={2} height={2} fill={a} />
      <rect x={34} y={12} width={2} height={2} fill={a} />
      <rect x={40} y={12} width={2} height={2} fill={a} />
      {/* tied knot */}
      <rect x={14}  y={14} width={4} height={4} fill={b} />
      <rect x={14}  y={18} width={6} height={2} fill={b} />
    </g>
  ),
});

const HATS = [
  { id:'cap-black', name:'검정 캡', category:'hat', ...Cap('#1a1a1a','#000','#000','#fff') },
];

// ============================================================
// ACCESSORIES (over-layer)
// ============================================================

const Sunglasses = (frame, lens) => ({
  over: () => (
    <g>
      <rect x={30} y={26} width={4} height={2} fill={frame} />
      <rect x={22} y={24} width={8} height={6} fill={frame} />
      <rect x={34} y={24} width={8} height={6} fill={frame} />
      <rect x={24} y={26} width={4} height={2} fill={lens} />
      <rect x={36} y={26} width={4} height={2} fill={lens} />
      <rect x={24} y={26} width={2} height={2} fill="#fff" opacity="0.7" />
      <rect x={36} y={26} width={2} height={2} fill="#fff" opacity="0.7" />
    </g>
  ),
});

const RoundGlasses = (frame) => ({
  over: () => (
    <g>
      <rect x={22} y={24} width={8} height={6} fill={frame} />
      <rect x={34} y={24} width={8} height={6} fill={frame} />
      <rect x={24} y={26} width={4} height={2} fill="#fff" />
      <rect x={36} y={26} width={4} height={2} fill="#fff" />
      <rect x={30} y={26} width={4} height={2} fill={frame} />
    </g>
  ),
});

const Mask = (b, s) => ({
  over: () => (
    <g>
      <rect x={22} y={28} width={20} height={10} fill={b} />
      <rect x={22} y={28} width={20} height={2} fill={s} />
      <rect x={22} y={36} width={20} height={2} fill={s} />
      <rect x={22} y={28} width={2}  height={10} fill={s} />
      <rect x={40} y={28} width={2}  height={10} fill={s} />
      <rect x={18}  y={28} width={4}  height={2} fill={s} />
      <rect x={42} y={28} width={4}  height={2} fill={s} />
    </g>
  ),
});

const Chain = (col) => ({
  over: () => (
    <g>
      <rect x={24} y={40} width={4} height={2} fill={col} />
      <rect x={36} y={40} width={4} height={2} fill={col} />
      <rect x={22} y={42} width={4} height={2} fill={col} />
      <rect x={38} y={42} width={4} height={2} fill={col} />
      <rect x={22} y={44} width={2} height={2} fill={col} />
      <rect x={40} y={44} width={2} height={2} fill={col} />
      <rect x={24} y={46} width={2} height={2} fill={col} />
      <rect x={38} y={46} width={2} height={2} fill={col} />
      <rect x={26} y={48} width={2} height={2} fill={col} />
      <rect x={36} y={48} width={2} height={2} fill={col} />
      <rect x={28} y={50} width={8} height={2} fill={col} />
      <rect x={30} y={52} width={4} height={4} fill={col} />
    </g>
  ),
});

const DiamondChain = (col) => ({
  over: () => (
    <g>
      {Chain(col).over()}
      <rect x={28} y={52} width={8} height={6} fill={col} />
      <rect x={30} y={54} width={4} height={2} fill="#88ccff" />
      <rect x={30} y={54} width={2} height={2} fill="#fff" />
    </g>
  ),
});

const Watch = (b, s, face) => ({
  over: () => (
    <g>
      <rect x={44} y={74} width={6} height={6} fill={b} />
      <rect x={44} y={74} width={6} height={2} fill={s} />
      <rect x={46} y={76} width={2} height={2} fill={face} />
    </g>
  ),
});

const Mic = (head, stem) => ({
  over: () => (
    <g>
      {/* held just outside right hand */}
      <rect x={52} y={72} width={6} height={8} fill={head} />
      <rect x={52} y={72} width={6} height={2} fill="#fff" opacity="0.5" />
      <rect x={52} y={78} width={6} height={2} fill={stem} />
      <rect x={54} y={80} width={2} height={6} fill={stem} />
      <rect x={54} y={74} width={2} height={2} fill={stem} />
      <rect x={54} y={76} width={2} height={2} fill={stem} />
    </g>
  ),
});

const Earring = (col) => ({
  over: () => (
    <g>
      <rect x={18}  y={30} width={2} height={2} fill={col} />
      <rect x={44} y={30} width={2} height={2} fill={col} />
      <rect x={18}  y={32} width={2} height={2} fill={col} />
      <rect x={44} y={32} width={2} height={2} fill={col} />
    </g>
  ),
});

const ACCESSORIES = [
  { id:'sg-black', name:'검정 선글', category:'accessory', ...Sunglasses('#1a1a1a','#0a0a0a') },
];

// ============================================================
// EXPORT
// ============================================================

const ITEMS = {
  tops: TOPS,
  bottoms: BOTTOMS,
  shoes: SHOES,
  outerwear: OUTERWEAR,
  hat: HATS,
  accessory: ACCESSORIES,
};

const ITEMS_BY_ID = {};
Object.values(ITEMS).forEach((list) => list.forEach((it) => { ITEMS_BY_ID[it.id] = it; }));

Object.assign(window, { CATEGORIES, ITEMS, ITEMS_BY_ID });
