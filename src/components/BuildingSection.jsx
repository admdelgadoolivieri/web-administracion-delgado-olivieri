import React from "react";
import { motion } from "motion/react";

/* Section drawing of the building, one group per entry of INSPECTION_ZONES (same
   order). It carries no text on purpose: names live in the zone list, so nothing
   becomes unreadable on a phone. The drawing is aria-hidden because the zone
   list already offers the same choice to keyboard and screen readers. */

const LEFT = 116;
const RIGHT = 356;
const CORE_L = 204;
const CORE_R = 268;
const FLOORS = [66, 101, 136, 171]; // top of each storey
const STOREY = 35;
const GROUND = 206;

const IDLE = "#71717a";
const ACTIVE = "#ffffff";

/* Height of the marker for each zone, and where its leader starts. The drone looks
   at the outside (first two zones); the engineer, at the inside. */
const MARKERS = [
  { y: 48, from: 332 },
  { y: 118, from: 364 },
  { y: 188, from: 274 },
  { y: 225, from: 364 },
  { y: 267, from: 364 },
];
const DRONE_ZONES = 2;

/* Clickable part of the building */
function Zone({ active, onSelect, areas, children }) {
  return (
    <g className="svg-hit cut-zone" onClick={onSelect} stroke={active ? ACTIVE : IDLE}>
      {areas.map((a) => (
        <rect
          key={`${a.x}-${a.y}`}
          x={a.x}
          y={a.y}
          width={a.w}
          height={a.h}
          fill={active ? "rgba(255,255,255,0.13)" : "rgba(255,255,255,0.02)"}
          stroke="none"
        />
      ))}
      {children}
    </g>
  );
}

function Unit({ x, y, facadeLeft }) {
  const wall = facadeLeft ? x : x + 88;
  const door = facadeLeft ? x + 74 : x + 5;
  const slab = facadeLeft ? wall - 12 : wall;
  return (
    <>
      <rect x={x} y={y} width="88" height={STOREY} />
      <line x1={wall} y1={y + 9} x2={wall} y2={y + 26} strokeWidth="3.4" />
      <rect x={door} y={y + 14} width="9" height="21" />
      <path d={`M${slab} ${y + STOREY} h12 M${facadeLeft ? slab : slab + 12} ${y + STOREY} v-10`} />
    </>
  );
}

export default function BuildingSection({ activeIdx, onSelect }) {
  const marker = MARKERS[activeIdx];
  const zone = (i) => ({ active: activeIdx === i, onSelect: () => onSelect(i) });

  return (
    <svg viewBox="0 0 480 315" width="100%" aria-hidden="true" fill="none" strokeWidth="1.2">
      <path
        d={`M0 ${GROUND} H${LEFT} M${RIGHT} ${GROUND} H480`}
        stroke="rgba(255,255,255,0.28)"
      />

      {/* Units and façades */}
      <Zone
        {...zone(1)}
        areas={[
          { x: LEFT, y: 66, w: 88, h: 105 },
          { x: CORE_R, y: 66, w: 88, h: 140 },
        ]}
      >
        {FLOORS.slice(0, 3).map((y) => (
          <Unit key={y} x={LEFT} y={y} facadeLeft />
        ))}
        {FLOORS.map((y) => (
          <Unit key={y} x={CORE_R} y={y} />
        ))}
      </Zone>

      {/* Lift shaft, stairs and entrance hall */}
      <Zone
        {...zone(2)}
        areas={[
          { x: CORE_L, y: 66, w: 64, h: 140 },
          { x: LEFT, y: 171, w: 88, h: STOREY },
        ]}
      >
        <path d={`M${CORE_L} 66 V171 H${LEFT} V${GROUND} H${CORE_R} V66`} />
        <path d="M230 66 V206" />
        <path d="M217 66 V108" />
        <rect x="209" y="108" width="16" height="25" />
        {FLOORS.map((y) => (
          <path
            key={y}
            d={`M234 ${y + STOREY} L264 ${y + STOREY / 2} L234 ${y} M230 ${y} H${CORE_R}`}
          />
        ))}
        <path d="M116 180 V206" strokeWidth="3.4" />
        <path d="M160 206 V194 H186 V206" />
      </Zone>

      {/* Roof: lift machine room, water tank and railing */}
      <Zone {...zone(0)} areas={[{ x: LEFT, y: 28, w: 240, h: 38 }]}>
        <path d={`M${LEFT} 66 H${RIGHT}`} strokeWidth="2" />
        <rect x="196" y="34" width="56" height="32" />
        <circle cx="217" cy="51" r="8" />
        <circle cx="217" cy="51" r="1.6" />
        <rect x="286" y="34" width="38" height="22" rx="2" />
        <path d="M286 42 H324 M292 56 V66 M318 56 V66" />
        <path d="M120 56 H190 M120 56 V66 M137 56 V66 M155 56 V66 M172 56 V66 M190 56 V66" />
      </Zone>

      {/* Basement A: gas meters, electrical panels and earth rod */}
      <Zone {...zone(3)} areas={[{ x: LEFT, y: GROUND, w: 240, h: 38 }]}>
        <rect x={LEFT} y={GROUND} width="240" height="38" />
        {[130, 150, 170, 190].map((x) => (
          <React.Fragment key={x}>
            <rect x={x} y="218" width="14" height="16" rx="1.5" />
            <circle cx={x + 7} cy="224" r="3" />
          </React.Fragment>
        ))}
        <path d="M130 213 H204" />
        <rect x="272" y="213" width="22" height="25" />
        <rect x="300" y="213" width="22" height="25" />
        <path d="M277 219 H289 M277 225 H289 M305 219 H317 M305 225 H317" />
        <path d="M322 232 H372 V241 M365 241 H379 M368 245 H376 M370.500 249 H373.500" />
      </Zone>

      {/* Basement B: structure, cistern, pump and boiler */}
      <Zone {...zone(4)} areas={[{ x: LEFT, y: 244, w: 240, h: 46 }]}>
        <path d={`M${LEFT} 244 V290 H${RIGHT} V244`} strokeWidth="2" />
        <path d="M186 244 V290 M192 244 V290 M286 244 V290 M292 244 V290" />
        <rect x="126" y="256" width="48" height="28" />
        <path d="M126 264 q6 -4 12 0 t12 0 t12 0 t12 0" />
        <circle cx="232" cy="275" r="8" />
        <path d="M174 279 H224 M232 267 V250 H262" />
        <rect x="308" y="256" width="32" height="28" rx="4" />
        <circle cx="324" cy="271" r="6" />
        <path d="M324 256 V250 H350" />
      </Zone>

      {/* Marker: drone or engineer */}
      <motion.g
        initial={false}
        animate={{ y: marker.y }}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
      >
        <motion.line
          initial={false}
          animate={{ x1: marker.from }}
          y1="0"
          x2="400"
          y2="0"
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeDasharray="2 4"
        />
        {activeIdx < DRONE_ZONES ? (
          <g transform="translate(424 0)" stroke="#ffffff" strokeLinecap="round">
            <path d="M-14 -1 H14 M-14 -1 V-5 M14 -1 V-5" strokeWidth="1.8" />
            <path d="M-21 -5.500 H-7 M7 -5.500 H21" strokeWidth="1.4" />
            <rect x="-7.500" y="-4" width="15" height="7" rx="2.500" fill="#ffffff" />
            <circle cx="0" cy="5" r="2.600" fill="#16171a" strokeWidth="1.300" />
          </g>
        ) : (
          <g>
            <circle cx="413" cy="0" r="13" fill="#ffffff" />
            <path d="M406.800 1.500 a6.200 6.200 0 0 1 12.400 0 Z" fill="#111214" />
            <rect x="405.500" y="1.500" width="15" height="2.200" rx="1" fill="#111214" />
          </g>
        )}
      </motion.g>
    </svg>
  );
}
