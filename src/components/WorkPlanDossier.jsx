import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  Hammer,
  Info,
  Wrench,
  Zap,
} from "lucide-react";
import {
  COMMON_AREAS_STAGES,
  UNIT_WORKS_SAMPLE,
  WORK_PLAN_SAMPLE,
} from "../data/siteData";
import { Disclosure, NumberTicker, SlidingTabs } from "./MotionPrimitives";

function CategoryIcon({ type }) {
  switch (type) {
    case "electric":
      return <Zap size={15} />;
    case "water":
      return <Droplets size={15} />;
    case "facade":
      return <Building2 size={15} />;
    case "mech":
      return <Wrench size={15} />;
    case "unit":
      return <Hammer size={15} />;
    default:
      return <ClipboardCheck size={15} />;
  }
}

function WorkRow({ item, done }) {
  return (
    <li className={`wp-row ${done ? "" : "wp-row--pending"}`}>
      <span className="wp-row-ico">
        <CategoryIcon type={item.category} />
      </span>
      <span className="wp-row-text">{item.text}</span>
      <span className={`wp-badge ${done ? "wp-badge--done" : "wp-badge--pending"}`}>
        {done && <CheckCircle2 size={14} />}
        <span className="wp-badge-label">{item.status}</span>
      </span>
    </li>
  );
}

function ApprovedPlan() {
  const { completedCount, totalCount, progressPct } = WORK_PLAN_SAMPLE;
  return (
    <>
      <div className="wp-progress-head">
        <div className="wp-progress-left">
          <h3 className="wp-title">Plan aprobado en asamblea</h3>
          <div className="wp-segments" aria-hidden="true">
            {Array.from({ length: totalCount }).map((_, idx) => (
              <motion.span
                key={idx}
                className="wp-seg"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>
          <p className="wp-progress-sub">
            {completedCount} de {totalCount} ítems del plan ejecutados · 0 pendientes
          </p>
        </div>
        <div className="wp-pct-display">
          <NumberTicker value={progressPct} suffix="%" />
        </div>
      </div>

      <ul className="wp-list">
        {WORK_PLAN_SAMPLE.approvedItems.map((item) => (
          <WorkRow key={item.text} item={item} done />
        ))}
      </ul>

      <Disclosure title="Otros trabajos realizados y próximo plan preventivo">
        <div className="wp-split-bottom">
          <div>
            <div className="wp-group-head">
              <h3 className="wp-title">Otros trabajos y gestiones realizadas</h3>
              <span>Incluye gestión ante póliza integral</span>
            </div>
            <ul className="wp-list">
              {WORK_PLAN_SAMPLE.extraItems.map((item) => (
                <WorkRow key={item.text} item={item} done />
              ))}
            </ul>
          </div>
          <div>
            <div className="wp-group-head">
              <h3 className="wp-title">Próximo plan preventivo</h3>
              <span>Programación anticipada</span>
            </div>
            <ul className="wp-list">
              {WORK_PLAN_SAMPLE.nextPlanItems.map((item) => (
                <WorkRow key={item.text} item={item} />
              ))}
            </ul>
          </div>
        </div>
      </Disclosure>
    </>
  );
}

function PendingStage({ stage }) {
  return (
    <>
      <h3 className="wp-title">Lista de trabajos pendientes en espacios comunes</h3>
      <p className="wp-stage-summary">{stage.summary}</p>
      <ol className="wp-stage-list">
        {stage.items.map((item) => (
          <li key={item.num} className="wp-stage-item">
            <span className="wp-stage-num tabular">{item.num}</span>
            <span>{item.text}</span>
          </li>
        ))}
      </ol>
      <div className="wp-legal-note">
        <Info size={16} />
        <p>
          <strong>Criterio de asamblea:</strong> esta lista representa un orden de prioridades
          sugerido que se exhibe junto con la convocatoria para su aprobación en asamblea y
          posterior cotejo de presupuestos con el Consejo de Propietarios.
        </p>
      </div>
    </>
  );
}

export function WorksPanel() {
  const [viewId, setViewId] = useState("plan");
  const stage = COMMON_AREAS_STAGES.find((s) => s.id === viewId);

  return (
    <>
      <SlidingTabs
        layoutId="works-tabs"
        variant="line"
        activeId={viewId}
        onChange={setViewId}
        tabs={[
          { id: "plan", label: "Plan aprobado" },
          ...COMMON_AREAS_STAGES.map((s) => ({ id: s.id, label: s.short })),
        ]}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={viewId}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {stage ? <PendingStage stage={stage} /> : <ApprovedPlan />}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export function UnitsPanel() {
  const [activeDep, setActiveDep] = useState(null);

  return (
    <>
      <div className="wp-stage-bar">
        <h3 className="wp-title">
          Seguimiento de unidades: diferenciación técnica entre daño común y daño privativo
        </h3>
        <div className="wp-dep-chips" role="group" aria-label="Dependencias entre unidades">
          <span className="wp-dep-label">Dependencias:</span>
          {UNIT_WORKS_SAMPLE.dependencies.map((dep) => {
            const isActive = activeDep === dep.id;
            return (
              <button
                key={dep.id}
                type="button"
                className={`wp-dep-btn ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveDep(isActive ? null : dep.id)}
                title={dep.note}
              >
                <span>{dep.from}</span>
                <ArrowRight size={12} />
                <strong>{dep.to}</strong>
              </button>
            );
          })}
        </div>
      </div>

      <div className="wp-units-list">
        <div className="wp-units-head">
          <span>Unidad</span>
          <span>Trabajo reportado</span>
          <span>Causa / Origen técnico</span>
          <span>Estado</span>
        </div>
        {UNIT_WORKS_SAMPLE.rows.map((row) => {
          const dimmed = activeDep !== null && row.depId !== activeDep;
          return (
            <div
              key={row.unit}
              className={`wp-unit-row ${dimmed ? "is-dimmed" : ""}`}
            >
              <div className="wp-unit-id">{row.unit}</div>
              <div className="wp-unit-work">
                <span className="wp-unit-rubro">{row.rubro}</span>
                <p>{row.desc}</p>
              </div>
              <div className="wp-unit-cause">{row.cause}</div>
              <div className="wp-unit-status">
                <span
                  className={`wp-badge ${
                    row.tone === "reimburse" ? "wp-badge--reimburse" : "wp-badge--pending"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="wp-legal-note">
        <Info size={16} />
        <p>
          <strong>Aclaración legal:</strong> {UNIT_WORKS_SAMPLE.disclaimer}
        </p>
      </div>
    </>
  );
}
