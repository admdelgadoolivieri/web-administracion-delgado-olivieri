import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  CABA_CERTS,
  DRONE_ZONES,
  ENGINEER_ZONES,
  LINKS,
  PRIORITY_LOGIC,
} from "../data/siteData";
import { Disclosure, Reveal, SlidingTabs } from "./MotionPrimitives";
import BuildingElevation from "./BuildingElevation";
import BuildingSection from "./BuildingSection";

export default function InspectionTower() {
  const [mode, setMode] = useState("drone");
  const [idx, setIdx] = useState(0);

  const zones = mode === "drone" ? DRONE_ZONES : ENGINEER_ZONES;
  const active = zones[idx];
  const Drawing = mode === "drone" ? BuildingElevation : BuildingSection;

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setIdx(0);
  };

  return (
    <section className="sec sec--dark" id="inspeccion">
      <div className="container">
        <Reveal className="tower-top">
          <div>
            <h2>Un mismo edificio, dos miradas: dron por fuera e ingeniero por dentro.</h2>
            <p className="sec-lead">
              Combinamos sobrevuelo aéreo de fachadas y medianeras con relevamiento ocular in situ
              de hasta 36 páginas firmado por un{" "}
              <strong>Ingeniero Civil Estructuralista (UBA) matriculado</strong>, incluido sin costo
              adicional.
            </p>
          </div>

          <SlidingTabs
            layoutId="tower-mode-pill"
            variant="dark"
            activeId={mode}
            onChange={handleModeChange}
            tabs={[
              { id: "drone", label: "Vista exterior" },
              { id: "engineer", label: "Corte interior" },
            ]}
          />
        </Reveal>

        <Reveal delay={0.08} className="tower-grid">
          {/* Floor / Area Selector */}
          <div className="floor-rail" role="group" aria-label="Seleccionar nivel del edificio">
            {zones.map((z, i) => {
              const isAct = i === idx;
              return (
                <button
                  key={z.id}
                  type="button"
                  aria-pressed={isAct}
                  onClick={() => setIdx(i)}
                  className={`floor-item ${isAct ? "is-active" : ""}`}
                >
                  {isAct && (
                    <motion.span
                      layoutId="floor-indicator"
                      className="floor-indicator"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="floor-name">{z.short}</span>
                  <span className="floor-code">{z.code}</span>
                </button>
              );
            })}
          </div>

          {/* Drawing: changes only when the visitor picks a zone or a view */}
          <div className="tower-viewport">
            <div className="hud-strip">
              <span className="hud-mode">
                {mode === "drone" ? "Relevamiento exterior con dron" : "Corte técnico de ingeniería"}
              </span>
              <span className="tabular">
                {mode === "drone" ? `Altura ${active.alt}` : active.code}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Drawing activeIdx={idx} onSelect={setIdx} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Animated Diagnostic Dossier */}
          <aside className="dossier-card" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${mode}-${active.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className={`dossier-meta dossier-meta--${active.severity}`}>{active.tag}</p>
                <h3>{active.title}</h3>
                <p>{active.desc}</p>
                <ul className="dossier-bullets">
                  {active.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <a
              href={LINKS.googleForm}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary-light"
            >
              Incluir relevamiento sin cargo <ArrowUpRight size={15} />
            </a>
          </aside>
        </Reveal>

        {/* Secondary detail, closed by default */}
        <Reveal delay={0.12} className="tower-more">
          <Disclosure title="Criterio profesional de prioridades">
            <p className="priority-quote">
              «Siempre primero lo que involucra riesgo a personas, vía pública o vecinos; luego de
              arriba hacia abajo en altura; y finalmente de afuera hacia adentro.»
            </p>
            <div className="priority-cols">
              {PRIORITY_LOGIC.map((p) => (
                <div key={p.step} className="priority-item">
                  <span className="priority-step">{p.step}</span>
                  <div>
                    <strong>{p.title}</strong>
                    <p>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Disclosure>
          <Disclosure title="Las 8 certificaciones auditadas">
            <div className="certs-grid">
              {CABA_CERTS.map((cert) => (
                <div key={cert} className="cert-row">
                  <CheckCircle2 size={15} className="cert-ico" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </Disclosure>
        </Reveal>
      </div>
    </section>
  );
}
