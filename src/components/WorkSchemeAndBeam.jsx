import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { EIGHT_RULES, ROADMAP_STEPS } from "../data/siteData";
import { Reveal, SlidingTabs } from "./MotionPrimitives";
import lobbyImg from "../assets/lobby.webp";

/* Magic UI inspired Animated Beam 4-Phase Workflow */
export function Roadmap() {
  return (
    <section className="sec sec--white" id="metodologia">
      <div className="container">
        <Reveal className="sec-head-inline">
          <div>
            <h2>Cómo ordenamos un consorcio en cuatro fases concretas.</h2>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="beam-flow">
          <div className="beam-track" aria-hidden="true">
            <div className="beam-pulse" />
          </div>
          <div className="beam-grid">
            {ROADMAP_STEPS.map((st) => (
              <article key={st.num} className="beam-node">
                <span className="beam-badge">{st.num}</span>
                <h3>{st.title}</h3>
                <p>{st.desc}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* Editorial 8-Rule Catalog with Motion Accordion */
export function RulesCatalog() {
  const [filter, setFilter] = useState("all");
  const [openNum, setOpenNum] = useState("01");

  const visibleRules = EIGHT_RULES.filter(
    (r) => filter === "all" || r.cat.split(" ").includes(filter)
  );

  return (
    <section className="sec sec--white" id="esquema">
      <div className="container editorial-grid">
        <Reveal className="editorial-left">
          <h2>Ocho reglas escritas, cero zonas grises.</h2>
          <p className="sec-lead">
            Reglas explícitas desde el primer presupuesto: quién pide cotizaciones, cuándo se paga
            una factura y cómo se somete nuestra continuidad en cada asamblea.
          </p>
          <div className="editorial-img-frame">
            <img
              src={lobbyImg}
              alt="Hall de consorcio mantenido bajo estándar profesional"
              width="960"
              height="720"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="editorial-right">
          <div className="filter-wrap">
            <SlidingTabs
              layoutId="rules-filter-pill"
              variant="light"
              activeId={filter}
              onChange={(next) => {
                setFilter(next);
                const first = EIGHT_RULES.find(
                  (r) => next === "all" || r.cat.split(" ").includes(next)
                );
                if (first) setOpenNum(first.num);
              }}
              tabs={[
                { id: "all", label: "Todas (8)" },
                { id: "obras", label: "Obras" },
                { id: "finanzas", label: "Finanzas" },
                { id: "gobierno", label: "Consejo" },
              ]}
            />
          </div>

          <div className="catalog-list">
            {visibleRules.map((rule) => {
              const isOpen = openNum === rule.num;
              return (
                <div key={rule.num} className={`cat-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="cat-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenNum(isOpen ? null : rule.num)}
                  >
                    <span className="cat-num">{rule.num}</span>
                    <span className="cat-title">{rule.title}</span>
                    <span className="cat-tag">{rule.tag}</span>
                    <motion.span
                      className="cat-ico"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <Plus size={17} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="cat-body">{rule.body}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
