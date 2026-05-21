/* global React */
/**
 * Items render in the character's 32×64 grid as TWO passes:
 *   under()  → drawn before arms (covers torso/legs/feet — natural anatomy)
 *   over()   → drawn after arms (sleeves on deltoid, hats, glasses, chains)
 *
 * Layer order:
 *   back-body → bottoms.under → shoes.under → tops.under → outerwear.under
 *   → arms → tops.over → outerwear.over → accessory.over → hat.over
 *
 * Shirt body extends down to ~y=38 (normal length, untucked over pants).
 * Left hand on hip naturally covers shirt at cols 9-10 because arms draw last.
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
    <rect x={7}  y={21} width={3} height={3} fill={b} />
    <rect x={7}  y={21} width={1} height={3} fill={s} />
    <rect x={9}  y={21} width={1} height={3} fill={s} />
    <rect x={7}  y={23} width={3} height={1} fill={s} opacity="0.55" />

    {/* RIGHT — simple 3x3 over deltoid */}
    <rect x={22} y={21} width={3} height={3} fill={b} />
    <rect x={22} y={21} width={1} height={3} fill={s} />
    <rect x={24} y={21} width={1} height={3} fill={s} />
    <rect x={22} y={23} width={3} height={1} fill={s} opacity="0.55" />
  </g>
);

const CapSleeves = (b, s) => (
  <g>
    <rect x={7}  y={21} width={3} height={2} fill={b} />
    <rect x={22} y={21} width={3} height={2} fill={b} />
    <rect x={7}  y={21} width={1} height={2} fill={s} />
    <rect x={9}  y={21} width={1} height={2} fill={s} />
    <rect x={22} y={21} width={1} height={2} fill={s} />
    <rect x={24} y={21} width={1} height={2} fill={s} />
    <rect x={7}  y={22} width={3} height={1} fill={s} opacity="0.5" />
    <rect x={22} y={22} width={3} height={1} fill={s} opacity="0.5" />
  </g>
);

const TankStraps = (b, s) => (
  <g>
    <rect x={11} y={21} width={2} height={1} fill={b} />
    <rect x={19} y={21} width={2} height={1} fill={b} />
    <rect x={12} y={21} width={1} height={1} fill={s} />
    <rect x={20} y={21} width={1} height={1} fill={s} />
  </g>
);

// Long sleeve LEFT — follows akimbo path with proper outer/inner edges
const LongSleeveLeft = (b, s) => (
  <g>
    {/* body segments */}
    <rect x={7}  y={21} width={3} height={3} fill={b} />
    <rect x={6}  y={24} width={3} height={3} fill={b} />
    <rect x={5}  y={27} width={3} height={2} fill={b} />
    <rect x={4}  y={28} width={2} height={2} fill={b} />
    <rect x={5}  y={29} width={3} height={2} fill={b} />
    <rect x={6}  y={31} width={3} height={1} fill={b} />
    {/* outer-edge shading (follows shoulder → elbow tip) */}
    <rect x={7}  y={21} width={1} height={3} fill={s} />
    <rect x={6}  y={24} width={1} height={3} fill={s} />
    <rect x={5}  y={27} width={1} height={2} fill={s} />
    <rect x={4}  y={28} width={1} height={2} fill={s} />
    {/* inner-edge shading (body-side) */}
    <rect x={9}  y={21} width={1} height={3} fill={s} />
    <rect x={8}  y={24} width={1} height={3} fill={s} />
    <rect x={7}  y={27} width={1} height={2} fill={s} />
    {/* cuff at wrist */}
    <rect x={7}  y={32} width={2} height={1} fill={s} />
  </g>
);

// Long sleeve RIGHT — straight tube with shading
const LongSleeveRight = (b, s) => (
  <g>
    <rect x={22} y={21} width={3} height={19} fill={b} />
    <rect x={22} y={21} width={1} height={19} fill={s} />
    <rect x={24} y={21} width={1} height={19} fill={s} />
    <rect x={22} y={21} width={3} height={1} fill={s} />
    {/* cuff */}
    <rect x={22} y={38} width={3} height={2} fill={s} />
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
    <rect x={9}  y={21} width={14} height={18} fill={b} />
    {/* side shading */}
    <rect x={9}  y={21} width={1}  height={18} fill={s} />
    <rect x={22} y={21} width={1}  height={18} fill={s} />
    {/* subtle chest shading curve */}
    <rect x={9}  y={26} width={14} height={1}  fill={s} opacity="0.3" />
    {/* hem */}
    <rect x={9}  y={38} width={14} height={1} fill={s} />
    {/* neckline rib + dark hole */}
    <rect x={14} y={21} width={4} height={2} fill={neck} />
    <rect x={14} y={23} width={4} height={1} fill={s} />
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
      <rect x={9}  y={24} width={14} height={1} fill={stripe} />
      <rect x={9}  y={27} width={14} height={1} fill={stripe} />
      <rect x={9}  y={30} width={14} height={1} fill={stripe} />
      <rect x={9}  y={33} width={14} height={1} fill={stripe} />
      <rect x={9}  y={36} width={14} height={1} fill={stripe} />
    </g>
  ),
  over: () => (
    <g>
      {ShortSleeves(b, s)}
      <rect x={7}  y={22} width={3} height={1} fill={stripe} />
      <rect x={22} y={22} width={3} height={1} fill={stripe} />
    </g>
  ),
});

const GraphicTee = (b, s, glyph, n = DARK) => ({
  under: () => (
    <g>
      {TorsoBody(b, s, n)}
      {/* big "T" logo */}
      <rect x={13} y={28} width={6} height={1} fill={glyph} />
      <rect x={15} y={28} width={2} height={6} fill={glyph} />
    </g>
  ),
  over: () => ShortSleeves(b, s),
});

const TankTop = (b, s) => ({
  under: () => (
    <g>
      {/* narrower body — exposes shoulders */}
      <rect x={11} y={22} width={10} height={17} fill={b} />
      <rect x={11} y={22} width={1}  height={17} fill={s} />
      <rect x={20} y={22} width={1}  height={17} fill={s} />
      <rect x={11} y={38} width={10} height={1}  fill={s} />
      {/* deep neck V */}
      <rect x={14} y={22} width={4} height={1} fill={s} />
      <rect x={15} y={23} width={2} height={1} fill={s} opacity="0.5" />
    </g>
  ),
  over: () => TankStraps(b, s),
});

const MuscleTee = (b, s) => ({
  under: () => (
    <g>
      <rect x={9}  y={22} width={14} height={17} fill={b} />
      <rect x={9}  y={22} width={1}  height={17} fill={s} />
      <rect x={22} y={22} width={1}  height={17} fill={s} />
      <rect x={9}  y={38} width={14} height={1}  fill={s} />
      <rect x={14} y={22} width={4} height={1} fill={s} />
    </g>
  ),
  over: () => CapSleeves(b, s),
});

const Polo = (b, s, collar) => ({
  under: () => (
    <g>
      {TorsoBody(b, s, collar)}
      {/* placket */}
      <rect x={15} y={23} width={2} height={6} fill={s} />
      <rect x={16} y={24} width={1} height={1} fill="#ffd84a" />
      <rect x={16} y={27} width={1} height={1} fill="#ffd84a" />
      {/* collar flaps */}
      <rect x={13} y={21} width={2} height={2} fill={collar} />
      <rect x={17} y={21} width={2} height={2} fill={collar} />
      <rect x={13} y={22} width={1} height={1} fill={s} />
      <rect x={18} y={22} width={1} height={1} fill={s} />
    </g>
  ),
  over: () => ShortSleeves(b, s),
});

const ButtonUp = (b, s, btn = '#fff', n = DARK) => ({
  under: () => (
    <g>
      <rect x={9}  y={21} width={14} height={18} fill={b} />
      <rect x={9}  y={21} width={1}  height={18} fill={s} />
      <rect x={22} y={21} width={1}  height={18} fill={s} />
      <rect x={9}  y={38} width={14} height={1} fill={s} />
      {/* collar */}
      <rect x={13} y={20} width={6} height={2} fill={b} />
      <rect x={13} y={20} width={1} height={2} fill={s} />
      <rect x={18} y={20} width={1} height={2} fill={s} />
      <rect x={14} y={20} width={4} height={1} fill={s} />
      {/* placket */}
      <rect x={15} y={22} width={2} height={16} fill={s} />
      {/* buttons */}
      <rect x={16} y={24} width={1} height={1} fill={btn} />
      <rect x={16} y={28} width={1} height={1} fill={btn} />
      <rect x={16} y={32} width={1} height={1} fill={btn} />
      <rect x={16} y={36} width={1} height={1} fill={btn} />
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
        <rect x={9}  y={25} width={14} height={1} fill={a} opacity="0.7" />
        <rect x={9}  y={29} width={14} height={1} fill={a} opacity="0.7" />
        <rect x={9}  y={33} width={14} height={1} fill={a} opacity="0.7" />
        <rect x={12} y={21} width={1}  height={17} fill={a} opacity="0.6" />
        <rect x={19} y={21} width={1}  height={17} fill={a} opacity="0.6" />
        {/* re-assert placket */}
        <rect x={15} y={22} width={2} height={16} fill={s} />
        <rect x={16} y={24} width={1} height={1} fill="#fff" />
        <rect x={16} y={28} width={1} height={1} fill="#fff" />
        <rect x={16} y={32} width={1} height={1} fill="#fff" />
      </g>
    ),
    over: () => (
      <g>
        {LongSleeves(b, s)}
        {/* plaid lines on sleeves */}
        <rect x={22} y={25} width={3} height={1} fill={a} opacity="0.6" />
        <rect x={22} y={32} width={3} height={1} fill={a} opacity="0.6" />
      </g>
    ),
  };
};

const Hoodie = (b, s, draw = '#fff') => ({
  under: () => (
    <g>
      {/* hood collar fold */}
      <rect x={10} y={19} width={12} height={3} fill={b} />
      <rect x={10} y={19} width={1}  height={3} fill={s} />
      <rect x={21} y={19} width={1}  height={3} fill={s} />
      <rect x={14} y={20} width={4}  height={2} fill={s} />
      {/* body */}
      <rect x={9}  y={21} width={14} height={18} fill={b} />
      <rect x={9}  y={21} width={1}  height={18} fill={s} />
      <rect x={22} y={21} width={1}  height={18} fill={s} />
      <rect x={9}  y={38} width={14} height={1} fill={s} />
      {/* kangaroo pocket */}
      <rect x={11} y={29} width={10} height={5} fill={s} opacity="0.45" />
      <rect x={11} y={29} width={10} height={1} fill={s} />
      <rect x={11} y={31} width={1}  height={3} fill={s} />
      <rect x={20} y={31} width={1}  height={3} fill={s} />
      <rect x={11} y={33} width={10} height={1} fill={s} />
      {/* drawstrings */}
      <rect x={14} y={22} width={1} height={4} fill={draw} />
      <rect x={17} y={22} width={1} height={4} fill={draw} />
      <rect x={14} y={26} width={1} height={1} fill={draw} />
      <rect x={17} y={26} width={1} height={1} fill={draw} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const TOPS = [
  { id:'t-white',    name:'흰 티',       category:'tops', ...TShirt('#f0f0f0','#b8b8b8') },
  { id:'t-black',    name:'검은 티',     category:'tops', ...TShirt('#222','#000','#000') },
  { id:'t-red',      name:'빨간 티',     category:'tops', ...TShirt('#c93b2f','#8a2820') },
  { id:'t-navy',     name:'네이비 티',   category:'tops', ...TShirt('#2a3a6a','#1a2848') },
  { id:'t-stripe',   name:'줄무늬 티',   category:'tops', ...StripedTee('#f0f0f0','#b8b8b8','#1a1a1a') },
  { id:'t-graphic',  name:'TAEGY 티',    category:'tops', ...GraphicTee('#1a1a1a','#000','#ffd84a') },
  { id:'muscle-blk', name:'머슬핏 검정', category:'tops', ...MuscleTee('#1a1a1a','#000') },
  { id:'muscle-wht', name:'머슬핏 흰',   category:'tops', ...MuscleTee('#f0f0f0','#b8b8b8') },
  { id:'tank-black', name:'검정 탱크',   category:'tops', ...TankTop('#1a1a1a','#000') },
  { id:'hoodie-gry', name:'회색 후드',   category:'tops', ...Hoodie('#7a7a7a','#4a4a4a','#fff') },
  { id:'polo-navy',  name:'네이비 폴로', category:'tops', ...Polo('#2a3a6a','#1a2848','#fff') },
  { id:'btn-blk',    name:'검정 셔츠',   category:'tops', ...ButtonUp('#1a1a1a','#000','#c8a020') },
  { id:'plaid-red',  name:'체크 셔츠',   category:'tops', ...PlaidShirt('#c93b2f','#8a2820','#1a1a1a') },
];

// ============================================================
// BOTTOMS (under layer only — pants/shorts)
// ============================================================

const PantsBody = (b, s, accent) => (
  <g>
    {/* waistband */}
    <rect x={8}  y={33} width={16} height={2} fill={b} />
    <rect x={8}  y={33} width={16} height={1} fill={s} />
    {/* belt loops */}
    <rect x={10} y={33} width={1} height={2} fill={s} />
    <rect x={15} y={33} width={1} height={2} fill={s} />
    <rect x={16} y={33} width={1} height={2} fill={s} />
    <rect x={21} y={33} width={1} height={2} fill={s} />
    {/* hip */}
    <rect x={8}  y={35} width={16} height={9} fill={b} />
    <rect x={8}  y={35} width={1}  height={9} fill={s} />
    <rect x={23} y={35} width={1}  height={9} fill={s} />
    {/* pockets */}
    <rect x={10} y={36} width={2} height={4} fill={s} opacity="0.55" />
    <rect x={20} y={36} width={2} height={4} fill={s} opacity="0.55" />
    {/* center seam */}
    <rect x={15} y={35} width={1} height={9} fill={s} />
    <rect x={16} y={35} width={1} height={9} fill={s} />
    {/* legs */}
    <rect x={10} y={44} width={5} height={16} fill={b} />
    <rect x={17} y={44} width={5} height={16} fill={b} />
    <rect x={10} y={44} width={1} height={16} fill={s} />
    <rect x={14} y={44} width={1} height={16} fill={s} />
    <rect x={17} y={44} width={1} height={16} fill={s} />
    <rect x={21} y={44} width={1} height={16} fill={s} />
    {/* hem cuff */}
    <rect x={10} y={59} width={5} height={1} fill={s} />
    <rect x={17} y={59} width={5} height={1} fill={s} />
    {accent && (
      <g>
        <rect x={11} y={36} width={1} height={4} fill={accent} />
        <rect x={22} y={36} width={1} height={4} fill={accent} />
        <rect x={11} y={37} width={1} height={1} fill={accent} />
        <rect x={22} y={37} width={1} height={1} fill={accent} />
      </g>
    )}
  </g>
);

const Jeans = (b, s) => ({
  under: () => (
    <g>
      {PantsBody(b, s, '#ffd84a')}
      {/* fade highlights */}
      <rect x={11} y={50} width={3} height={1} fill="#fff" opacity="0.18" />
      <rect x={18} y={50} width={3} height={1} fill="#fff" opacity="0.18" />
      {/* knee distress */}
      <rect x={12} y={51} width={2} height={1} fill={s} />
      <rect x={19} y={51} width={2} height={1} fill={s} />
    </g>
  ),
});

const Joggers = (b, s, accent) => ({
  under: () => (
    <g>
      {/* elastic waistband */}
      <rect x={8} y={33} width={16} height={3} fill={b} />
      <rect x={8} y={33} width={16} height={1} fill={s} />
      <rect x={8} y={35} width={16} height={1} fill={s} />
      {/* drawstring */}
      <rect x={14} y={34} width={4} height={1} fill={accent || '#fff'} />
      <rect x={14} y={35} width={1} height={2} fill={accent || '#fff'} />
      <rect x={17} y={35} width={1} height={2} fill={accent || '#fff'} />
      {/* hip */}
      <rect x={8}  y={36} width={16} height={8} fill={b} />
      <rect x={8}  y={36} width={1}  height={8} fill={s} />
      <rect x={23} y={36} width={1}  height={8} fill={s} />
      <rect x={15} y={36} width={1} height={8} fill={s} opacity="0.5" />
      <rect x={16} y={36} width={1} height={8} fill={s} opacity="0.5" />
      {/* legs */}
      <rect x={10} y={44} width={5} height={14} fill={b} />
      <rect x={17} y={44} width={5} height={14} fill={b} />
      <rect x={10} y={44} width={1} height={14} fill={s} />
      <rect x={14} y={44} width={1} height={14} fill={s} />
      <rect x={17} y={44} width={1} height={14} fill={s} />
      <rect x={21} y={44} width={1} height={14} fill={s} />
      {/* ankle cuffs */}
      <rect x={10} y={58} width={5} height={2} fill={s} />
      <rect x={17} y={58} width={5} height={2} fill={s} />
      {/* side stripes */}
      {accent && (
        <g>
          <rect x={11} y={36} width={1} height={22} fill={accent} />
          <rect x={21} y={36} width={1} height={22} fill={accent} />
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
      <rect x={10} y={47} width={3} height={4} fill={s} />
      <rect x={11} y={48} width={1} height={2} fill={b} />
      <rect x={19} y={47} width={3} height={4} fill={s} />
      <rect x={20} y={48} width={1} height={2} fill={b} />
      <rect x={11} y={51} width={1} height={1} fill={s} />
      <rect x={20} y={51} width={1} height={1} fill={s} />
    </g>
  ),
});

const Shorts = (b, s, accent) => ({
  under: () => (
    <g>
      <rect x={8}  y={33} width={16} height={2} fill={b} />
      <rect x={8}  y={33} width={16} height={1} fill={s} />
      <rect x={8}  y={35} width={16} height={9} fill={b} />
      <rect x={8}  y={35} width={1}  height={9} fill={s} />
      <rect x={23} y={35} width={1}  height={9} fill={s} />
      <rect x={15} y={35} width={1} height={9} fill={s} />
      <rect x={16} y={35} width={1} height={9} fill={s} />
      {/* thigh portion */}
      <rect x={10} y={44} width={5} height={7} fill={b} />
      <rect x={17} y={44} width={5} height={7} fill={b} />
      <rect x={10} y={44} width={1} height={7} fill={s} />
      <rect x={14} y={44} width={1} height={7} fill={s} />
      <rect x={17} y={44} width={1} height={7} fill={s} />
      <rect x={21} y={44} width={1} height={7} fill={s} />
      {/* baggy hem */}
      <rect x={10} y={50} width={5} height={1} fill={s} />
      <rect x={17} y={50} width={5} height={1} fill={s} />
      {accent && (
        <g>
          <rect x={11} y={48} width={3} height={1} fill={accent} />
          <rect x={18} y={48} width={3} height={1} fill={accent} />
        </g>
      )}
    </g>
  ),
});

const BOTTOMS = [
  { id:'jeans-blue',  name:'청바지',       category:'bottoms', ...Jeans('#3a5a8a','#1a3a6a') },
  { id:'jeans-black', name:'검은 청바지',  category:'bottoms', ...Jeans('#1a1a22','#000') },
  { id:'jeans-light', name:'라이트 진',    category:'bottoms', ...Jeans('#7aa0c4','#3a5a8a') },
  { id:'cargo-beige', name:'베이지 카고',  category:'bottoms', ...Cargo('#a8946a','#6a5a3a') },
  { id:'cargo-blk',   name:'검은 카고',    category:'bottoms', ...Cargo('#3a3a3a','#1a1a1a') },
  { id:'cargo-grn',   name:'카키 카고',    category:'bottoms', ...Cargo('#5a6a3a','#3a4a20') },
  { id:'jog-gray',    name:'회색 조거',    category:'bottoms', ...Joggers('#7a7a7a','#4a4a4a','#fff') },
  { id:'jog-black',   name:'검은 조거',    category:'bottoms', ...Joggers('#1a1a1a','#000','#c93b2f') },
  { id:'sh-denim',    name:'데님 반바지',  category:'bottoms', ...Shorts('#3a5a8a','#1a3a6a') },
  { id:'sh-bball',    name:'농구 반바지',  category:'bottoms', ...Shorts('#c93b2f','#8a2820','#fff') },
  { id:'sh-khaki',    name:'카키 반바지',  category:'bottoms', ...Shorts('#a8946a','#6a5a3a') },
  { id:'slacks',      name:'슬랙스',       category:'bottoms', ...{
    under: () => (
      <g>
        {PantsBody('#3a3a4a','#1a1a22')}
        <rect x={15} y={35} width={2} height={1} fill="#fff" opacity="0.1" />
      </g>
    ),
  }},
];

// ============================================================
// SHOES (under layer)
// ============================================================

const Sneaker = (b, s, sole = '#fff', laces = '#fff') => {
  const foot = (xOff) => (
    <g>
      <rect x={xOff} y={59} width={6} height={3} fill={b} />
      <rect x={xOff} y={59} width={1} height={3} fill={s} />
      <rect x={xOff} y={59} width={6} height={1} fill={s} />
      <rect x={xOff+4} y={60} width={2} height={2} fill={s} />
      <rect x={xOff} y={62} width={6} height={1} fill={sole} />
      <rect x={xOff+1} y={60} width={2} height={1} fill={laces} />
      <rect x={xOff+1} y={61} width={1} height={1} fill={laces} />
      {/* swoosh accent */}
      <rect x={xOff+2} y={61} width={2} height={1} fill={laces} opacity="0.6" />
    </g>
  );
  return { under: () => (<g>{foot(9)}{foot(17)}</g>) };
};

const HighTop = (b, s, sole = '#fff') => {
  const foot = (xOff) => (
    <g>
      <rect x={xOff+1} y={56} width={4} height={4} fill={b} />
      <rect x={xOff+1} y={56} width={1} height={4} fill={s} />
      <rect x={xOff+4} y={56} width={1} height={4} fill={s} />
      <rect x={xOff} y={59} width={6} height={3} fill={b} />
      <rect x={xOff} y={59} width={1} height={3} fill={s} />
      <rect x={xOff+4} y={60} width={2} height={2} fill={s} />
      <rect x={xOff} y={62} width={6} height={1} fill={sole} />
      <rect x={xOff+2} y={57} width={2} height={1} fill="#fff" />
      <rect x={xOff+2} y={59} width={2} height={1} fill="#fff" />
    </g>
  );
  return { under: () => (<g>{foot(9)}{foot(17)}</g>) };
};

const Boot = (b, s) => {
  const foot = (xOff) => (
    <g>
      <rect x={xOff+1} y={52} width={4} height={8} fill={b} />
      <rect x={xOff+1} y={52} width={1} height={8} fill={s} />
      <rect x={xOff+4} y={52} width={1} height={8} fill={s} />
      <rect x={xOff+1} y={52} width={4} height={1} fill={s} />
      <rect x={xOff} y={59} width={6} height={3} fill={b} />
      <rect x={xOff} y={59} width={1} height={3} fill={s} />
      <rect x={xOff+4} y={60} width={2} height={2} fill={s} />
      <rect x={xOff} y={62} width={6} height={1} fill="#000" />
      <rect x={xOff+2} y={53} width={2} height={1} fill="#fff" />
      <rect x={xOff+2} y={55} width={2} height={1} fill="#fff" />
      <rect x={xOff+2} y={57} width={2} height={1} fill="#fff" />
    </g>
  );
  return { under: () => (<g>{foot(9)}{foot(17)}</g>) };
};

const DressShoe = (b, s) => {
  const foot = (xOff) => (
    <g>
      <rect x={xOff} y={60} width={6} height={2} fill={b} />
      <rect x={xOff} y={60} width={1} height={2} fill={s} />
      <rect x={xOff+5} y={60} width={1} height={2} fill={s} />
      <rect x={xOff+3} y={60} width={3} height={1} fill={s} />
      <rect x={xOff} y={62} width={6} height={1} fill="#000" />
      <rect x={xOff+1} y={60} width={2} height={1} fill="#fff" opacity="0.3" />
    </g>
  );
  return { under: () => (<g>{foot(9)}{foot(17)}</g>) };
};

const Sandal = (b) => {
  const foot = (xOff) => (
    <g>
      <rect x={xOff} y={61} width={6} height={1} fill={b} />
      <rect x={xOff+2} y={60} width={1} height={1} fill={b} />
      <rect x={xOff} y={62} width={6} height={1} fill="#000" />
    </g>
  );
  return { under: () => (<g>{foot(9)}{foot(17)}</g>) };
};

const SHOES = [
  { id:'sn-white',   name:'흰 운동화',   category:'shoes', ...Sneaker('#f0f0f0','#b8b8b8','#fff','#1a1a1a') },
  { id:'sn-black',   name:'검은 운동화', category:'shoes', ...Sneaker('#1a1a1a','#000','#fff','#fff') },
  { id:'sn-red',     name:'빨간 운동화', category:'shoes', ...Sneaker('#c93b2f','#8a2820','#fff','#fff') },
  { id:'sn-yellow',  name:'노랑 운동화', category:'shoes', ...Sneaker('#ffd84a','#c8a020','#000','#000') },
  { id:'ht-black',   name:'검정 하이탑', category:'shoes', ...HighTop('#1a1a1a','#000','#fff') },
  { id:'ht-red',     name:'빨강 하이탑', category:'shoes', ...HighTop('#c93b2f','#8a2820','#fff') },
  { id:'cv-red',     name:'레드 컨버스', category:'shoes', ...HighTop('#a4322a','#6a1c14','#f4f0e0') },
  { id:'boot-brn',   name:'갈색 부츠',   category:'shoes', ...Boot('#7a4a2a','#4a2818') },
  { id:'boot-blk',   name:'검정 부츠',   category:'shoes', ...Boot('#1a1a1a','#000') },
  { id:'dress-blk',  name:'검정 구두',   category:'shoes', ...DressShoe('#1a1a1a','#000') },
  { id:'dress-brn',  name:'갈색 구두',   category:'shoes', ...DressShoe('#5a3a22','#2a1810') },
  { id:'sandal',     name:'슬리퍼',     category:'shoes', ...Sandal('#5a3a22') },
];

// ============================================================
// OUTERWEAR (body in under-layer, long sleeves in over-layer)
// ============================================================

const JacketBody = (b, s, opts = {}) => (
  <g>
    {/* body — cols 8-23 rows 21-38 (slightly wider than shirt) */}
    <rect x={8}  y={21} width={16} height={18} fill={b} />
    <rect x={8}  y={21} width={1}  height={18} fill={s} />
    <rect x={23} y={21} width={1}  height={18} fill={s} />
    {/* hem */}
    <rect x={8}  y={38} width={16} height={1} fill={s} />
    {/* collar / lapel */}
    {opts.lapel !== false && (
      <g>
        <rect x={12} y={20} width={3} height={2} fill={b} />
        <rect x={18} y={20} width={3} height={2} fill={b} />
        <rect x={13} y={22} width={2} height={3} fill={opts.lapelDark || DARK} />
        <rect x={18} y={22} width={2} height={3} fill={opts.lapelDark || DARK} />
      </g>
    )}
    {/* zipper */}
    {opts.zip && (
      <g>
        <rect x={15} y={21} width={1} height={18} fill={s} />
        <rect x={16} y={21} width={1} height={18} fill={opts.zip} />
        <rect x={16} y={21} width={1} height={1}  fill="#fff" />
      </g>
    )}
    {/* buttons row */}
    {opts.buttons && (
      <g>
        <rect x={16} y={24} width={1} height={1} fill={opts.buttons} />
        <rect x={16} y={28} width={1} height={1} fill={opts.buttons} />
        <rect x={16} y={32} width={1} height={1} fill={opts.buttons} />
        <rect x={16} y={36} width={1} height={1} fill={opts.buttons} />
      </g>
    )}
    {/* chest pockets */}
    {opts.pockets && (
      <g>
        <rect x={10} y={24} width={3} height={3} fill={s} />
        <rect x={19} y={24} width={3} height={3} fill={s} />
        <rect x={10} y={24} width={3} height={1} fill={b} opacity="0.6" />
        <rect x={19} y={24} width={3} height={1} fill={b} opacity="0.6" />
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
      <rect x={10} y={23} width={1} height={10} fill="#fff" opacity="0.15" />
      <rect x={11} y={31} width={1} height={1} fill={zip} />
      <rect x={20} y={31} width={1} height={1} fill={zip} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const HoodieZip = (b, s, accent = '#fff') => ({
  under: () => (
    <g>
      {/* simple hood collar fold around neck (no rabbit ears) */}
      <rect x={10} y={19} width={12} height={3} fill={b} />
      <rect x={10} y={19} width={1}  height={3} fill={s} />
      <rect x={21} y={19} width={1}  height={3} fill={s} />
      <rect x={14} y={20} width={4}  height={2} fill={s} />
      {/* body */}
      <rect x={8}  y={21} width={16} height={18} fill={b} />
      <rect x={8}  y={21} width={1}  height={18} fill={s} />
      <rect x={23} y={21} width={1}  height={18} fill={s} />
      {/* center zip */}
      <rect x={15} y={21} width={1} height={18} fill={s} />
      <rect x={16} y={21} width={1} height={18} fill={accent} />
      {/* pocket */}
      <rect x={10} y={30} width={12} height={5} fill={s} opacity="0.45" />
      <rect x={10} y={30} width={12} height={1} fill={s} />
      {/* drawstring */}
      <rect x={14} y={22} width={1} height={3} fill={accent} />
      <rect x={17} y={22} width={1} height={3} fill={accent} />
      {/* hem */}
      <rect x={8}  y={38} width={16} height={1} fill={s} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const Blazer = (b, s, accent = '#ffd84a') => ({
  under: () => (
    <g>
      {JacketBody(b, s, { pockets: false, buttons: '#1a1a1a' })}
      {/* big notched lapels */}
      <rect x={11} y={20} width={3} height={2} fill={b} />
      <rect x={18} y={20} width={3} height={2} fill={b} />
      <rect x={12} y={22} width={3} height={6} fill="#1a1a1a" />
      <rect x={17} y={22} width={3} height={6} fill="#1a1a1a" />
      <rect x={14} y={28} width={1} height={2} fill="#1a1a1a" opacity="0.4" />
      <rect x={17} y={28} width={1} height={2} fill="#1a1a1a" opacity="0.4" />
      {/* pocket square */}
      <rect x={11} y={26} width={2} height={2} fill={accent} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const Varsity = (b, s, sleeve, slShade) => ({
  under: () => (
    <g>
      <rect x={9}  y={21} width={14} height={18} fill={b} />
      <rect x={9}  y={21} width={1}  height={18} fill={s} />
      <rect x={22} y={21} width={1}  height={18} fill={s} />
      <rect x={9}  y={38} width={14} height={1} fill={sleeve} />
      {/* ribbed knit collar */}
      <rect x={12} y={20} width={8} height={2} fill={sleeve} />
      <rect x={12} y={20} width={8} height={1} fill={slShade} />
      {/* big letter "T" */}
      <rect x={13} y={25} width={6} height={1} fill={sleeve} />
      <rect x={15} y={25} width={2} height={8} fill={sleeve} />
      {/* button placket */}
      <rect x={15} y={22} width={2} height={16} fill={s} />
      {/* buttons */}
      <rect x={16} y={24} width={1} height={1} fill="#ffd84a" />
      <rect x={16} y={28} width={1} height={1} fill="#ffd84a" />
      <rect x={16} y={32} width={1} height={1} fill="#ffd84a" />
    </g>
  ),
  over: () => LongSleeves(sleeve, slShade),
});

const Puffer = (b, s) => ({
  under: () => (
    <g>
      <rect x={8}  y={20} width={16} height={19} fill={b} />
      <rect x={8}  y={20} width={1}  height={19} fill={s} />
      <rect x={23} y={20} width={1}  height={19} fill={s} />
      {/* quilt horizontal seams */}
      <rect x={8}  y={24} width={16} height={1} fill={s} />
      <rect x={8}  y={28} width={16} height={1} fill={s} />
      <rect x={8}  y={32} width={16} height={1} fill={s} />
      <rect x={8}  y={36} width={16} height={1} fill={s} />
      {/* puffy chunk highlights */}
      <rect x={10} y={21} width={4} height={1} fill="#fff" opacity="0.22" />
      <rect x={18} y={21} width={4} height={1} fill="#fff" opacity="0.22" />
      {/* zip */}
      <rect x={15} y={20} width={1} height={19} fill={s} />
      <rect x={16} y={20} width={1} height={19} fill="#c0c0c0" />
      {/* collar high */}
      <rect x={11} y={19} width={10} height={2} fill={b} />
      <rect x={11} y={19} width={10} height={1} fill={s} />
    </g>
  ),
  over: () => (
    <g>
      {/* sleeves with quilt seams */}
      {LongSleeves(b, s)}
      <rect x={22} y={25} width={3} height={1} fill={s} />
      <rect x={22} y={29} width={3} height={1} fill={s} />
      <rect x={22} y={34} width={3} height={1} fill={s} />
    </g>
  ),
});

const TrenchCoat = (b, s) => ({
  under: () => (
    <g>
      {/* long body extending to thighs */}
      <rect x={8}  y={21} width={16} height={26} fill={b} />
      <rect x={8}  y={21} width={1}  height={26} fill={s} />
      <rect x={23} y={21} width={1}  height={26} fill={s} />
      {/* lapels */}
      <rect x={11} y={20} width={3} height={3} fill={b} />
      <rect x={18} y={20} width={3} height={3} fill={b} />
      <rect x={11} y={22} width={1} height={2} fill={s} />
      <rect x={20} y={22} width={1} height={2} fill={s} />
      {/* belt */}
      <rect x={8}  y={32} width={16} height={2} fill={s} />
      <rect x={15} y={32} width={2} height={2} fill="#ffd84a" />
      {/* button rows */}
      <rect x={13} y={26} width={1} height={1} fill="#1a1a1a" />
      <rect x={18} y={26} width={1} height={1} fill="#1a1a1a" />
      <rect x={13} y={37} width={1} height={1} fill="#1a1a1a" />
      <rect x={18} y={37} width={1} height={1} fill="#1a1a1a" />
      {/* shoulder cape */}
      <rect x={9}  y={22} width={14} height={2} fill={s} />
      {/* hem */}
      <rect x={8}  y={46} width={16} height={1} fill={s} />
    </g>
  ),
  over: () => LongSleeves(b, s),
});

const BomberJacket = (b, s, knit) => ({
  under: () => (
    <g>
      <rect x={8}  y={21} width={16} height={16} fill={b} />
      <rect x={8}  y={21} width={1}  height={16} fill={s} />
      <rect x={23} y={21} width={1}  height={16} fill={s} />
      {/* ribbed collar */}
      <rect x={11} y={19} width={10} height={2} fill={knit} />
      <rect x={11} y={20} width={10} height={1} fill={s} />
      {/* ribbed hem */}
      <rect x={8}  y={37} width={16} height={2} fill={knit} />
      <rect x={8}  y={38} width={16} height={1} fill={s} />
      {/* center zip */}
      <rect x={15} y={21} width={1} height={16} fill={s} />
      <rect x={16} y={21} width={1} height={16} fill="#c0c0c0" />
      {/* chest patches */}
      <rect x={10} y={24} width={3} height={2} fill={knit} />
      <rect x={19} y={24} width={3} height={2} fill="#ffd84a" />
    </g>
  ),
  over: () => (
    <g>
      {LongSleeves(b, s)}
      {/* ribbed cuffs */}
      <rect x={5}  y={32} width={3} height={1} fill={knit} />
      <rect x={22} y={38} width={3} height={2} fill={knit} />
    </g>
  ),
});

const Vest = (b, s) => ({
  under: () => (
    <g>
      <rect x={9}  y={21} width={14} height={17} fill={b} />
      <rect x={9}  y={21} width={1}  height={17} fill={s} />
      <rect x={22} y={21} width={1}  height={17} fill={s} />
      {/* hem */}
      <rect x={9}  y={37} width={14} height={1} fill={s} />
      {/* center buttons */}
      <rect x={15} y={22} width={2} height={16} fill={s} />
      <rect x={16} y={24} width={1} height={1} fill="#ffd84a" />
      <rect x={16} y={28} width={1} height={1} fill="#ffd84a" />
      <rect x={16} y={32} width={1} height={1} fill="#ffd84a" />
      {/* lapels */}
      <rect x={13} y={21} width={2} height={4} fill={s} />
      <rect x={17} y={21} width={2} height={4} fill={s} />
      {/* welt pockets */}
      <rect x={10} y={29} width={3} height={1} fill={s} />
      <rect x={19} y={29} width={3} height={1} fill={s} />
    </g>
  ),
});

const OUTERWEAR = [
  { id:'denim-jkt',    name:'데님 자켓',     category:'outerwear', ...DenimJacket('#5a82b8','#2e5288') },
  { id:'leather-blk',  name:'검정 가죽',     category:'outerwear', ...LeatherJacket('#1a1a1a','#000','#c0c0c0') },
  { id:'leather-brn',  name:'갈색 가죽',     category:'outerwear', ...LeatherJacket('#5a3a22','#2a1810','#c0c0c0') },
  { id:'hood-zip-gry', name:'회색 집업',     category:'outerwear', ...HoodieZip('#7a7a7a','#4a4a4a','#fff') },
  { id:'hood-zip-blk', name:'검정 집업',     category:'outerwear', ...HoodieZip('#1a1a1a','#000','#fff') },
  { id:'hood-zip-red', name:'빨강 집업',     category:'outerwear', ...HoodieZip('#c93b2f','#8a2820','#fff') },
  { id:'bomber-blk',   name:'봄버 자켓',     category:'outerwear', ...BomberJacket('#1a1a1a','#000','#3a3a3a') },
  { id:'bomber-grn',   name:'카키 봄버',     category:'outerwear', ...BomberJacket('#5a6a3a','#3a4a20','#3a3a22') },
  { id:'blazer-blk',   name:'검정 블레이저', category:'outerwear', ...Blazer('#1a1a22','#000','#ffd84a') },
  { id:'varsity',      name:'바시티 자켓',   category:'outerwear', ...Varsity('#2a3a6a','#1a2848','#f0f0f0','#b8b8b8') },
  { id:'puffer-blk',   name:'검정 패딩',     category:'outerwear', ...Puffer('#1a1a1a','#000') },
  { id:'trench',       name:'트렌치 코트',   category:'outerwear', ...TrenchCoat('#a8946a','#6a5a3a') },
];

// ============================================================
// HATS (over-layer)
// ============================================================

const Cap = (b, s, brim, logo) => ({
  over: () => (
    <g>
      <rect x={9}  y={4} width={14} height={5} fill={b} />
      <rect x={9}  y={4} width={1}  height={5} fill={s} />
      <rect x={22} y={4} width={1}  height={5} fill={s} />
      <rect x={10} y={3} width={12} height={1} fill={b} />
      <rect x={11} y={2} width={10} height={1} fill={b} />
      {/* brim */}
      <rect x={9}  y={9} width={14} height={1} fill={brim || b} />
      <rect x={8}  y={10} width={16} height={1} fill={brim || s} />
      {logo && <rect x={15} y={6} width={2} height={2} fill={logo} />}
    </g>
  ),
});

const Snapback = (b, s, accent) => ({
  over: () => (
    <g>
      <rect x={9}  y={4} width={14} height={5} fill={b} />
      <rect x={9}  y={4} width={1}  height={5} fill={s} />
      <rect x={22} y={4} width={1}  height={5} fill={s} />
      <rect x={10} y={3} width={12} height={1} fill={b} />
      <rect x={11} y={2} width={10} height={1} fill={b} />
      {/* flat brim — 2 rows */}
      <rect x={8}  y={9}  width={16} height={2} fill={b} />
      <rect x={8}  y={10} width={16} height={1} fill={s} />
      {/* logo + tag */}
      <rect x={14} y={6} width={4} height={2} fill={accent} />
      <rect x={22} y={5} width={2} height={2} fill={accent} />
    </g>
  ),
});

const Beanie = (b, s, cuff) => ({
  over: () => (
    <g>
      <rect x={9}  y={4} width={14} height={5} fill={b} />
      <rect x={10} y={3} width={12} height={1} fill={b} />
      <rect x={11} y={2} width={10} height={1} fill={b} />
      {/* cuff fold */}
      <rect x={9}  y={8} width={14} height={2} fill={cuff || s} />
      <rect x={9}  y={9} width={14} height={1} fill={s} />
      {/* knit texture */}
      {[3,5,7].map((y, i) => (
        <rect key={i} x={10} y={y} width={12} height={1} fill={s} opacity="0.25" />
      ))}
      {/* pom-pom */}
      <rect x={15} y={1} width={2} height={1} fill={cuff || s} />
    </g>
  ),
});

const Bucket = (b, s) => ({
  over: () => (
    <g>
      {/* crown — rounded cylinder */}
      <rect x={10} y={3} width={12} height={1} fill={b} />
      <rect x={9}  y={4} width={14} height={4} fill={b} />
      {/* crown shading */}
      <rect x={9}  y={4} width={1} height={4} fill={s} />
      <rect x={22} y={4} width={1} height={4} fill={s} />
      <rect x={10} y={3} width={1} height={1} fill={s} />
      <rect x={21} y={3} width={1} height={1} fill={s} />
      <rect x={10} y={4} width={12} height={1} fill="#fff" opacity="0.12" />
      {/* hat band */}
      <rect x={9}  y={7} width={14} height={1} fill={s} />
      {/* wide flat brim, slight downturn */}
      <rect x={7}  y={8} width={18} height={1} fill={b} />
      <rect x={6}  y={9} width={20} height={1} fill={b} />
      <rect x={6}  y={9} width={20} height={1} fill={s} opacity="0.5" />
    </g>
  ),
});

const Fedora = (b, s, band) => ({
  over: () => (
    <g>
      {/* crown — full head width */}
      <rect x={9}  y={3} width={14} height={5} fill={b} />
      <rect x={9}  y={3} width={1}  height={5} fill={s} />
      <rect x={22} y={3} width={1}  height={5} fill={s} />
      {/* center crown pinch */}
      <rect x={15} y={3} width={2} height={4} fill={s} opacity="0.6" />
      <rect x={10} y={3} width={3} height={1} fill="#fff" opacity="0.15" />
      <rect x={19} y={3} width={3} height={1} fill="#fff" opacity="0.15" />
      {/* hat band */}
      <rect x={9}  y={7} width={14} height={1} fill={band} />
      {/* brim — slightly wider than crown */}
      <rect x={8}  y={8} width={16} height={1} fill={b} />
      <rect x={7}  y={9} width={18} height={1} fill={b} />
      <rect x={7}  y={9} width={18} height={1} fill={s} opacity="0.4" />
      {/* edge curl-up */}
      <rect x={6}  y={8} width={1} height={1} fill={b} />
      <rect x={25} y={8} width={1} height={1} fill={b} />
    </g>
  ),
});

const Cowboy = (b, s, band = '#1a0e08') => ({
  over: () => (
    <g>
      {/* wide curled brim */}
      <rect x={6}  y={8} width={20} height={2} fill={b} />
      <rect x={6}  y={9} width={20} height={1} fill={s} />
      {/* curled-up tips */}
      <rect x={5}  y={7} width={2} height={2} fill={b} />
      <rect x={25} y={7} width={2} height={2} fill={b} />
      <rect x={5}  y={7} width={1} height={2} fill={s} />
      <rect x={26} y={7} width={1} height={2} fill={s} />
      {/* tall crown — full head width */}
      <rect x={9}  y={3} width={14} height={5} fill={b} />
      <rect x={9}  y={3} width={1}  height={5} fill={s} />
      <rect x={22} y={3} width={1}  height={5} fill={s} />
      {/* pinched cattleman crease */}
      <rect x={13} y={3} width={1} height={4} fill={s} />
      <rect x={18} y={3} width={1} height={4} fill={s} />
      <rect x={15} y={3} width={2} height={1} fill={s} />
      {/* hat band */}
      <rect x={9}  y={7} width={14} height={1} fill={band} />
      <rect x={15} y={7} width={2} height={1} fill="#c8a020" />
      {/* brim top highlight */}
      <rect x={8}  y={8} width={16} height={1} fill="#fff" opacity="0.08" />
    </g>
  ),
});

const Crown = () => ({
  over: () => (
    <g>
      {/* wide band */}
      <rect x={9}  y={6} width={14} height={2} fill="#f4c43a" />
      <rect x={9}  y={7} width={14} height={1} fill="#a8881a" />
      {/* 5 spikes — outer pair shorter, center tallest */}
      <rect x={9}  y={5} width={2} height={1} fill="#f4c43a" />
      <rect x={9}  y={4} width={1} height={1} fill="#f4c43a" />

      <rect x={12} y={3} width={2} height={3} fill="#f4c43a" />
      <rect x={12} y={3} width={1} height={1} fill="#fde066" />

      <rect x={15} y={2} width={2} height={4} fill="#f4c43a" />
      <rect x={15} y={2} width={1} height={1} fill="#fde066" />

      <rect x={18} y={3} width={2} height={3} fill="#f4c43a" />
      <rect x={18} y={3} width={1} height={1} fill="#fde066" />

      <rect x={21} y={4} width={1} height={1} fill="#f4c43a" />
      <rect x={21} y={5} width={2} height={1} fill="#f4c43a" />
      {/* center gem */}
      <rect x={15} y={6} width={2} height={1} fill="#e54d6b" />
      <rect x={15} y={6} width={1} height={1} fill="#fbb3c1" />
    </g>
  ),
});

const Headphones = (b, s) => ({
  over: () => (
    <g>
      {/* top arc band crossing skull */}
      <rect x={11} y={1} width={10} height={1} fill={b} />
      <rect x={10} y={2} width={1}  height={1} fill={b} />
      <rect x={21} y={2} width={1}  height={1} fill={b} />
      <rect x={9}  y={3} width={1}  height={2} fill={b} />
      <rect x={22} y={3} width={1}  height={2} fill={b} />
      {/* outer band shading */}
      <rect x={11} y={1} width={10} height={1} fill={s} opacity="0.5" />
      {/* ear cups sit over ears (cols 9 / 22 at y=13-15) */}
      <rect x={6}  y={11} width={4} height={5} fill={b} />
      <rect x={22} y={11} width={4} height={5} fill={b} />
      {/* cup shading */}
      <rect x={6}  y={11} width={1} height={5} fill={s} />
      <rect x={9}  y={11} width={1} height={5} fill={s} />
      <rect x={22} y={11} width={1} height={5} fill={s} />
      <rect x={25} y={11} width={1} height={5} fill={s} />
      <rect x={6}  y={15} width={4} height={1} fill={s} />
      <rect x={22} y={15} width={4} height={1} fill={s} />
      {/* cushion ring */}
      <rect x={7}  y={12} width={2} height={3} fill={s} opacity="0.5" />
      <rect x={23} y={12} width={2} height={3} fill={s} opacity="0.5" />
      {/* LED indicator */}
      <rect x={7}  y={14} width={1} height={1} fill="#44ccff" />
      <rect x={24} y={14} width={1} height={1} fill="#44ccff" />
    </g>
  ),
});

const Durag = (b) => ({
  over: () => (
    <g>
      <rect x={9}  y={4} width={14} height={5} fill={b} />
      <rect x={10} y={3} width={12} height={1} fill={b} />
      <rect x={11} y={2} width={10} height={1} fill={b} />
      <rect x={22} y={6} width={4} height={3} fill={b} />
      <rect x={24} y={9} width={3} height={2} fill={b} />
      <rect x={11} y={5} width={4} height={1} fill="#fff" opacity="0.18" />
    </g>
  ),
});

const Bandana = (b, a) => ({
  over: () => (
    <g>
      <rect x={9}  y={5} width={14} height={3} fill={b} />
      <rect x={9}  y={5} width={14} height={1} fill={a} />
      {/* paisley dots */}
      <rect x={11} y={6} width={1} height={1} fill={a} />
      <rect x={14} y={6} width={1} height={1} fill={a} />
      <rect x={17} y={6} width={1} height={1} fill={a} />
      <rect x={20} y={6} width={1} height={1} fill={a} />
      {/* tied knot */}
      <rect x={7}  y={7} width={2} height={2} fill={b} />
      <rect x={7}  y={9} width={3} height={1} fill={b} />
    </g>
  ),
});

const HATS = [
  { id:'cap-black',  name:'검정 캡',   category:'hat', ...Cap('#1a1a1a','#000','#000','#fff') },
  { id:'cap-red',    name:'빨강 캡',   category:'hat', ...Cap('#c93b2f','#8a2820','#8a2820','#fff') },
  { id:'cap-white',  name:'흰 캡',     category:'hat', ...Cap('#f0f0f0','#b8b8b8','#b8b8b8','#1a1a1a') },
  { id:'snapback',   name:'스냅백',    category:'hat', ...Snapback('#1a1a1a','#000','#ffd84a') },
  { id:'beanie-blk', name:'검정 비니', category:'hat', ...Beanie('#1a1a1a','#000','#3a3a3a') },
  { id:'beanie-red', name:'빨강 비니', category:'hat', ...Beanie('#c93b2f','#8a2820','#e87060') },
  { id:'bucket',     name:'버킷햇',    category:'hat', ...Bucket('#a8946a','#6a5a3a') },
  { id:'fedora',     name:'페도라',    category:'hat', ...Fedora('#3a2a1e','#1a0e08','#c93b2f') },
  { id:'cowboy',     name:'카우보이',  category:'hat', ...Cowboy('#7a4a2a','#4a2818') },
  { id:'crown',      name:'왕관',      category:'hat', ...Crown() },
  { id:'headphones', name:'헤드폰',    category:'hat', ...Headphones('#1a1a1a','#3a3a3a') },
  { id:'durag',      name:'두렉',      category:'hat', ...Durag('#1a1a1a') },
];

// ============================================================
// ACCESSORIES (over-layer)
// ============================================================

const Sunglasses = (frame, lens) => ({
  over: () => (
    <g>
      <rect x={15} y={13} width={2} height={1} fill={frame} />
      <rect x={11} y={12} width={4} height={3} fill={frame} />
      <rect x={17} y={12} width={4} height={3} fill={frame} />
      <rect x={12} y={13} width={2} height={1} fill={lens} />
      <rect x={18} y={13} width={2} height={1} fill={lens} />
      <rect x={12} y={13} width={1} height={1} fill="#fff" opacity="0.7" />
      <rect x={18} y={13} width={1} height={1} fill="#fff" opacity="0.7" />
    </g>
  ),
});

const RoundGlasses = (frame) => ({
  over: () => (
    <g>
      <rect x={11} y={12} width={4} height={3} fill={frame} />
      <rect x={17} y={12} width={4} height={3} fill={frame} />
      <rect x={12} y={13} width={2} height={1} fill="#fff" />
      <rect x={18} y={13} width={2} height={1} fill="#fff" />
      <rect x={15} y={13} width={2} height={1} fill={frame} />
    </g>
  ),
});

const Mask = (b, s) => ({
  over: () => (
    <g>
      <rect x={11} y={14} width={10} height={5} fill={b} />
      <rect x={11} y={14} width={10} height={1} fill={s} />
      <rect x={11} y={18} width={10} height={1} fill={s} />
      <rect x={11} y={14} width={1}  height={5} fill={s} />
      <rect x={20} y={14} width={1}  height={5} fill={s} />
      <rect x={9}  y={14} width={2}  height={1} fill={s} />
      <rect x={21} y={14} width={2}  height={1} fill={s} />
    </g>
  ),
});

const Chain = (col) => ({
  over: () => (
    <g>
      <rect x={12} y={20} width={2} height={1} fill={col} />
      <rect x={18} y={20} width={2} height={1} fill={col} />
      <rect x={11} y={21} width={2} height={1} fill={col} />
      <rect x={19} y={21} width={2} height={1} fill={col} />
      <rect x={11} y={22} width={1} height={1} fill={col} />
      <rect x={20} y={22} width={1} height={1} fill={col} />
      <rect x={12} y={23} width={1} height={1} fill={col} />
      <rect x={19} y={23} width={1} height={1} fill={col} />
      <rect x={13} y={24} width={1} height={1} fill={col} />
      <rect x={18} y={24} width={1} height={1} fill={col} />
      <rect x={14} y={25} width={4} height={1} fill={col} />
      <rect x={15} y={26} width={2} height={2} fill={col} />
    </g>
  ),
});

const DiamondChain = (col) => ({
  over: () => (
    <g>
      {Chain(col).over()}
      <rect x={14} y={26} width={4} height={3} fill={col} />
      <rect x={15} y={27} width={2} height={1} fill="#88ccff" />
      <rect x={15} y={27} width={1} height={1} fill="#fff" />
    </g>
  ),
});

const Watch = (b, s, face) => ({
  over: () => (
    <g>
      <rect x={22} y={37} width={3} height={3} fill={b} />
      <rect x={22} y={37} width={3} height={1} fill={s} />
      <rect x={23} y={38} width={1} height={1} fill={face} />
    </g>
  ),
});

const Mic = (head, stem) => ({
  over: () => (
    <g>
      {/* held just outside right hand */}
      <rect x={26} y={36} width={3} height={4} fill={head} />
      <rect x={26} y={36} width={3} height={1} fill="#fff" opacity="0.5" />
      <rect x={26} y={39} width={3} height={1} fill={stem} />
      <rect x={27} y={40} width={1} height={3} fill={stem} />
      <rect x={27} y={37} width={1} height={1} fill={stem} />
      <rect x={27} y={38} width={1} height={1} fill={stem} />
    </g>
  ),
});

const Earring = (col) => ({
  over: () => (
    <g>
      <rect x={9}  y={15} width={1} height={1} fill={col} />
      <rect x={22} y={15} width={1} height={1} fill={col} />
      <rect x={9}  y={16} width={1} height={1} fill={col} />
      <rect x={22} y={16} width={1} height={1} fill={col} />
    </g>
  ),
});

const ACCESSORIES = [
  { id:'sg-black',   name:'검정 선글',   category:'accessory', ...Sunglasses('#1a1a1a','#0a0a0a') },
  { id:'sg-red',     name:'레드 선글',   category:'accessory', ...Sunglasses('#c93b2f','#5a1a14') },
  { id:'sg-mirror',  name:'미러 선글',   category:'accessory', ...Sunglasses('#1a1a1a','#88ccff') },
  { id:'glass-rd',   name:'골드 안경',   category:'accessory', ...RoundGlasses('#c8a020') },
  { id:'glass-sq',   name:'검정 안경',   category:'accessory', ...RoundGlasses('#1a1a1a') },
  { id:'chain-gold', name:'골드 체인',   category:'accessory', ...Chain('#f4c43a') },
  { id:'chain-slv',  name:'실버 체인',   category:'accessory', ...Chain('#c0c0c0') },
  { id:'chain-dmd',  name:'다이아 체인', category:'accessory', ...DiamondChain('#f4c43a') },
  { id:'watch-gold', name:'골드 시계',   category:'accessory', ...Watch('#f4c43a','#a8801a','#fff') },
  { id:'mask-blk',   name:'검정 마스크', category:'accessory', ...Mask('#1a1a1a','#000') },
  { id:'mic',        name:'마이크',      category:'accessory', ...Mic('#c0c0c0','#1a1a1a') },
  { id:'earring',    name:'골드 귀걸이', category:'accessory', ...Earring('#f4c43a') },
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
