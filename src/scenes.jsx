/* global React, P */

/**
 * Pixel-art scenes. Each renders into a 160×100 viewBox (5:3 aspect) so it
 * tiles nicely behind the character. All shapes are rect-based for the
 * crisp pixel feel.
 */

function BedroomScene() {
  return (
    <svg className="pixel" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
      {/* wall — soft cream */}
      <rect x={0} y={0} width={160} height={75} fill="#f0d8a8" />
      {/* wall pattern stripes */}
      {Array.from({length: 16}).map((_,i) => (
        <rect key={i} x={i*10} y={0} width={1} height={75} fill="#dec189" />
      ))}
      {/* wainscot / lower wall */}
      <rect x={0} y={70} width={160} height={5} fill="#a07848" />
      <rect x={0} y={73} width={160} height={1} fill="#6a4e2c" />
      {/* floor — wood */}
      <rect x={0} y={75} width={160} height={25} fill="#8a5a32" />
      {Array.from({length: 8}).map((_,i) => (
        <rect key={i} x={i*20} y={75} width={1} height={25} fill="#5e3818" />
      ))}
      <rect x={0} y={75} width={160} height={1} fill="#5e3818" />
      {/* window */}
      <rect x={14} y={14} width={36} height={30} fill="#86c6d8" />
      <rect x={14} y={14} width={36} height={3}  fill="#5a8090" />
      <rect x={14} y={14} width={3}  height={30} fill="#5a8090" />
      <rect x={47} y={14} width={3}  height={30} fill="#5a8090" />
      <rect x={14} y={41} width={36} height={3}  fill="#5a8090" />
      <rect x={31} y={14} width={2}  height={30} fill="#5a8090" />
      <rect x={14} y={28} width={36} height={2}  fill="#5a8090" />
      {/* window frame */}
      <rect x={10} y={10} width={44} height={2}  fill="#6a4828" />
      <rect x={10} y={44} width={44} height={3}  fill="#6a4828" />
      <rect x={10} y={10} width={2}  height={37} fill="#6a4828" />
      <rect x={52} y={10} width={2}  height={37} fill="#6a4828" />
      {/* sun outside */}
      <rect x={38} y={20} width={6} height={6} fill="#ffd84a" />
      <rect x={39} y={19} width={4} height={1} fill="#ffd84a" />
      <rect x={39} y={26} width={4} height={1} fill="#ffd84a" />
      {/* picture frame on right wall */}
      <rect x={108} y={18} width={26} height={20} fill="#3a2a1e" />
      <rect x={111} y={21} width={20} height={14} fill="#9ac0d0" />
      <rect x={114} y={28} width={6}  height={5}  fill="#5a8a4a" />
      <rect x={123} y={26} width={5}  height={7}  fill="#5a8a4a" />
      {/* lamp on floor right */}
      <rect x={140} y={50} width={10} height={14} fill="#d8b86a" />
      <rect x={138} y={62} width={14} height={3}  fill="#6a4828" />
      <rect x={144} y={65} width={2}  height={8}  fill="#3a2a1e" />
      <rect x={140} y={73} width={10} height={2}  fill="#3a2a1e" />
      {/* mat on floor */}
      <rect x={40} y={84} width={80} height={10} fill="#c93b2f" />
      <rect x={40} y={86} width={80} height={1}  fill="#8a2820" />
      <rect x={40} y={91} width={80} height={1}  fill="#8a2820" />
      {Array.from({length: 8}).map((_,i) => (
        <rect key={i} x={48 + i*10} y={88} width={1} height={3} fill="#f0d8a8" />
      ))}
    </svg>
  );
}

function BeachScene() {
  return (
    <svg className="pixel" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
      {/* sky gradient via stacked bands */}
      <rect x={0} y={0}  width={160} height={20} fill="#fde0b0" />
      <rect x={0} y={20} width={160} height={20} fill="#f8b888" />
      <rect x={0} y={40} width={160} height={15} fill="#e89878" />
      {/* sun — upper right (like the moon in the city scene) */}
      <rect x={132} y={10} width={12} height={12} fill="#ffd068" />
      <rect x={130} y={12} width={16} height={8}  fill="#ffd068" />
      <rect x={132} y={12} width={12} height={8}  fill="#ffe89a" />
      <rect x={134} y={11} width={2}  height={1}  fill="#fff4c8" />
      {/* sea — horizon */}
      <rect x={0} y={55} width={160} height={15} fill="#3a6a98" />
      <rect x={0} y={55} width={160} height={1}  fill="#1a3a5a" />
      {/* sun reflection in sea (still on right side under new sun position) */}
      <rect x={134} y={56} width={10} height={1}  fill="#f8b888" />
      <rect x={136} y={58} width={6}  height={1}  fill="#f8b888" />
      <rect x={138} y={60} width={2}  height={1}  fill="#f8b888" />
      {/* wave foam */}
      <rect x={0} y={68} width={160} height={2} fill="#a8d4e8" />
      {Array.from({length: 16}).map((_,i) => (
        <rect key={i} x={i*10 + (i%2)*3} y={70} width={4} height={1} fill="#fff" />
      ))}
      {/* sand */}
      <rect x={0} y={70} width={160} height={30} fill="#f0d8a0" />
      <rect x={0} y={70} width={160} height={1}  fill="#d8b878" />
      {/* sand details — shells, pebbles */}
      <rect x={20} y={85} width={2} height={1} fill="#c08858" />
      <rect x={28} y={92} width={3} height={2} fill="#fff" />
      <rect x={50} y={88} width={2} height={1} fill="#c08858" />
      <rect x={100} y={94} width={4} height={2} fill="#a8634a" />
      <rect x={130} y={82} width={2} height={1} fill="#c08858" />
      {/* parasol top-left */}
      <rect x={12} y={48} width={2} height={32} fill="#3a2a1e" />
      <rect x={4}  y={42} width={18} height={2} fill="#c93b2f" />
      <rect x={2}  y={44} width={22} height={2} fill="#c93b2f" />
      <rect x={4}  y={46} width={18} height={2} fill="#e87060" />
      <rect x={12} y={40} width={2}  height={2} fill="#3a2a1e" />
    </svg>
  );
}

function RunwayScene() {
  return (
    <svg className="pixel" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
      {/* dark backdrop */}
      <rect x={0} y={0} width={160} height={100} fill="#1a1018" />
      {/* spotlight cones (3) */}
      <polygon points="20,0 5,80 35,80" fill="#fff4d0" opacity="0.18" />
      <polygon points="80,0 60,90 100,90" fill="#fff4d0" opacity="0.22" />
      <polygon points="140,0 125,80 155,80" fill="#fff4d0" opacity="0.18" />
      {/* spotlight rigs at top */}
      <rect x={16} y={0} width={8} height={4} fill="#3a3a3a" />
      <rect x={76} y={0} width={8} height={4} fill="#3a3a3a" />
      <rect x={136} y={0} width={8} height={4} fill="#3a3a3a" />
      {/* truss across top */}
      <rect x={0} y={2} width={160} height={2} fill="#2a2a2a" />
      {Array.from({length: 20}).map((_,i) => (
        <rect key={i} x={i*8} y={4} width={1} height={2} fill="#3a3a3a" />
      ))}
      {/* runway floor strip — glossy white */}
      <rect x={20} y={75} width={120} height={25} fill="#e8e8e8" />
      <rect x={20} y={75} width={120} height={1}  fill="#3a2a1e" />
      {/* reflection on runway */}
      <rect x={50} y={78} width={60} height={2} fill="#fff" opacity="0.6" />
      <rect x={60} y={85} width={40} height={1} fill="#fff" opacity="0.4" />
      {/* audience silhouettes either side */}
      {[6,12,2,8,14,4,10].map((h,i) => (
        <rect key={`L${i}`} x={i*3} y={88-h} width={2} height={h+12} fill="#0a0508" />
      ))}
      {[6,12,2,8,14,4,10].map((h,i) => (
        <rect key={`R${i}`} x={140+i*3} y={88-h} width={2} height={h+12} fill="#0a0508" />
      ))}
    </svg>
  );
}

function ParkScene() {
  return (
    <svg className="pixel" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
      {/* sky */}
      <rect x={0} y={0} width={160} height={60} fill="#9cd4e8" />
      {/* clouds */}
      <rect x={20} y={12} width={20} height={4}  fill="#fff" />
      <rect x={24} y={10} width={12} height={2}  fill="#fff" />
      <rect x={100} y={20} width={28} height={4} fill="#fff" />
      <rect x={106} y={18} width={16} height={2} fill="#fff" />
      {/* sun top right */}
      <rect x={138} y={6} width={10} height={10} fill="#ffd84a" />
      <rect x={136} y={8} width={14} height={6}  fill="#ffd84a" />
      {/* distant hills */}
      <polygon points="0,60 30,40 60,60" fill="#6a9a5a" />
      <polygon points="40,60 80,35 120,60" fill="#5a8c4a" />
      <polygon points="100,60 140,40 160,60" fill="#6a9a5a" />
      {/* grass */}
      <rect x={0} y={60} width={160} height={40} fill="#7ab15a" />
      <rect x={0} y={60} width={160} height={1}  fill="#3a6a2a" />
      {/* grass tufts */}
      {Array.from({length: 20}).map((_,i) => (
        <rect key={i} x={i*8 + 2} y={64} width={1} height={2} fill="#5a8c4a" />
      ))}
      {/* tree left */}
      <rect x={14} y={48} width={6}  height={26} fill="#5a3a22" />
      <rect x={6}  y={28} width={22} height={20} fill="#3a7a3a" />
      <rect x={4}  y={32} width={26} height={14} fill="#3a7a3a" />
      <rect x={8}  y={26} width={4}  height={2}  fill="#5a9a5a" />
      <rect x={20} y={26} width={4}  height={2}  fill="#5a9a5a" />
      {/* tree right */}
      <rect x={140} y={50} width={6}  height={24} fill="#5a3a22" />
      <rect x={132} y={30} width={22} height={20} fill="#3a7a3a" />
      <rect x={130} y={36} width={26} height={12} fill="#3a7a3a" />
      {/* bench */}
      <rect x={56} y={76} width={48} height={4} fill="#8a5e36" />
      <rect x={56} y={80} width={4}  height={8} fill="#8a5e36" />
      <rect x={100} y={80} width={4}  height={8} fill="#8a5e36" />
      <rect x={56} y={72} width={48} height={3} fill="#8a5e36" />
      {/* path */}
      <rect x={0}  y={92} width={160} height={8} fill="#c8a878" />
    </svg>
  );
}

function CityScene() {
  return (
    <svg className="pixel" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
      {/* night sky */}
      <rect x={0} y={0} width={160} height={70} fill="#2a2a5a" />
      <rect x={0} y={0} width={160} height={20} fill="#1a1a3a" />
      {/* stars */}
      {[[10,8],[40,4],[60,12],[100,6],[130,10],[150,14],[20,16],[80,2]].map(([x,y],i) => (
        <rect key={i} x={x} y={y} width={1} height={1} fill="#fff" />
      ))}
      {/* moon */}
      <rect x={120} y={10} width={12} height={12} fill="#f0e8c8" />
      <rect x={118} y={12} width={16} height={8}  fill="#f0e8c8" />
      <rect x={122} y={12} width={4}  height={2}  fill="#c0b888" />
      <rect x={128} y={16} width={2}  height={2}  fill="#c0b888" />
      {/* back skyline */}
      <rect x={0}   y={40} width={20} height={30} fill="#1a1a2a" />
      <rect x={18}  y={32} width={18} height={38} fill="#1a1a2a" />
      <rect x={34}  y={44} width={24} height={26} fill="#1a1a2a" />
      <rect x={56}  y={36} width={16} height={34} fill="#1a1a2a" />
      <rect x={70}  y={30} width={20} height={40} fill="#1a1a2a" />
      <rect x={88}  y={40} width={18} height={30} fill="#1a1a2a" />
      <rect x={104} y={26} width={16} height={44} fill="#1a1a2a" />
      <rect x={118} y={42} width={22} height={28} fill="#1a1a2a" />
      <rect x={138} y={36} width={22} height={34} fill="#1a1a2a" />
      {/* windows — random lit */}
      {Array.from({length: 80}).map((_,i) => {
        const cols = [4,8,12,16,20,24,28,32,36,40,44,48,52,56,60,64,68,72,76,80,84,88,92,96,100,104,108,112,116,120,124,128,132,136,140,144,148,152];
        const x = cols[(i*7) % cols.length];
        const y = 32 + ((i*13) % 32);
        const lit = (i*3) % 5 < 2;
        return <rect key={i} x={x} y={y} width={2} height={2} fill={lit ? '#ffd84a' : '#0a0a18'} />;
      })}
      {/* street + horizon glow */}
      <rect x={0} y={68} width={160} height={2}  fill="#3a2a4a" />
      <rect x={0} y={70} width={160} height={30} fill="#2a1a2a" />
      {/* sidewalk */}
      <rect x={0} y={70} width={160} height={4}  fill="#5a4a5a" />
      <rect x={0} y={70} width={160} height={1}  fill="#7a6a7a" />
      {/* street lamps */}
      <rect x={30} y={48} width={2} height={26} fill="#1a1a1a" />
      <rect x={26} y={46} width={10} height={2} fill="#1a1a1a" />
      <rect x={28} y={48} width={6} height={2}  fill="#ffd84a" />
      <rect x={130} y={48} width={2} height={26} fill="#1a1a1a" />
      <rect x={126} y={46} width={10} height={2} fill="#1a1a1a" />
      <rect x={128} y={48} width={6} height={2}  fill="#ffd84a" />
      {/* road lines */}
      {Array.from({length: 8}).map((_,i) => (
        <rect key={i} x={i*22} y={86} width={12} height={2} fill="#ffd84a" />
      ))}
    </svg>
  );
}

function StudioScene() {
  return (
    <svg className="pixel" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
      {/* seamless backdrop — soft warm gradient */}
      <rect x={0} y={0} width={160} height={60} fill="#f0e0c8" />
      <rect x={0} y={55} width={160} height={10} fill="#e8d2a8" />
      <rect x={0} y={60} width={160} height={40} fill="#d8b878" />
      {/* tape line on floor */}
      <rect x={0} y={64} width={160} height={1}  fill="#a08858" />
      {/* big spotlight pool */}
      <ellipse cx={80} cy={86} rx={68} ry={10} fill="#fff" opacity="0.18" />
    </svg>
  );
}

function ConcertScene() {
  return (
    <svg className="pixel" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
      {/* deep stage backdrop */}
      <rect x={0} y={0} width={160} height={100} fill="#0a0612" />

      {/* upper rigging truss */}
      <rect x={0} y={3} width={160} height={3} fill="#1a1a1a" />
      {Array.from({length: 26}).map((_,i) => (
        <rect key={`t${i}`} x={i*6} y={6} width={1} height={2} fill="#2a2a2a" />
      ))}
      {/* hanging spotlights */}
      {[20,55,80,105,140].map((x,i) => (
        <g key={`l${i}`}>
          <rect x={x-2} y={6} width={4} height={5} fill="#2a2a2a" />
          <rect x={x-1} y={11} width={2} height={2} fill={['#ff4488','#44ccff','#ffd84a','#aa55ff','#ff6644'][i]} />
        </g>
      ))}
      {/* colored beams shooting down (low opacity polygons) */}
      <polygon points="20,11 5,80 40,80"   fill="#ff4488" opacity="0.22" />
      <polygon points="55,11 35,90 80,90"  fill="#44ccff" opacity="0.22" />
      <polygon points="80,11 65,95 100,95" fill="#ffd84a" opacity="0.18" />
      <polygon points="105,11 85,90 130,90" fill="#aa55ff" opacity="0.22" />
      <polygon points="140,11 120,80 155,80" fill="#ff6644" opacity="0.22" />

      {/* back-wall LED strips (vertical) */}
      {[10,18,142,150].map((x,i) => (
        <rect key={`led${i}`} x={x} y={18} width={2} height={50} fill={i%2 ? '#44ccff' : '#ff4488'} opacity="0.5" />
      ))}

      {/* speaker stacks left + right */}
      {/* LEFT stack */}
      <rect x={0}  y={50} width={16} height={36} fill="#1a1a1a" />
      <rect x={0}  y={50} width={16} height={1}  fill="#3a3a3a" />
      <rect x={1}  y={52} width={14} height={10} fill="#0a0a0a" />
      <rect x={1}  y={64} width={14} height={10} fill="#0a0a0a" />
      <rect x={1}  y={76} width={14} height={8}  fill="#0a0a0a" />
      {/* speaker cones */}
      <rect x={4}  y={54} width={8} height={6} fill="#2a2a2a" />
      <rect x={5}  y={55} width={6} height={4} fill="#0a0a0a" />
      <rect x={4}  y={66} width={8} height={6} fill="#2a2a2a" />
      <rect x={5}  y={67} width={6} height={4} fill="#0a0a0a" />
      <rect x={4}  y={78} width={8} height={4} fill="#2a2a2a" />
      {/* RIGHT stack */}
      <rect x={144} y={50} width={16} height={36} fill="#1a1a1a" />
      <rect x={144} y={50} width={16} height={1}  fill="#3a3a3a" />
      <rect x={145} y={52} width={14} height={10} fill="#0a0a0a" />
      <rect x={145} y={64} width={14} height={10} fill="#0a0a0a" />
      <rect x={145} y={76} width={14} height={8}  fill="#0a0a0a" />
      <rect x={148} y={54} width={8} height={6} fill="#2a2a2a" />
      <rect x={149} y={55} width={6} height={4} fill="#0a0a0a" />
      <rect x={148} y={66} width={8} height={6} fill="#2a2a2a" />
      <rect x={149} y={67} width={6} height={4} fill="#0a0a0a" />
      <rect x={148} y={78} width={8} height={4} fill="#2a2a2a" />

      {/* stage floor edge (glossy) */}
      <rect x={16} y={84} width={128} height={2} fill="#2a1a3a" />
      <rect x={16} y={86} width={128} height={1} fill="#5a3a7a" opacity="0.6" />
      {/* smoke wash on stage */}
      <rect x={16} y={80} width={128} height={4} fill="#aa55ff" opacity="0.12" />

      {/* CROWD with raised hands (silhouettes) */}
      <rect x={16} y={86} width={128} height={14} fill="#000" />
      {/* heads */}
      {Array.from({length: 22}).map((_,i) => {
        const x = 18 + i*6;
        const h = 4 + (i*7)%5;
        return <rect key={`hd${i}`} x={x} y={92-h} width={4} height={h+8} fill="#000" />;
      })}
      {/* raised hands / phones */}
      {Array.from({length: 14}).map((_,i) => {
        const x = 22 + i*9 + (i%3);
        const y = 86 + (i%3);
        return (
          <g key={`hand${i}`}>
            <rect x={x} y={y-6} width={1} height={6} fill="#000" />
            <rect x={x-1} y={y-8} width={3} height={2} fill="#000" />
            {/* phone screen glow on a few */}
            {i%3===0 && <rect x={x-1} y={y-8} width={3} height={2} fill="#ffd84a" opacity="0.8" />}
          </g>
        );
      })}

      {/* lens flares — colored dots above stage */}
      <rect x={32} y={42} width={1} height={1} fill="#ff88aa" />
      <rect x={120} y={48} width={1} height={1} fill="#88ccff" />
      <rect x={70} y={36} width={1} height={1} fill="#ffd84a" />
    </svg>
  );
}

const SCENES = [
  { id: 'bedroom', name: '방',     comp: BedroomScene },
  { id: 'studio',  name: '스튜디오', comp: StudioScene },
  { id: 'concert', name: '콘서트',  comp: ConcertScene },
  { id: 'beach',   name: '바다',    comp: BeachScene },
  { id: 'park',    name: '공원',    comp: ParkScene },
  { id: 'runway',  name: '런웨이',  comp: RunwayScene },
  { id: 'city',    name: '도시',    comp: CityScene },
];

Object.assign(window, {
  BedroomScene, BeachScene, RunwayScene, ParkScene, CityScene, StudioScene, ConcertScene,
  SCENES,
});
