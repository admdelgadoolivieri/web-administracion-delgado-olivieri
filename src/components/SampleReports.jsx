import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { UNITS_SAMPLE } from "../data/siteData";
import { Reveal, SlidingTabs } from "./MotionPrimitives";
import { AccountsBoard, StatusTag, WorksBoard } from "./Boards";

function UnitsPanel() {
  return (
    <>
      <div className="works-head">
        <h3>Trabajos en los departamentos</h3>
        <p>Primero vemos de dónde viene el problema; eso define quién lo paga</p>
      </div>
      <ul className="units">
        {UNITS_SAMPLE.map((u) => (
          <li key={u.unit}>
            <strong>{u.unit}</strong>
            <div>
              <p>{u.problem}</p>
              <p className="unit-cause">{u.cause}</p>
            </div>
            <p className="unit-payer">
              <span>Lo paga</span> {u.payer}
            </p>
            <StatusTag done={u.done} />
          </li>
        ))}
      </ul>
      <p className="report-note">
        El consorcio paga los daños que vienen de partes comunes. Los que vienen de un departamento
        o de su falta de mantenimiento los paga su propietario.
      </p>
    </>
  );
}

const REPORTS = [
  { id: "cuentas", label: "Cuentas", Panel: AccountsBoard },
  { id: "obras", label: "Obras", Panel: WorksBoard },
  { id: "unidades", label: "Unidades", Panel: UnitsPanel },
];

export default function SampleReports() {
  const [reportId, setReportId] = useState("cuentas");
  const { Panel } = REPORTS.find((r) => r.id === reportId);

  return (
    <section className="sec sec--paper" id="informes">
      <div className="container">
        <Reveal>
          <h2>Vas a saber qué se hizo y cuánto costó.</h2>
          <p className="sec-lead">
            Para cada edificio hacemos un tablero de cuentas por mes y otro con la evolución
            histórica, además del estado de las obras. No tienen costo adicional.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="report">
          <div className="report-toolbar">
            <SlidingTabs
              layoutId="report-tabs"
              activeId={reportId}
              onChange={setReportId}
              tabs={REPORTS}
            />
            <p>Ejemplo resumido, con datos ficticios</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={reportId}
              role="tabpanel"
              id={`panel-${reportId}`}
              aria-labelledby={`tab-${reportId}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <Panel />
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <p className="reports-foot">
          Las expensas llegan por correo, con un código QR para ver las facturas y los comprobantes
          de pago. Las novedades, por un grupo de WhatsApp donde solo escribe la administración.
        </p>
      </div>
    </section>
  );
}
