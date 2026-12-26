import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Info } from "lucide-react";
import { BROADCAST_SAMPLES, DASHBOARD_SAMPLE } from "../data/siteData";
import { NumberTicker, SlidingTabs } from "./MotionPrimitives";

/* Month names sit under the chart as normal text: inside the drawing they
   shrink with it and become unreadable on a phone. */
const CHART_W = 460;
function ChartLabels({ points }) {
  return (
    <div className="chart-labels" aria-hidden="true">
      {points.map((p) => (
        <span key={p.label} style={{ left: `${(p.x / CHART_W) * 100}%` }}>
          {p.label}
        </span>
      ))}
    </div>
  );
}

const SALDO_POINTS = [
  { x: 46, y: 125, label: "Inicio", i: null },
  { x: 142, y: 76, label: "Mes 1", i: 0 },
  { x: 238, y: 66, label: "Mes 2", i: 1 },
  { x: 334, y: 82, label: "Mes 3", i: 2 },
  { x: 424, y: 46, label: "Mes 4", i: 3 },
];

export function AccountsPanel() {
  const [tab, setTab] = useState("flujo");
  const [hoverMonth, setHoverMonth] = useState(null);

  const months = DASHBOARD_SAMPLE.months;
  const activeMonth = hoverMonth !== null ? months[hoverMonth] : months[months.length - 1];

  return (
    <div className="accounts-grid">
      <div>
        <h3 className="wp-title">Rendición de cuentas ejecutiva</h3>
        <p className="accounts-period">{DASHBOARD_SAMPLE.periodLabel}</p>
        <dl className="kpi-list">
          {DASHBOARD_SAMPLE.kpis.map((kpi) => (
            <div key={kpi.label} className={`exec-kpi exec-kpi--${kpi.accent}`}>
              <dt className="exec-kpi-label">{kpi.label}</dt>
              <dd className="exec-kpi-val">
                <NumberTicker
                  value={kpi.value}
                  prefix={kpi.prefix || ""}
                  suffix={kpi.suffix || ""}
                />
              </dd>
              <dd className="exec-kpi-sub">{kpi.sub}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <SlidingTabs
          layoutId="bi-tabs-pill"
          variant="line"
          activeId={tab}
          onChange={setTab}
          tabs={[
            { id: "flujo", label: "Ingresos y egresos" },
            { id: "saldo", label: "Saldo" },
            { id: "origen", label: "Detalle" },
          ]}
        />

        <AnimatePresence mode="wait">
          {tab === "flujo" && (
            <motion.div
              key="flujo"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <div className="chart-legend-row">
                <span>Evolución mensual (en millones de $)</span>
                <div className="chart-legend">
                  <span><i style={{ background: "#111214" }} /> Ingresos</span>
                  <span><i style={{ background: "#a1a1aa" }} /> Egresos</span>
                </div>
              </div>

              <svg viewBox="0 20 460 134" width="100%" role="img" aria-label="Gráfico Ingresos vs Egresos">
                {[30, 72, 114, 150].map((y) => (
                  <line key={y} x1="24" y1={y} x2="436" y2={y} stroke="#ecece9" />
                ))}
                {months.map((m, i) => {
                  const x = 68 + i * 105;
                  const ingH = (m.ing / 12) * 116;
                  const egrH = (m.egr / 12) * 116;
                  const isSel = hoverMonth === i;
                  return (
                    <g
                      key={m.m}
                      className="svg-hit"
                      onMouseEnter={() => setHoverMonth(i)}
                      onClick={() => setHoverMonth(i)}
                    >
                      <rect
                        x={x - 24}
                        y={150 - ingH}
                        width="20"
                        height={ingH}
                        rx="2"
                        fill="#111214"
                        opacity={isSel || hoverMonth === null ? 0.95 : 0.4}
                      />
                      <rect
                        x={x + 2}
                        y={150 - egrH}
                        width="20"
                        height={egrH}
                        rx="2"
                        fill="#a1a1aa"
                        opacity={isSel || hoverMonth === null ? 0.95 : 0.4}
                      />
                    </g>
                  );
                })}
              </svg>
              <ChartLabels points={months.map((m, i) => ({ x: 67 + i * 105, label: m.m }))} />

              <div className="bi-readout-strip tabular">
                <strong>{activeMonth.m}:</strong>
                <span>Ingresos {activeMonth.ingStr}</span>
                <span>Egresos {activeMonth.egrStr}</span>
                <span>Saldo cierre {activeMonth.saldoStr}</span>
              </div>
            </motion.div>
          )}

          {tab === "saldo" && (
            <motion.div
              key="saldo"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <div className="chart-legend-row">
                <span>Evolución del saldo de disponibilidades al cierre</span>
                <div className="chart-legend">
                  <span><i style={{ background: "#111214" }} /> Disponibilidades</span>
                </div>
              </div>

              <svg viewBox="0 20 460 134" width="100%" role="img" aria-label="Evolución del saldo de disponibilidades">
                {[30, 72, 114, 150].map((y) => (
                  <line key={y} x1="24" y1={y} x2="436" y2={y} stroke="#ecece9" />
                ))}
                <polygon
                  fill="rgba(17, 18, 20, 0.08)"
                  points="46,150 46,125 142,76 238,66 334,82 424,46 424,150"
                />
                <polyline
                  fill="none"
                  stroke="#111214"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="46,125 142,76 238,66 334,82 424,46"
                />
                {SALDO_POINTS.map((pt) => (
                  <g
                    key={pt.label}
                    className="svg-hit"
                    onMouseEnter={() => pt.i !== null && setHoverMonth(pt.i)}
                    onClick={() => pt.i !== null && setHoverMonth(pt.i)}
                  >
                    <circle cx={pt.x} cy={pt.y} r="5" fill="#111214" stroke="#ffffff" strokeWidth="1.5" />
                  </g>
                ))}
              </svg>
              <ChartLabels points={SALDO_POINTS} />

              <div className="bi-readout-strip tabular">
                <strong>{activeMonth.m}:</strong>
                <span>Saldo de disponibilidades conciliado: {activeMonth.saldoStr}</span>
              </div>
            </motion.div>
          )}

          {tab === "origen" && (
            <motion.div
              key="origen"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <div className="sub-kicker">Estado de origen y aplicación de fondos</div>
              <table className="fin-table">
                <tbody>
                  {DASHBOARD_SAMPLE.origenAplicacion.map((row) => (
                    <tr key={row.label} className={`tone-${row.tone}`}>
                      <td>{row.label}</td>
                      <td className="num tabular">{row.val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="sub-kicker">Indicadores clave del consorcio</div>
              <table className="fin-table">
                <tbody>
                  {DASHBOARD_SAMPLE.indicadoresClave.map((ind) => (
                    <tr key={ind.k}>
                      <td>{ind.k}</td>
                      <td className="num tabular">{ind.v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="wp-legal-note">
          <Info size={16} />
          <p>
            Cada propietario visualiza ingresos, egresos, disponibilidades, morosidad y estado de
            origen y aplicación de fondos. Liquidaciones bajo <strong>Expensas Claras GCBA</strong> y{" "}
            <strong className="nowrap">Res. DI-2024-1146</strong> con código QR a cada factura.
          </p>
        </div>
      </div>
    </div>
  );
}

export function NoticesPanel() {
  const [idx, setIdx] = useState(0);

  return (
    <div className="notices-grid">
      <div>
        <h3 className="wp-title">Grupo de difusión «COMUNICACIONES» y Consorcio en Red</h3>
        <p>
          Cada consorcio recibe expensas por correo vía <strong>consorcioenred.com</strong> (con
          planos, Reglamento y QR de facturas) y novedades por un canal de WhatsApp unidireccional
          sin conversaciones cruzadas.
        </p>
        <p>Conciliación bancaria mensual en Excel y extracto al Consejo.</p>
      </div>

      <div className="wa-sim">
        <div className="wa-sim-head">
          <span>Canal COMUNICACIONES</span>
          <span>Solo avisos de administración</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={idx}
            className="wa-sim-body"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {BROADCAST_SAMPLES[idx].text}
          </motion.p>
        </AnimatePresence>
        <div className="wp-dep-chips" role="group" aria-label="Ejemplos de avisos">
          {BROADCAST_SAMPLES.map((s, i) => (
            <button
              key={s.chip}
              type="button"
              aria-pressed={i === idx}
              onClick={() => setIdx(i)}
              className={`wp-dep-btn ${i === idx ? "is-active" : ""}`}
            >
              {s.chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
