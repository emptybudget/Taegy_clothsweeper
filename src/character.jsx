/* global React, P, PixelCanvas */

// Character logical canvas size
const CH_W = 32;
const CH_H = 64;

// Skin tones (light/shade/dark)
const SKIN_TONES = {
  light:  { s: '#fde0c4', S: '#e8b890', D: '#b8835a' },
  medium: { s: '#f4c4a0', S: '#d39870', D: '#a0633e' },
  tan:    { s: '#d9a07a', S: '#a76d4a', D: '#704228' },
  deep:   { s: '#9a6643', S: '#6b3e25', D: '#3f2214' },
};

// Hair colors (main / highlight / root)
const HAIR_TONES = {
  blonde: { h: '#e8c43a', H: '#fde066', R: '#7a5818' },
  black:  { h: '#1a1410', H: '#2e2018', R: '#000000' },
  brown:  { h: '#5a3a22', H: '#8a5e36', R: '#2a1810' },
  red:    { h: '#9a3a1e', H: '#c75a32', R: '#5a1a0e' },
};

const BOXER_STYLES = {
  blueDots: { base: '#a8d4e8', shade: '#6fa3c0', band: '#ffffff', bandShade: '#c8d4dc', dot: '#7a5a3a' },
  redPlaid: { base: '#e3e3e3', shade: '#b8b8b8', band: '#3a2a1e', bandShade: '#1a0e08', dot: '#c93b2f' },
  black:    { base: '#3a3a3a', shade: '#1a1a1a', band: '#7a7a7a', bandShade: '#3a3a3a', dot: '#1a1a1a' },
};

/**
 * Back-body — everything EXCEPT the arms. Renders first so item layers can sit
 * over it before the arms come in on top.
 */
function CharacterBack({ tone = 'light', hair = 'blonde', boxer = 'blueDots' }) {
  const { s: SK, S: SH, D: DK } = SKIN_TONES[tone] || SKIN_TONES.light;
  const { h: HR, H: HL, R: HD } = HAIR_TONES[hair] || HAIR_TONES.blonde;
  const B = BOXER_STYLES[boxer] || BOXER_STYLES.blueDots;

  return (
    <g>
      {/* ============== FEET ============== */}
      <rect x={9}  y={60} width={6} height={3} fill={SK} />
      <rect x={17} y={60} width={6} height={3} fill={SK} />
      <rect x={9}  y={62} width={6} height={1} fill={SH} />
      <rect x={17} y={62} width={6} height={1} fill={SH} />
      <rect x={9}  y={60} width={1} height={3} fill={SH} />
      <rect x={22} y={60} width={1} height={3} fill={SH} />
      <rect x={13} y={60} width={1} height={1} fill={SH} />
      <rect x={21} y={60} width={1} height={1} fill={SH} />

      {/* ============== LEGS — quads + calf definition ============== */}
      {/* thighs (y=44-50) and calves (y=52-59); knee at y=51 */}
      <rect x={10} y={44} width={5} height={16} fill={SK} />
      <rect x={17} y={44} width={5} height={16} fill={SK} />
      {/* outer edge */}
      <rect x={10} y={44} width={1} height={16} fill={SH} />
      <rect x={17} y={44} width={1} height={16} fill={SH} />
      {/* inner edge */}
      <rect x={14} y={44} width={1} height={16} fill={SH} />
      <rect x={21} y={44} width={1} height={16} fill={SH} />
      {/* knee shadow */}
      <rect x={11} y={51} width={3} height={1} fill={SH} opacity="0.7" />
      <rect x={18} y={51} width={3} height={1} fill={SH} opacity="0.7" />
      {/* quad highlight */}
      <rect x={12} y={45} width={2} height={3} fill={'#fff'} opacity="0.08" />
      <rect x={19} y={45} width={2} height={3} fill={'#fff'} opacity="0.08" />
      {/* calf muscle bulge */}
      <rect x={11} y={54} width={2} height={3} fill={'#fff'} opacity="0.06" />
      <rect x={18} y={54} width={2} height={3} fill={'#fff'} opacity="0.06" />

      {/* ============== BOXERS ============== */}
      <rect x={8}  y={33} width={16} height={11} fill={B.base} />
      <rect x={8}  y={33} width={16} height={2}  fill={B.band} />
      <rect x={8}  y={34} width={16} height={1}  fill={B.bandShade} />
      {[9,11,13,15,17,19,21,23].map(x => (
        <rect key={`pl-${x}`} x={x} y={33} width={1} height={1} fill={B.bandShade} />
      ))}
      <rect x={8}  y={35} width={1} height={9} fill={B.shade} />
      <rect x={23} y={35} width={1} height={9} fill={B.shade} />
      <rect x={8}  y={43} width={16} height={1} fill={B.shade} />
      <rect x={15} y={35} width={1} height={8} fill={B.shade} />
      <rect x={16} y={35} width={1} height={8} fill={B.shade} />
      <rect x={15} y={43} width={2} height={1} fill={B.bandShade} />
      <rect x={11} y={40} width={1} height={2} fill={B.shade} opacity="0.6" />
      <rect x={20} y={40} width={1} height={2} fill={B.shade} opacity="0.6" />

      {/* ============== TORSO — pecs + 6-pack abs ============== */}
      <rect x={9}  y={21} width={14} height={12} fill={SK} />
      {/* lats / side shadow */}
      <rect x={9}  y={21} width={1}  height={12} fill={SH} />
      <rect x={22} y={21} width={1}  height={12} fill={SH} />
      <rect x={10} y={28} width={1}  height={5}  fill={SH} opacity="0.45" />
      <rect x={21} y={28} width={1}  height={5}  fill={SH} opacity="0.45" />
      {/* clavicle */}
      <rect x={10} y={21} width={4}  height={1}  fill={SH} opacity="0.55" />
      <rect x={18} y={21} width={4}  height={1}  fill={SH} opacity="0.55" />
      {/* pec under-shadow */}
      <rect x={10} y={25} width={5}  height={1}  fill={SH} />
      <rect x={17} y={25} width={5}  height={1}  fill={SH} />
      <rect x={11} y={26} width={3}  height={1}  fill={SH} opacity="0.45" />
      <rect x={18} y={26} width={3}  height={1}  fill={SH} opacity="0.45" />
      {/* sternum centerline */}
      <rect x={15} y={22} width={2}  height={4}  fill={SH} opacity="0.55" />
      <rect x={15} y={22} width={1}  height={4}  fill={DK} opacity="0.35" />
      {/* nipples */}
      <rect x={12} y={24} width={1}  height={1}  fill={DK} />
      <rect x={19} y={24} width={1}  height={1}  fill={DK} />
      {/* linea alba */}
      <rect x={15} y={27} width={2}  height={6}  fill={SH} opacity="0.4" />
      <rect x={15} y={27} width={1}  height={6}  fill={DK} opacity="0.35" />
      {/* ab grooves (3 horizontal = 6-pack) */}
      <rect x={12} y={28} width={8}  height={1}  fill={SH} />
      <rect x={12} y={30} width={8}  height={1}  fill={SH} />
      <rect x={13} y={32} width={6}  height={1}  fill={SH} />
      {/* obliques + V-cut */}
      <rect x={11} y={31} width={1}  height={2}  fill={SH} opacity="0.5" />
      <rect x={20} y={31} width={1}  height={2}  fill={SH} opacity="0.5" />
      <rect x={11} y={32} width={1}  height={1}  fill={DK} opacity="0.45" />
      <rect x={20} y={32} width={1}  height={1}  fill={DK} opacity="0.45" />

      {/* ============== NECK + COLLARBONES ============== */}
      <rect x={14} y={19} width={4}  height={2} fill={SK} />
      <rect x={14} y={20} width={4}  height={1} fill={SH} />
      <rect x={13} y={20} width={6}  height={1} fill={SH} />
      {/* adam's apple subtle */}
      <rect x={16} y={19} width={1}  height={1} fill={SH} opacity="0.55" />

      {/* ============== HAIR — tight crew cut / fade ============== */}
      <rect x={14} y={2}  width={4}  height={1} fill={HR} />
      <rect x={11} y={3}  width={10} height={1} fill={HR} />
      <rect x={10} y={4}  width={12} height={1} fill={HR} />
      <rect x={9}  y={5}  width={14} height={2} fill={HR} />
      <rect x={9}  y={7}  width={14} height={1} fill={HR} />
      {/* top highlight (slight sheen) */}
      <rect x={13} y={3}  width={3}  height={1} fill={HL} opacity="0.55" />
      <rect x={11} y={4}  width={4}  height={1} fill={HL} opacity="0.5" />
      <rect x={16} y={4}  width={4}  height={1} fill={HL} opacity="0.5" />
      <rect x={10} y={5}  width={4}  height={1} fill={HL} opacity="0.35" />
      <rect x={17} y={5}  width={5}  height={1} fill={HL} opacity="0.35" />
      {/* short sideburns + fade */}
      <rect x={9}  y={8}  width={1}  height={3} fill={HR} />
      <rect x={22} y={8}  width={1}  height={3} fill={HR} />
      <rect x={9}  y={11} width={1}  height={1} fill={HD} opacity="0.55" />
      <rect x={22} y={11} width={1}  height={1} fill={HD} opacity="0.55" />
      {/* hairline shadow on forehead */}
      <rect x={11} y={8}  width={10} height={1} fill={HD} opacity="0.45" />

      {/* ============== FACE ============== */}
      <rect x={10} y={8}  width={12} height={11} fill={SK} />
      {/* face side structure */}
      <rect x={10} y={9}  width={1}  height={9}  fill={SH} opacity="0.5" />
      <rect x={21} y={9}  width={1}  height={9}  fill={SH} opacity="0.5" />
      {/* ears */}
      <rect x={9}  y={12} width={1}  height={4} fill={SK} />
      <rect x={22} y={12} width={1}  height={4} fill={SK} />
      <rect x={9}  y={14} width={1}  height={2} fill={SH} />
      <rect x={22} y={14} width={1}  height={2} fill={SH} />
      {/* jawline */}
      <rect x={10} y={17} width={1}  height={1} fill={SH} />
      <rect x={21} y={17} width={1}  height={1} fill={SH} />
      <rect x={11} y={18} width={10} height={1} fill={SH} />
      <rect x={12} y={18} width={8}  height={1} fill={SH} opacity="0.6" />

      {/* eyebrows — bold, masculine */}
      <rect x={11} y={11} width={3}  height={1} fill={HD} />
      <rect x={18} y={11} width={3}  height={1} fill={HD} />
      <rect x={12} y={10} width={2}  height={1} fill={HD} opacity="0.7" />
      <rect x={18} y={10} width={2}  height={1} fill={HD} opacity="0.7" />

      {/* eyes — taller, sharper */}
      <rect x={11} y={13} width={3}  height={2} fill={P.eyeWhite} />
      <rect x={18} y={13} width={3}  height={2} fill={P.eyeWhite} />
      <rect x={12} y={13} width={1}  height={2} fill={P.eye} />
      <rect x={19} y={13} width={1}  height={2} fill={P.eye} />
      {/* eyelid shadow */}
      <rect x={11} y={12} width={3}  height={1} fill={SH} opacity="0.6" />
      <rect x={18} y={12} width={3}  height={1} fill={SH} opacity="0.6" />
      {/* lower-lash hint */}
      <rect x={13} y={15} width={1}  height={1} fill={SH} opacity="0.65" />
      <rect x={20} y={15} width={1}  height={1} fill={SH} opacity="0.65" />

      {/* nose — defined ridge */}
      <rect x={16} y={14} width={1}  height={2} fill={SH} opacity="0.55" />
      <rect x={15} y={16} width={2}  height={1} fill={SH} />

      {/* mouth — confident smirk */}
      <rect x={14} y={17} width={4}  height={1} fill={P.mouth} />
      <rect x={14} y={17} width={1}  height={1} fill={DK} opacity="0.55" />
      <rect x={17} y={17} width={1}  height={1} fill={DK} opacity="0.55" />
      {/* lower lip highlight */}
      <rect x={15} y={18} width={2}  height={1} fill={P.blush} opacity="0.45" />

      {/* cheek blush — subtle */}
      <rect x={11} y={15} width={1}  height={1} fill={P.blush} opacity="0.35" />
      <rect x={20} y={15} width={1}  height={1} fill={P.blush} opacity="0.35" />
    </g>
  );
}

/**
 * Arms — left akimbo (hand on hip), right relaxed (hand at thigh).
 * Drawn AFTER mid-layer items so hands sit over the pants waistband.
 */
function CharacterArms({ tone = 'light' }) {
  const { s: SK, S: SH } = SKIN_TONES[tone] || SKIN_TONES.light;
  return (
    <g>
      {/* --- LEFT arm: hand on hip --- */}
      <rect x={7}  y={21} width={3} height={3} fill={SK} />
      <rect x={6}  y={24} width={3} height={3} fill={SK} />
      <rect x={5}  y={27} width={3} height={2} fill={SK} />
      <rect x={7}  y={21} width={1} height={3} fill={SH} />
      <rect x={6}  y={24} width={1} height={3} fill={SH} />
      <rect x={5}  y={27} width={1} height={2} fill={SH} />
      <rect x={9}  y={21} width={1} height={3} fill={SH} />
      <rect x={8}  y={24} width={1} height={3} fill={SH} />
      <rect x={7}  y={27} width={1} height={2} fill={SH} />
      <rect x={4}  y={28} width={2} height={2} fill={SK} />
      <rect x={4}  y={28} width={1} height={2} fill={SH} />
      <rect x={4}  y={29} width={2} height={1} fill={SH} />
      <rect x={5}  y={29} width={3} height={2} fill={SK} />
      <rect x={6}  y={31} width={3} height={1} fill={SK} />
      <rect x={7}  y={32} width={3} height={1} fill={SK} />
      <rect x={5}  y={30} width={3} height={1} fill={SH} />
      <rect x={6}  y={31} width={3} height={1} fill={SH} opacity="0.5" />
      <rect x={8}  y={32} width={3} height={3} fill={SK} />
      <rect x={8}  y={32} width={1} height={3} fill={SH} />
      <rect x={8}  y={34} width={3} height={1} fill={SH} />
      <rect x={10} y={33} width={1} height={1} fill={SH} />

      {/* --- RIGHT arm: relaxed at side --- */}
      <rect x={22} y={21} width={3} height={9} fill={SK} />
      <rect x={22} y={21} width={1} height={9} fill={SH} />
      <rect x={24} y={21} width={1} height={9} fill={SH} />
      <rect x={22} y={21} width={3} height={1} fill={SH} />
      <rect x={22} y={30} width={3} height={1} fill={SH} />
      <rect x={22} y={31} width={3} height={9} fill={SK} />
      <rect x={22} y={31} width={1} height={9} fill={SH} />
      <rect x={24} y={31} width={1} height={9} fill={SH} />
      <rect x={22} y={39} width={3} height={1} fill={SH} />
      <rect x={22} y={40} width={4} height={4} fill={SK} />
      <rect x={25} y={40} width={1} height={4} fill={SH} />
      <rect x={22} y={40} width={1} height={4} fill={SH} />
      <rect x={22} y={43} width={4} height={1} fill={SH} />
      <rect x={22} y={41} width={1} height={1} fill={SH} />
      <rect x={23} y={42} width={1} height={1} fill={SH} opacity="0.6" />
      <rect x={24} y={42} width={1} height={1} fill={SH} opacity="0.6" />
    </g>
  );
}

/**
 * <Character /> — composes back-body, mid items (bottoms + shoes), arms,
 * then top items (tops, outerwear, hat, accessory).
 *
 * `worn` = { tops: itemId, bottoms: itemId, ... }
 * Items resolved via window.ITEMS_BY_ID.
 */
function Character({
  tone = 'light',
  hair = 'blonde',
  boxer = 'blueDots',
  worn = {},
  scale = 8,
  className = '',
  style = {},
}) {
  const byId = window.ITEMS_BY_ID || {};
  const get = (cat) => (worn[cat] ? byId[worn[cat]] : null);

  // Under-arm pass: bottoms → shoes → tops body → outerwear body
  const underOrder = ['bottoms', 'shoes', 'tops', 'outerwear'];
  // Over-arm pass: tops sleeves → outerwear sleeves → accessory → hat
  const overOrder  = ['tops', 'outerwear', 'accessory', 'hat'];

  return (
    <PixelCanvas w={CH_W} h={CH_H} scale={scale} className={className} style={style}>
      <ellipse cx={16} cy={63.5} rx={9} ry={0.8} fill="rgba(0,0,0,0.25)" />
      <CharacterBack tone={tone} hair={hair} boxer={boxer} />
      {underOrder.map((cat) => {
        const it = get(cat);
        if (!it || !it.under) return null;
        return <g key={`u-${it.id}`}>{it.under()}</g>;
      })}
      <CharacterArms tone={tone} />
      {overOrder.map((cat) => {
        const it = get(cat);
        if (!it || !it.over) return null;
        return <g key={`o-${it.id}`}>{it.over()}</g>;
      })}
    </PixelCanvas>
  );
}

Object.assign(window, {
  Character, CharacterBack, CharacterArms,
  SKIN_TONES, HAIR_TONES, BOXER_STYLES,
  CH_W, CH_H,
});
