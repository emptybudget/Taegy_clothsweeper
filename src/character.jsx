/* global React, P, PixelCanvas */

// Character logical canvas size — 64×128 high-detail grid.
const CH_W = 64;
const CH_H = 128;

// Skin tones (highlight / mid / shade / dark)
const SKIN_TONES = {
  light:  { hi: '#ffe6cc', mid: '#fbcfa6', sh: '#d99a6f', dk: '#a86842' },
  medium: { hi: '#f6caa0', mid: '#dfa477', sh: '#a87248', dk: '#6f4422' },
  tan:    { hi: '#dba07a', mid: '#a76d4a', sh: '#6f4226', dk: '#3f200e' },
  deep:   { hi: '#9a6643', mid: '#6b3e25', sh: '#3f2214', dk: '#1a0a04' },
};

// Hair colors (main / highlight / root/darkest)
const HAIR_TONES = {
  blonde: { h: '#e8c43a', H: '#fde066', R: '#7a5818' },
  black:  { h: '#1a1410', H: '#3a2a1e', R: '#000000' },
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
 *
 * Coord anchors (must stay stable so 2×-scaled items align):
 *   head y=8-36, neck y=36-40, shoulders y=42, torso y=42-66,
 *   waist y=66, hips y=66-86, thighs y=86-104, knees y=104-106,
 *   calves y=106-118, feet y=120-126.
 */
function CharacterBack({ tone = 'light', hair = 'black', boxer = 'blueDots' }) {
  const { hi: HI, mid: SK, sh: SH, dk: DK } = SKIN_TONES[tone] || SKIN_TONES.light;
  const { h: HR, H: HL, R: HD } = HAIR_TONES[hair] || HAIR_TONES.black;
  const B = BOXER_STYLES[boxer] || BOXER_STYLES.blueDots;
  const OL = '#2a1810'; // soft outline

  return (
    <g>
      {/* ===================== FEET ===================== */}
      {/* left foot */}
      <rect x={18} y={120} width={12} height={6} fill={SK} />
      <rect x={18} y={120} width={2}  height={6} fill={SH} />
      <rect x={28} y={120} width={2}  height={6} fill={SH} />
      <rect x={18} y={124} width={12} height={2} fill={SH} />
      <rect x={18} y={125} width={12} height={1} fill={DK} opacity="0.55" />
      {/* toes hint */}
      <rect x={20} y={123} width={1}  height={1} fill={SH} />
      <rect x={22} y={123} width={1}  height={1} fill={SH} />
      <rect x={24} y={123} width={1}  height={1} fill={SH} />
      <rect x={26} y={123} width={1}  height={1} fill={SH} />
      {/* right foot */}
      <rect x={34} y={120} width={12} height={6} fill={SK} />
      <rect x={34} y={120} width={2}  height={6} fill={SH} />
      <rect x={44} y={120} width={2}  height={6} fill={SH} />
      <rect x={34} y={124} width={12} height={2} fill={SH} />
      <rect x={34} y={125} width={12} height={1} fill={DK} opacity="0.55" />
      <rect x={36} y={123} width={1}  height={1} fill={SH} />
      <rect x={38} y={123} width={1}  height={1} fill={SH} />
      <rect x={40} y={123} width={1}  height={1} fill={SH} />
      <rect x={42} y={123} width={1}  height={1} fill={SH} />

      {/* ===================== LEGS ===================== */}
      {/* left leg */}
      <rect x={20} y={86}  width={10} height={34} fill={SK} />
      <rect x={20} y={86}  width={2}  height={34} fill={SH} />
      <rect x={28} y={86}  width={2}  height={34} fill={SH} />
      {/* quad highlight */}
      <rect x={22} y={88}  width={4}  height={10} fill={HI} opacity="0.6" />
      {/* knee cap */}
      <rect x={20} y={104} width={10} height={2}  fill={SH} opacity="0.7" />
      <rect x={22} y={102} width={6}  height={2}  fill={HI} opacity="0.4" />
      {/* calf bulge (outer side) */}
      <rect x={20} y={108} width={2}  height={6}  fill={DK} opacity="0.35" />
      <rect x={26} y={108} width={3}  height={6}  fill={HI} opacity="0.55" />
      {/* shin tibia line */}
      <rect x={24} y={106} width={1}  height={12} fill={SH} opacity="0.4" />
      {/* ankle */}
      <rect x={20} y={118} width={10} height={2}  fill={SH} />

      {/* right leg */}
      <rect x={34} y={86}  width={10} height={34} fill={SK} />
      <rect x={34} y={86}  width={2}  height={34} fill={SH} />
      <rect x={42} y={86}  width={2}  height={34} fill={SH} />
      <rect x={36} y={88}  width={4}  height={10} fill={HI} opacity="0.6" />
      <rect x={34} y={104} width={10} height={2}  fill={SH} opacity="0.7" />
      <rect x={36} y={102} width={6}  height={2}  fill={HI} opacity="0.4" />
      <rect x={42} y={108} width={2}  height={6}  fill={DK} opacity="0.35" />
      <rect x={35} y={108} width={3}  height={6}  fill={HI} opacity="0.55" />
      <rect x={39} y={106} width={1}  height={12} fill={SH} opacity="0.4" />
      <rect x={34} y={118} width={10} height={2}  fill={SH} />

      {/* inner thighs — fill inseam so pants can cover it cleanly */}
      <rect x={30} y={86}  width={4}  height={32} fill={SK} />
      <rect x={30} y={86}  width={4}  height={1}  fill={SH} />
      <rect x={30} y={86}  width={1}  height={32} fill={SH} opacity="0.6" />
      <rect x={33} y={86}  width={1}  height={32} fill={SH} opacity="0.6" />

      {/* ===================== BOXERS ===================== */}
      <rect x={16} y={66} width={32} height={22} fill={B.base} />
      {/* waistband */}
      <rect x={16} y={66} width={32} height={4}  fill={B.band} />
      <rect x={16} y={68} width={32} height={2}  fill={B.bandShade} />
      {[18,22,26,30,34,38,42,46].map((x) => (
        <rect key={`pl-${x}`} x={x} y={66} width={2} height={2} fill={B.bandShade} />
      ))}
      {/* side seams */}
      <rect x={16} y={70} width={2}  height={18} fill={B.shade} />
      <rect x={46} y={70} width={2}  height={18} fill={B.shade} />
      {/* hem */}
      <rect x={16} y={86} width={32} height={2}  fill={B.shade} />
      {/* center inseam */}
      <rect x={30} y={70} width={2}  height={16} fill={B.shade} />
      <rect x={32} y={70} width={2}  height={16} fill={B.shade} />
      <rect x={30} y={86} width={4}  height={2}  fill={B.bandShade} />
      {/* drawstring (loose) */}
      <rect x={30} y={70} width={1}  height={6}  fill={B.bandShade} />
      <rect x={33} y={70} width={1}  height={6}  fill={B.bandShade} />
      <rect x={30} y={75} width={1}  height={2}  fill={B.shade} />
      <rect x={33} y={75} width={1}  height={2}  fill={B.shade} />
      {/* fold shading */}
      <rect x={20} y={80} width={2}  height={4}  fill={B.shade} opacity="0.6" />
      <rect x={42} y={80} width={2}  height={4}  fill={B.shade} opacity="0.6" />
      {/* wrinkle highlight */}
      <rect x={24} y={72} width={6}  height={1}  fill={B.band} opacity="0.3" />
      <rect x={34} y={72} width={6}  height={1}  fill={B.band} opacity="0.3" />

      {/* ===================== TORSO ===================== */}
      {/* Wide V-tapered torso: shoulders broad (x=14-50), waist narrower (x=18-46). */}
      {/* Shoulder/upper-pec block — wider than items shoulders to convey bulk */}
      <rect x={14} y={42} width={36} height={4}  fill={SK} />
      <rect x={14} y={42} width={2}  height={4}  fill={SH} />
      <rect x={48} y={42} width={2}  height={4}  fill={SH} />
      <rect x={14} y={42} width={36} height={1}  fill={HI} opacity="0.4" />
      {/* main torso */}
      <rect x={18} y={46} width={28} height={20} fill={SK} />
      {/* lat / oblique outer shadow */}
      <rect x={18} y={46} width={2}  height={20} fill={SH} />
      <rect x={44} y={46} width={2}  height={20} fill={SH} />
      <rect x={18} y={56} width={2}  height={10} fill={DK} opacity="0.45" />
      <rect x={44} y={56} width={2}  height={10} fill={DK} opacity="0.45" />

      {/* clavicle line */}
      <rect x={18} y={46} width={28} height={1}  fill={SH} opacity="0.75" />
      <rect x={22} y={45} width={6}  height={1}  fill={DK} opacity="0.35" />
      <rect x={36} y={45} width={6}  height={1}  fill={DK} opacity="0.35" />

      {/* deltoid bulges — sized to fit under short sleeves (x=14-20 / 44-50, y=42-48) */}
      <rect x={14} y={42} width={4}  height={6}  fill={SK} />
      <rect x={46} y={42} width={4}  height={6}  fill={SK} />
      <rect x={14} y={42} width={4}  height={1}  fill={HI} opacity="0.6" />
      <rect x={46} y={42} width={4}  height={1}  fill={HI} opacity="0.6" />
      <rect x={14} y={46} width={4}  height={2}  fill={SH} />
      <rect x={46} y={46} width={4}  height={2}  fill={SH} />
      <rect x={14} y={43} width={2}  height={3}  fill={SH} opacity="0.5" />
      <rect x={48} y={43} width={2}  height={3}  fill={SH} opacity="0.5" />

      {/* PECS — left + right with under-shadow */}
      {/* left pec */}
      <rect x={20} y={47} width={11} height={9}  fill={SK} />
      <rect x={20} y={47} width={11} height={1}  fill={HI} opacity="0.5" />
      <rect x={20} y={54} width={11} height={2}  fill={SH} />
      <rect x={20} y={55} width={11} height={1}  fill={DK} opacity="0.5" />
      <rect x={20} y={56} width={2}  height={1}  fill={SH} opacity="0.6" />
      <rect x={20} y={49} width={1}  height={5}  fill={SH} opacity="0.5" />
      {/* right pec */}
      <rect x={33} y={47} width={11} height={9}  fill={SK} />
      <rect x={33} y={47} width={11} height={1}  fill={HI} opacity="0.5" />
      <rect x={33} y={54} width={11} height={2}  fill={SH} />
      <rect x={33} y={55} width={11} height={1}  fill={DK} opacity="0.5" />
      <rect x={42} y={56} width={2}  height={1}  fill={SH} opacity="0.6" />
      <rect x={43} y={49} width={1}  height={5}  fill={SH} opacity="0.5" />

      {/* sternum line */}
      <rect x={31} y={47} width={2}  height={9}  fill={SH} />
      <rect x={31} y={47} width={1}  height={9}  fill={DK} opacity="0.4" />

      {/* nipples */}
      <rect x={24} y={52} width={2}  height={2}  fill={DK} />
      <rect x={38} y={52} width={2}  height={2}  fill={DK} />
      <rect x={24} y={52} width={1}  height={1}  fill={'#5a3020'} />
      <rect x={38} y={52} width={1}  height={1}  fill={'#5a3020'} />

      {/* ABS — 6-pack grid (y=56-66) */}
      {/* linea alba (center) */}
      <rect x={31} y={56} width={2}  height={10} fill={SH} opacity="0.55" />
      <rect x={31} y={56} width={1}  height={10} fill={DK} opacity="0.4" />
      {/* upper abs (row 1) */}
      <rect x={22} y={57} width={9}  height={3}  fill={SK} />
      <rect x={33} y={57} width={9}  height={3}  fill={SK} />
      <rect x={22} y={57} width={9}  height={1}  fill={HI} opacity="0.45" />
      <rect x={33} y={57} width={9}  height={1}  fill={HI} opacity="0.45" />
      <rect x={22} y={60} width={9}  height={1}  fill={SH} />
      <rect x={33} y={60} width={9}  height={1}  fill={SH} />
      {/* middle abs (row 2) */}
      <rect x={22} y={61} width={9}  height={2}  fill={SK} />
      <rect x={33} y={61} width={9}  height={2}  fill={SK} />
      <rect x={22} y={61} width={9}  height={1}  fill={HI} opacity="0.4" />
      <rect x={33} y={61} width={9}  height={1}  fill={HI} opacity="0.4" />
      <rect x={22} y={63} width={9}  height={1}  fill={SH} />
      <rect x={33} y={63} width={9}  height={1}  fill={SH} />
      {/* lower abs (row 3) */}
      <rect x={22} y={64} width={9}  height={2}  fill={SK} />
      <rect x={33} y={64} width={9}  height={2}  fill={SK} />
      <rect x={22} y={64} width={9}  height={1}  fill={HI} opacity="0.4" />
      <rect x={33} y={64} width={9}  height={1}  fill={HI} opacity="0.4" />

      {/* obliques (sides) */}
      <rect x={20} y={60} width={2}  height={6}  fill={SH} opacity="0.5" />
      <rect x={42} y={60} width={2}  height={6}  fill={SH} opacity="0.5" />
      <rect x={19} y={62} width={1}  height={4}  fill={DK} opacity="0.35" />
      <rect x={44} y={62} width={1}  height={4}  fill={DK} opacity="0.35" />

      {/* V-cut (Adonis belt) running into hips */}
      <rect x={21} y={63} width={2}  height={3}  fill={DK} opacity="0.45" />
      <rect x={41} y={63} width={2}  height={3}  fill={DK} opacity="0.45" />
      <rect x={22} y={65} width={2}  height={1}  fill={SH} />
      <rect x={40} y={65} width={2}  height={1}  fill={SH} />

      {/* ===================== NECK / SCM ===================== */}
      <rect x={26} y={38} width={12} height={4}  fill={SK} />
      <rect x={26} y={38} width={2}  height={4}  fill={SH} />
      <rect x={36} y={38} width={2}  height={4}  fill={SH} />
      {/* SCM (neck muscle running from ear toward sternum) */}
      <rect x={27} y={38} width={1}  height={4}  fill={SH} opacity="0.7" />
      <rect x={36} y={38} width={1}  height={4}  fill={SH} opacity="0.7" />
      {/* under-jaw shadow */}
      <rect x={24} y={36} width={16} height={2}  fill={SH} opacity="0.55" />
      {/* adam's apple */}
      <rect x={31} y={39} width={2}  height={2}  fill={SH} opacity="0.5" />

      {/* trapezius (between neck and shoulders) */}
      <rect x={22} y={40} width={4}  height={2}  fill={SK} />
      <rect x={38} y={40} width={4}  height={2}  fill={SK} />
      <rect x={22} y={40} width={4}  height={1}  fill={HI} opacity="0.55" />
      <rect x={38} y={40} width={4}  height={1}  fill={HI} opacity="0.55" />
      <rect x={22} y={41} width={4}  height={1}  fill={SH} opacity="0.5" />
      <rect x={38} y={41} width={4}  height={1}  fill={SH} opacity="0.5" />

      {/* ===================== HEAD ===================== */}
      {/* Hair — tight crew cut with slight peak; face skin underneath */}
      {/* upper face / skull — full width above the jaw line */}
      <rect x={20} y={14} width={24} height={14} fill={SK} />
      <rect x={20} y={14} width={2}  height={14} fill={SH} />
      <rect x={42} y={14} width={2}  height={14} fill={SH} />

      {/* tapered jaw — narrows row-by-row toward chin (kills the square-jaw look) */}
      <rect x={21} y={28} width={22} height={2}  fill={SK} />
      <rect x={21} y={28} width={1}  height={2}  fill={SH} />
      <rect x={42} y={28} width={1}  height={2}  fill={SH} />

      <rect x={22} y={30} width={20} height={2}  fill={SK} />
      <rect x={22} y={30} width={1}  height={2}  fill={SH} />
      <rect x={41} y={30} width={1}  height={2}  fill={SH} />

      <rect x={23} y={32} width={18} height={1}  fill={SK} />
      <rect x={23} y={32} width={1}  height={1}  fill={SH} />
      <rect x={40} y={32} width={1}  height={1}  fill={SH} />

      <rect x={24} y={33} width={16} height={1}  fill={SK} />
      <rect x={24} y={33} width={1}  height={1}  fill={SH} />
      <rect x={39} y={33} width={1}  height={1}  fill={SH} />

      <rect x={25} y={34} width={14} height={1}  fill={SK} />
      <rect x={25} y={34} width={1}  height={1}  fill={SH} />
      <rect x={38} y={34} width={1}  height={1}  fill={SH} />

      <rect x={27} y={35} width={10} height={1}  fill={SK} />
      <rect x={27} y={35} width={1}  height={1}  fill={SH} />
      <rect x={36} y={35} width={1}  height={1}  fill={SH} />

      <rect x={29} y={36} width={6}  height={1}  fill={SK} />
      <rect x={30} y={37} width={4}  height={1}  fill={SK} />

      {/* under-jaw shadow (subtle, follows the new tapered shape) */}
      <rect x={26} y={33} width={12} height={1}  fill={SH} opacity="0.4" />
      <rect x={27} y={34} width={10} height={1}  fill={SH} opacity="0.45" />
      <rect x={29} y={36} width={6}  height={1}  fill={SH} opacity="0.35" />

      {/* ears */}
      <rect x={18} y={22} width={2}  height={6}  fill={SK} />
      <rect x={44} y={22} width={2}  height={6}  fill={SK} />
      <rect x={18} y={24} width={2}  height={4}  fill={SH} />
      <rect x={44} y={24} width={2}  height={4}  fill={SH} />
      <rect x={19} y={25} width={1}  height={2}  fill={DK} opacity="0.5" />
      <rect x={44} y={25} width={1}  height={2}  fill={DK} opacity="0.5" />

      {/* HAIR — short crew cut */}
      <rect x={26} y={6}  width={12} height={2}  fill={HR} />
      <rect x={22} y={8}  width={20} height={2}  fill={HR} />
      <rect x={20} y={10} width={24} height={4}  fill={HR} />
      <rect x={20} y={14} width={24} height={2}  fill={HR} />
      {/* sideburns (taper) */}
      <rect x={20} y={16} width={2}  height={4}  fill={HR} />
      <rect x={42} y={16} width={2}  height={4}  fill={HR} />
      <rect x={20} y={20} width={2}  height={2}  fill={HD} opacity="0.6" />
      <rect x={42} y={20} width={2}  height={2}  fill={HD} opacity="0.6" />
      {/* highlight strands */}
      <rect x={26} y={8}  width={4}  height={1}  fill={HL} opacity="0.6" />
      <rect x={33} y={8}  width={5}  height={1}  fill={HL} opacity="0.6" />
      <rect x={24} y={10} width={4}  height={1}  fill={HL} opacity="0.5" />
      <rect x={32} y={10} width={6}  height={1}  fill={HL} opacity="0.5" />
      <rect x={22} y={12} width={6}  height={1}  fill={HL} opacity="0.4" />
      <rect x={34} y={12} width={6}  height={1}  fill={HL} opacity="0.4" />
      {/* hairline shadow on forehead */}
      <rect x={22} y={16} width={20} height={1}  fill={HD} opacity="0.45" />

      {/* forehead highlight */}
      <rect x={26} y={17} width={12} height={1}  fill={HI} opacity="0.5" />

      {/* EYEBROWS — bold masculine */}
      <rect x={23} y={20} width={6}  height={2}  fill={HR} />
      <rect x={35} y={20} width={6}  height={2}  fill={HR} />
      <rect x={24} y={19} width={4}  height={1}  fill={HD} opacity="0.7" />
      <rect x={36} y={19} width={4}  height={1}  fill={HD} opacity="0.7" />
      {/* slight outward taper */}
      <rect x={28} y={21} width={1}  height={1}  fill={HR} />
      <rect x={35} y={21} width={1}  height={1}  fill={HR} />

      {/* EYES — half-lidded / sultry. Eye anatomy drawn full-size first,
        then a heavy upper eyelid drops over the top row to hood it. */}
      {/* whites */}
      <rect x={23} y={23} width={6}  height={3}  fill={P.eyeWhite} />
      <rect x={35} y={23} width={6}  height={3}  fill={P.eyeWhite} />
      {/* iris */}
      <rect x={25} y={23} width={3}  height={3}  fill={'#3a2818'} />
      <rect x={36} y={23} width={3}  height={3}  fill={'#3a2818'} />
      {/* pupil — sits in the bottom half so it stays visible under the lid */}
      <rect x={26} y={24} width={1}  height={2}  fill={P.eye} />
      <rect x={37} y={24} width={1}  height={2}  fill={P.eye} />
      {/* heavy upper eyelid hooding the top of the eye */}
      <rect x={22} y={22} width={8}  height={2}  fill={SH} />
      <rect x={34} y={22} width={8}  height={2}  fill={SH} />
      <rect x={22} y={22} width={8}  height={1}  fill={HR} />
      <rect x={34} y={22} width={8}  height={1}  fill={HR} />
      <rect x={23} y={23} width={6}  height={1}  fill={SH} opacity="0.85" />
      <rect x={35} y={23} width={6}  height={1}  fill={SH} opacity="0.85" />
      {/* outer lid corners drooping slightly (sultry angle) */}
      <rect x={28} y={24} width={1}  height={1}  fill={SH} opacity="0.6" />
      <rect x={40} y={24} width={1}  height={1}  fill={SH} opacity="0.6" />
      {/* catchlight — lower row only since upper is hooded */}
      <rect x={27} y={25} width={1}  height={1}  fill="#ffffff" />
      <rect x={38} y={25} width={1}  height={1}  fill="#ffffff" />
      {/* lower lash hint */}
      <rect x={24} y={26} width={4}  height={1}  fill={SH} opacity="0.7" />
      <rect x={36} y={26} width={4}  height={1}  fill={SH} opacity="0.7" />

      {/* NOSE — bridge + tip */}
      <rect x={31} y={24} width={2}  height={5}  fill={SH} opacity="0.55" />
      <rect x={32} y={24} width={1}  height={5}  fill={SH} opacity="0.3" />
      <rect x={30} y={28} width={4}  height={2}  fill={SH} opacity="0.7" />
      {/* nostrils */}
      <rect x={30} y={29} width={1}  height={1}  fill={DK} opacity="0.55" />
      <rect x={33} y={29} width={1}  height={1}  fill={DK} opacity="0.55" />

      {/* CHEEKBONES */}
      <rect x={21} y={26} width={2}  height={3}  fill={SH} opacity="0.55" />
      <rect x={41} y={26} width={2}  height={3}  fill={SH} opacity="0.55" />
      <rect x={22} y={27} width={2}  height={2}  fill={HI} opacity="0.4" />
      <rect x={40} y={27} width={2}  height={2}  fill={HI} opacity="0.4" />

      {/* MOUTH — slight confident smirk */}
      <rect x={28} y={31} width={8}  height={1}  fill={P.mouth} />
      <rect x={28} y={31} width={1}  height={1}  fill={DK} />
      <rect x={35} y={31} width={1}  height={1}  fill={DK} />
      {/* lift on right corner */}
      <rect x={35} y={30} width={1}  height={1}  fill={SH} opacity="0.7" />
      {/* lower lip */}
      <rect x={29} y={32} width={6}  height={1}  fill={'#c95c4a'} opacity="0.55" />

      {/* chin cleft hint */}
      <rect x={31} y={34} width={2}  height={1}  fill={SH} opacity="0.5" />

      {/* light cheek blush */}
      <rect x={22} y={28} width={1}  height={1}  fill={P.blush} opacity="0.4" />
      <rect x={41} y={28} width={1}  height={1}  fill={P.blush} opacity="0.4" />
    </g>
  );
}

/**
 * Arms — left akimbo (hand on hip), right relaxed (hand at thigh).
 * Drawn AFTER mid-layer items so hands sit over the pants waistband.
 */
function CharacterArms({ tone = 'light' }) {
  const { hi: HI, mid: SK, sh: SH, dk: DK } = SKIN_TONES[tone] || SKIN_TONES.light;

  return (
    <g>
      {/* ============== LEFT ARM — akimbo (hand on hip) ==============
        Smooth contour at 1px-per-2row diagonal: shoulder (x=14-20) →
        upper arm slopes outward → elbow tip at x=8 → forearm slopes
        back inward → hand on hip. Uniform 6px thickness throughout. */}

      {/* shoulder (no shift) */}
      <rect x={14} y={42} width={6} height={2} fill={SK} />
      <rect x={14} y={42} width={6} height={1} fill={HI} opacity="0.55" />
      <rect x={14} y={42} width={1} height={2} fill={SH} />
      <rect x={19} y={42} width={1} height={2} fill={SH} opacity="0.5" />

      {/* upper arm — outward diagonal (1 step per 2 rows) */}
      <rect x={13} y={44} width={6} height={2} fill={SK} />
      <rect x={13} y={44} width={1} height={2} fill={SH} />
      <rect x={18} y={44} width={1} height={2} fill={SH} opacity="0.5" />

      <rect x={12} y={46} width={6} height={2} fill={SK} />
      <rect x={12} y={46} width={1} height={2} fill={SH} />
      <rect x={17} y={46} width={1} height={2} fill={SH} opacity="0.5" />

      <rect x={11} y={48} width={6} height={2} fill={SK} />
      <rect x={11} y={48} width={1} height={2} fill={SH} />
      <rect x={16} y={48} width={1} height={2} fill={SH} opacity="0.5" />

      <rect x={10} y={50} width={6} height={2} fill={SK} />
      <rect x={10} y={50} width={1} height={2} fill={SH} />
      <rect x={15} y={50} width={1} height={2} fill={SH} opacity="0.5" />

      <rect x={9}  y={52} width={6} height={2} fill={SK} />
      <rect x={9}  y={52} width={1} height={2} fill={SH} />
      <rect x={14} y={52} width={1} height={2} fill={SH} opacity="0.5" />

      <rect x={8}  y={54} width={6} height={2} fill={SK} />
      <rect x={8}  y={54} width={1} height={2} fill={SH} />
      <rect x={13} y={54} width={1} height={2} fill={SH} opacity="0.5" />

      {/* bicep belly highlight */}
      <rect x={12} y={47} width={3} height={5} fill={HI} opacity="0.45" />

      {/* ELBOW tip (leftmost — no shift for 2 rows) */}
      <rect x={8}  y={56} width={6} height={2} fill={SK} />
      <rect x={8}  y={56} width={1} height={2} fill={SH} />
      <rect x={13} y={56} width={1} height={2} fill={SH} opacity="0.5" />
      <rect x={8}  y={57} width={6} height={1} fill={DK} opacity="0.35" />

      {/* forearm — inward diagonal back to body */}
      <rect x={9}  y={58} width={6} height={2} fill={SK} />
      <rect x={9}  y={58} width={1} height={2} fill={SH} />
      <rect x={14} y={58} width={1} height={2} fill={SH} opacity="0.5" />

      <rect x={10} y={60} width={6} height={2} fill={SK} />
      <rect x={10} y={60} width={1} height={2} fill={SH} />
      <rect x={15} y={60} width={1} height={2} fill={SH} opacity="0.5" />

      <rect x={11} y={62} width={6} height={2} fill={SK} />
      <rect x={11} y={62} width={1} height={2} fill={SH} />
      <rect x={16} y={62} width={1} height={2} fill={SH} opacity="0.5" />

      <rect x={12} y={64} width={6} height={2} fill={SK} />
      <rect x={12} y={64} width={1} height={2} fill={SH} />
      <rect x={17} y={64} width={1} height={2} fill={SH} opacity="0.5" />

      {/* brachioradialis highlight */}
      <rect x={11} y={59} width={3} height={5} fill={HI} opacity="0.4" />

      {/* HAND on hip */}
      <rect x={14} y={66} width={8} height={6} fill={SK} />
      <rect x={14} y={66} width={8} height={1} fill={HI} opacity="0.5" />
      <rect x={14} y={66} width={1} height={6} fill={SH} />
      <rect x={21} y={66} width={1} height={6} fill={SH} opacity="0.5" />
      <rect x={14} y={71} width={8} height={1} fill={DK} opacity="0.45" />
      {/* knuckles */}
      <rect x={16} y={69} width={1} height={1} fill={DK} opacity="0.45" />
      <rect x={18} y={69} width={1} height={1} fill={DK} opacity="0.45" />
      <rect x={20} y={69} width={1} height={1} fill={DK} opacity="0.45" />

      {/* ============== RIGHT ARM — relaxed at side ============== */}
      {/* shoulder/deltoid */}
      <rect x={44} y={42} width={6}  height={6}  fill={SK} />
      <rect x={44} y={42} width={2}  height={6}  fill={SH} opacity="0.45" />
      <rect x={48} y={42} width={2}  height={6}  fill={SH} />
      <rect x={44} y={42} width={6}  height={1}  fill={HI} opacity="0.55" />

      {/* upper arm */}
      <rect x={44} y={48} width={6}  height={12} fill={SK} />
      <rect x={44} y={48} width={2}  height={12} fill={SH} opacity="0.45" />
      <rect x={48} y={48} width={2}  height={12} fill={SH} />
      {/* bicep highlight */}
      <rect x={46} y={50} width={2}  height={6}  fill={HI} opacity="0.5" />
      {/* tricep curve */}
      <rect x={48} y={52} width={2}  height={6}  fill={DK} opacity="0.35" />

      {/* elbow */}
      <rect x={44} y={60} width={6}  height={4}  fill={SK} />
      <rect x={44} y={60} width={2}  height={4}  fill={SH} opacity="0.45" />
      <rect x={48} y={60} width={2}  height={4}  fill={SH} />
      <rect x={44} y={60} width={6}  height={1}  fill={DK} opacity="0.4" />

      {/* forearm */}
      <rect x={44} y={64} width={6}  height={16} fill={SK} />
      <rect x={44} y={64} width={2}  height={16} fill={SH} opacity="0.4" />
      <rect x={48} y={64} width={2}  height={16} fill={SH} />
      <rect x={45} y={66} width={3}  height={6}  fill={HI} opacity="0.45" />
      <rect x={45} y={74} width={3}  height={4}  fill={DK} opacity="0.25" />

      {/* wrist */}
      <rect x={44} y={80} width={6}  height={2}  fill={SK} />
      <rect x={44} y={80} width={6}  height={1}  fill={SH} />

      {/* hand */}
      <rect x={43} y={82} width={8}  height={8}  fill={SK} />
      <rect x={43} y={82} width={2}  height={8}  fill={SH} opacity="0.5" />
      <rect x={49} y={82} width={2}  height={8}  fill={SH} />
      <rect x={43} y={82} width={8}  height={1}  fill={HI} opacity="0.5" />
      <rect x={43} y={88} width={8}  height={2}  fill={SH} />
      <rect x={43} y={89} width={8}  height={1}  fill={DK} opacity="0.45" />
      {/* finger separation */}
      <rect x={45} y={86} width={1}  height={3}  fill={DK} opacity="0.4" />
      <rect x={47} y={86} width={1}  height={3}  fill={DK} opacity="0.4" />
      <rect x={49} y={86} width={1}  height={3}  fill={DK} opacity="0.4" />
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
  hair = 'black',
  boxer = 'blueDots',
  worn = {},
  scale = 4,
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
      <ellipse cx={32} cy={126.5} rx={18} ry={1.5} fill="rgba(0,0,0,0.25)" />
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
