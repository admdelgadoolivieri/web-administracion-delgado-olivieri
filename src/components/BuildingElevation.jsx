import React from "react";
import { motion } from "motion/react";
import { DRONE_ZONES } from "../data/siteData";
import { Zone } from "./BuildingSection";

/* The same building as BuildingSection, seen from outside: same coordinates and
   line weight, so switching views reads as one building. One group per entry of
   DRONE_ZONES (same order). No text inside and aria-hidden: the zone list next
   to it offers the same choice to keyboard and screen readers. */

const STOREYS = [66, 101, 136];
const WINDOWS = [163, 200, 238, 275];

/* Defect spotted in each zone, and where the drone hovers to look at it */
const SPOTS = [
  { x: 172, y: 62, drone: { x: 150, y: 26 } },
  { x: 134, y: 103, drone: { x: 92, y: 84 } },
  { x: 268, y: 132, drone: { x: 232, y: 97 } },
  { x: 333, y: 166, drone: { x: 383, y: 132 } },
];

const SEVERITY = { high: "var(--alert-light)", med: "var(--blue-light)" };
const FLIGHT = { type: "spring", stiffness: 110, damping: 20 };

export default function BuildingElevation({ activeIdx, onSelect }) {
  const spot = SPOTS[activeIdx];
  const zone = (i) => ({ active: activeIdx === i, onSelect: () => onSelect(i) });

  return (
    <svg viewBox="69 6 335 220" width="100%" aria-hidden="true" fill="none" strokeWidth="0.9">
      {/* Street line and lower neighbours */}
      <path
        d="M69 206 H116 M356 206 H404 M69 150 H116 M356 178 H404"
        stroke="rgba(255,255,255,0.28)"
      />

      {/* Party wall: blind, exposed above the neighbour */}
      <Zone {...zone(1)} areas={[{ x: 116, y: 66, w: 36, h: 140 }]}>
        <rect x="116" y="66" width="36" height="140" />
        <path d="M136 82 l-5 11 l6 9 l-6 12 l4 9" />
        <path d="M121 160 h9 M134 160 h9 M127 167 h9 M121 174 h9 M134 174 h9 M127 181 h9 M121 188 h9 M134 188 h9" />
      </Zone>

      {/* Street façade */}
      <Zone {...zone(2)} areas={[{ x: 152, y: 66, w: 160, h: 140 }]}>
        <rect x="152" y="66" width="160" height="140" />
        <path d="M152 101 H312 M152 136 H312 M152 171 H312" />
        {STOREYS.map((y) => (
          <React.Fragment key={y}>
            {WINDOWS.map((x) => (
              <path key={x} d={`M${x} ${y + 9} h26 v18 h-26 Z M${x + 13} ${y + 9} v18`} />
            ))}
            <path d={`M196 ${y + 24} H268 M196 ${y + 24} V${y + 35} M268 ${y + 24} V${y + 35}`} />
          </React.Fragment>
        ))}
        <path d="M210 178 H254 M218 206 V183 H246 V206 M232 183 V206" />
        <path d="M163 182 h38 v14 h-38 Z M263 182 h38 v14 h-38 Z" />
        <path d="M254 131 l8 4 l9 -4 l9 4" />
      </Zone>

      {/* Light well, with its downpipe */}
      <Zone {...zone(3)} areas={[{ x: 312, y: 66, w: 44, h: 140 }]}>
        <rect x="312" y="66" width="44" height="140" />
        {[78, 113, 148, 183].map((y) => (
          <rect key={y} x="320" y={y} width="14" height="12" />
        ))}
        <path d="M346 66 V206 M343 100 h6 M343 135 h6 M343 170 h6" />
      </Zone>

      {/* Roof: parapet, lift machine room and water tank */}
      <Zone {...zone(0)} areas={[{ x: 116, y: 28, w: 240, h: 38 }]}>
        <rect x="116" y="58" width="240" height="8" />
        <path d="M196 58 V34 H252 V58 M232 58 V43 H243 V58" />
        <path d="M286 34 h38 v18 h-38 Z M286 41 H324 M292 52 V58 M318 52 V58" />
        <path d="M130 58 V38 M124 41 H136 M126 45 H134" />
      </Zone>

      {/* Defects: colour encodes urgency, the same as the tag of the record */}
      {SPOTS.map((s, i) => (
        <circle
          key={DRONE_ZONES[i].id}
          className="svg-hit"
          onClick={() => onSelect(i)}
          cx={s.x}
          cy={s.y}
          r="3"
          fill={SEVERITY[DRONE_ZONES[i].severity]}
          stroke="#16171a"
          strokeWidth="1.2"
        />
      ))}

      <motion.circle
        initial={false}
        animate={{ cx: spot.x, cy: spot.y }}
        transition={FLIGHT}
        r="6.5"
        stroke="#ffffff"
      />
      <motion.line
        initial={false}
        animate={{ x1: spot.drone.x, y1: spot.drone.y + 6, x2: spot.x, y2: spot.y }}
        transition={FLIGHT}
        stroke="#ffffff"
        strokeOpacity="0.7"
        strokeDasharray="1.500 3"
      />
      <motion.g initial={false} animate={spot.drone} transition={FLIGHT}>
        <path
          d="M-14 -1 H14 M-14 -1 V-4 M14 -1 V-4 M-20 -4.500 H-8 M8 -4.500 H20"
          stroke="#16171a"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M-14 -1 H14 M-14 -1 V-4 M14 -1 V-4" stroke="#ffffff" strokeWidth="1.6" />
        <path d="M-20 -4.500 H-8 M8 -4.500 H20" stroke="#ffffff" strokeWidth="1.2" />
        <rect x="-7" y="-3.500" width="14" height="6" rx="2.500" fill="#ffffff" />
        <circle cx="0" cy="4" r="2.400" fill="#16171a" stroke="#ffffff" strokeWidth="1.2" />
      </motion.g>
    </svg>
  );
}
