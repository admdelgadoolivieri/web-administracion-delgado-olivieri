import React, { useState } from "react";
import { motion } from "motion/react";
import { INSPECTION_ZONES } from "../data/siteData";
import { Reveal } from "./MotionPrimitives";
import BuildingSection from "./BuildingSection";

/* The whole text is in sight; choosing a zone only lights it up in the drawing */
export default function Inspection() {
  const [idx, setIdx] = useState(0);

  return (
    <section className="sec sec--dark" id="inspeccion">
      <div className="container">
        <Reveal>
          <h2>Qué revisamos en tu edificio.</h2>
          <p className="sec-lead">
            El informe lo firma un ingeniero civil estructuralista (UBA), que también es perito
            oficial de justicia. Al comenzar la gestión, si hace falta, sumamos un vuelo con dron.
            Nada de esto tiene costo adicional para el consorcio.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="inspection-grid">
          <div className="zone-list" role="group" aria-label="Zonas del edificio">
            {INSPECTION_ZONES.map((zone, i) => (
              <button
                key={zone.name}
                type="button"
                aria-pressed={i === idx}
                onClick={() => setIdx(i)}
                className={`zone-item ${i === idx ? "is-active" : ""}`}
              >
                {i === idx && (
                  <motion.span
                    layoutId="zone-indicator"
                    className="zone-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="zone-name">{zone.name}</span>
                <span className="zone-desc">{zone.desc}</span>
              </button>
            ))}
          </div>

          <div className="inspection-drawing">
            <BuildingSection activeIdx={idx} onSelect={setIdx} />
          </div>
        </Reveal>

        <p className="inspection-note">
          También controlamos los vencimientos obligatorios que correspondan a tu edificio, como los
          de ascensores, matafuegos y tanques de agua.
        </p>
      </div>
    </section>
  );
}
