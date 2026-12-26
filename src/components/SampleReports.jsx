import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal, SlidingTabs } from "./MotionPrimitives";
import { UnitsPanel, WorksPanel } from "./WorkPlanDossier";
import { AccountsPanel, NoticesPanel } from "./ExecutiveDashboard";

const REPORTS = [
  { id: "obras", label: "Obras", Panel: WorksPanel },
  { id: "unidades", label: "Unidades", Panel: UnitsPanel },
  { id: "cuentas", label: "Cuentas", Panel: AccountsPanel },
  { id: "avisos", label: "Avisos", Panel: NoticesPanel },
];

/* Every sample report the building receives, in one place: one at a time. */
export default function SampleReports() {
  const [reportId, setReportId] = useState("obras");
  const { Panel } = REPORTS.find((r) => r.id === reportId);

  return (
    <section className="sec sec--paper" id="informes">
      <div className="container">
        <Reveal className="sec-head-split">
          <div>
            <h2>Reportes claros de obras y de cuentas.</h2>
            <p className="sec-lead">
              Cada edificio recibe reportes claros y actualizados, sin costo adicional, para
              controlar las obras aprobadas, el origen técnico de cada reclamo y la rendición de
              cuentas en Excel y Power BI.
            </p>
          </div>
          <div className="anon-note">
            <strong>Modelos ilustrativos: casos y cifras 100% ficticios</strong>
            <span>
              Muestran el formato que se exhibe junto a cada convocatoria de asamblea. Muestras
              reales disponibles en entrevista.
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="wp-shell">
          <div className="wp-toolbar">
            <SlidingTabs
              layoutId="report-tabs"
              variant="light"
              activeId={reportId}
              onChange={setReportId}
              tabs={REPORTS}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={reportId}
              className="wp-sheet"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <Panel />
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
