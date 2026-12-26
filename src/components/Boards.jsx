import React, { useState } from "react";
import { ClipboardList, Droplet, PaintRoller, Wrench } from "lucide-react";
import { ACCOUNTS_SAMPLE, WORKS_SAMPLE } from "../data/siteData";

/* The reports the administration really hands out, with the same layout and
   colours and made-up data. If the real ones change, change these too. */

const money = (n) =>
  n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const inMillions = (n) =>
  `${(n / 1e6).toLocaleString("es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}M`;
const sum = (list, key) => list.reduce((total, item) => total + item[key], 0);

/* Balance at the end of each month, worked out from the previous one */
function closingBalances({ opening, months }) {
  let balance = opening;
  return months.map((m) => (balance += m.income - m.expense));
}

/* ---------- Drawing helpers: labels are normal text, so they never shrink ---------- */

function Plot({ label, ticks, xLabels, children }) {
  const top = ticks[ticks.length - 1];
  return (
    <div className="plot" role="img" aria-label={label}>
      <div className="plot-area">
        {ticks.map((t) => (
          <span key={t} className="plot-tick" style={{ bottom: `${(t / top) * 100}%` }}>
            <span>{inMillions(t)}</span>
          </span>
        ))}
        {children}
      </div>
      <div className="plot-x">
        {xLabels.map((x) => (
          <span key={x.text} style={{ left: `${x.at}%` }}>
            {x.text}
          </span>
        ))}
      </div>
    </div>
  );
}

const xAt = (i, count) => 4 + (i * 92) / (count - 1);

/* Smooth line that never goes above or below the real values */
function smoothPath(points) {
  const slope = (a, b) => (b.y - a.y) / (b.x - a.x);
  const tangent = points.map((p, i) => {
    if (i === 0 || i === points.length - 1) return 0;
    const before = slope(points[i - 1], p);
    const after = slope(p, points[i + 1]);
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after);
  });
  return points.slice(1).reduce((path, p, i) => {
    const from = points[i];
    const third = (p.x - from.x) / 3;
    return `${path} C${from.x + third} ${from.y + tangent[i] * third} ${p.x - third} ${
      p.y - tangent[i + 1] * third
    } ${p.x} ${p.y}`;
  }, `M${points[0].x} ${points[0].y}`);
}

function Line({ values, top, tone }) {
  const points = values.map((v, i) => ({ x: xAt(i, values.length), y: 100 - (v / top) * 100 }));
  const path = smoothPath(points);
  return (
    <div className={`plot-line tone-${tone}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={`${path} V100 H${points[0].x} Z`} className="plot-fill" />
        <path d={path} className="plot-stroke" vectorEffect="non-scaling-stroke" />
      </svg>
      {points.map((p) => (
        <i key={p.x} style={{ left: `${p.x}%`, top: `${p.y}%` }} />
      ))}
    </div>
  );
}

/* ---------- Accounts ---------- */

function Kpi({ tone, label, value, note }) {
  return (
    <div className={`kpi tone-${tone}`}>
      <dt>{label}</dt>
      <dd className="kpi-value">{money(value)}</dd>
      <dd className="kpi-note">{note}</dd>
    </div>
  );
}

function Block({ tone, title, children }) {
  return (
    <section className="board-block">
      <h4 className={`tone-${tone}`}>{title}</h4>
      {children}
    </section>
  );
}

function MonthBoard() {
  const { opening, months, arrears, expensesByItem } = ACCOUNTS_SAMPLE;
  const last = months[months.length - 1];
  const balances = closingBalances({ opening, months });
  const bars = [
    { name: "Ingresos", value: last.income, tone: "blue", at: 27 },
    { name: "Egresos", value: last.expense, tone: "red", at: 73 },
  ];
  const biggest = Math.max(...expensesByItem.map((e) => e.value));

  return (
    <>
      <dl className="kpis">
        <Kpi tone="navy" label="Saldo inicial" value={balances.at(-2)} note="Saldo anterior de la liquidación" />
        <Kpi tone="blue" label="Total ingresos por cobranzas" value={last.income} note="Pago de expensas e intereses del mes" />
        <Kpi tone="red" label="Total egresos" value={last.expense} note="Egresos realizados en esta liquidación" />
        <Kpi tone="amber" label="Movimientos extras" value={0} note="Sin movimientos extras" />
        <Kpi tone="slate" label="Morosidad al cierre" value={arrears.total} note={`${arrears.units} unidades con saldo deudor`} />
        <Kpi tone="green" label="Saldo final" value={balances.at(-1)} note="Disponibilidades al cierre del mes" />
      </dl>
      <div className="board-blocks">
        <Block tone="blue" title="Ingresos vs egresos del mes">
          <Plot
            label={`Ingresos ${money(last.income)} y egresos ${money(last.expense)}`}
            ticks={[0, 2e6, 4e6, 6e6]}
            xLabels={bars.map((b) => ({ text: b.name, at: b.at }))}
          >
            {bars.map((b) => (
              <span
                key={b.name}
                className={`plot-bar tone-${b.tone}`}
                style={{ left: `${b.at}%`, height: `${(b.value / 6e6) * 100}%` }}
              >
                <span>{money(b.value)}</span>
              </span>
            ))}
          </Plot>
        </Block>
        <Block tone="red" title="Egresos por rubro">
          <ul className="items">
            {expensesByItem.map((e) => (
              <li key={e.name}>
                <span>{e.name}</span>
                <span className="mono">
                  $ {money(e.value)} · {Math.round((e.value / last.expense) * 100)}%
                </span>
                <span className="item-track" aria-hidden="true">
                  <span style={{ width: `${(e.value / biggest) * 100}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </>
  );
}

function HistoryBoard() {
  const { opening, months, arrears } = ACCOUNTS_SAMPLE;
  const balances = closingBalances({ opening, months });
  const names = months.map((m, i) => ({ text: m.name, at: xAt(i, months.length) }));
  const period = `${months.length} meses`;

  return (
    <>
      <dl className="kpis">
        <Kpi tone="navy" label="Saldo inicial" value={opening} note="Saldo anterior al primer mes" />
        <Kpi tone="blue" label="Total ingresos por cobranzas" value={sum(months, "income")} note={`${period} de cobranzas`} />
        <Kpi tone="red" label="Total egresos" value={sum(months, "expense")} note="Egresos del período" />
        <Kpi tone="amber" label="Movimientos extras" value={0} note="Sin movimientos extras" />
        <Kpi tone="slate" label="Morosidad al cierre" value={arrears.total} note={`${arrears.units} unidades con saldo deudor`} />
        <Kpi tone="green" label="Saldo final" value={balances.at(-1)} note="Disponibilidades al cierre" />
      </dl>
      <div className="board-blocks">
        <Block tone="blue" title="Ingresos vs egresos">
          <p className="plot-legend" aria-hidden="true">
            <span className="tone-blue">Ingresos</span>
            <span className="tone-red">Egresos</span>
          </p>
          <Plot
            label={`Ingresos y egresos por mes. ${months
              .map((m) => `${m.name}: ${inMillions(m.income)} y ${inMillions(m.expense)}`)
              .join("; ")}`}
            ticks={[0, 2e6, 4e6, 6e6]}
            xLabels={names}
          >
            <Line values={months.map((m) => m.income)} top={6e6} tone="blue" />
            <Line values={months.map((m) => m.expense)} top={6e6} tone="red" />
          </Plot>
        </Block>
        <Block tone="green" title="Evolución del saldo de disponibilidades">
          <Plot
            label={`Saldo al cierre de cada mes. ${months
              .map((m, i) => `${m.name}: ${money(balances[i])}`)
              .join("; ")}`}
            ticks={[0, 0.5e6, 1e6, 1.5e6, 2e6]}
            xLabels={names}
          >
            <Line values={balances} top={2e6} tone="green" />
          </Plot>
        </Block>
      </div>
    </>
  );
}

const VIEWS = [
  { id: "mes", label: "Del mes", period: "noviembre", View: MonthBoard },
  { id: "historico", label: "Evolución histórica", period: "enero a noviembre", View: HistoryBoard },
];

export function AccountsBoard() {
  const [viewId, setViewId] = useState("mes");
  const { View, period } = VIEWS.find((v) => v.id === viewId);

  return (
    <div className="board">
      <div className="board-head">
        <div>
          <h3>Tablero de control — Consorcio de ejemplo</h3>
          <p>Rendición de cuentas · Período {period}</p>
        </div>
        <div className="board-switch" role="group" aria-label="Período del tablero">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={v.id === viewId}
              onClick={() => setViewId(v.id)}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>
      <View />
    </div>
  );
}

/* ---------- Works ---------- */

const WORK_ICONS = { paint: PaintRoller, water: Droplet, repair: Wrench, paper: ClipboardList };

export function StatusTag({ done }) {
  return (
    <span className={`tag ${done ? "tag--done" : "tag--pending"}`}>
      {done ? "Ejecutado" : "Pendiente"}
    </span>
  );
}

export function WorksBoard() {
  const done = WORKS_SAMPLE.filter((w) => w.done).length;
  const total = WORKS_SAMPLE.length;

  return (
    <div className="works">
      <div className="works-head">
        <h3>Estado del plan de trabajo</h3>
        <p>Plan de trabajo aprobado en asamblea</p>
      </div>
      <div className="works-progress">
        <div>
          <div className="works-bar" aria-hidden="true">
            {WORKS_SAMPLE.map((w) => (
              <span key={w.text} className={w.done ? "is-done" : ""} />
            ))}
          </div>
          <p>
            {done} de {total} trabajos ejecutados · {total - done} pendiente
            {total - done === 1 ? "" : "s"}
          </p>
        </div>
        <p className="works-pct">
          {Math.round((done / total) * 100)}
          <small>%</small>
        </p>
      </div>
      <ul className="works-list">
        {WORKS_SAMPLE.map((w) => {
          const Icon = WORK_ICONS[w.icon];
          return (
            <li key={w.text} className={w.done ? "is-done" : ""}>
              <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
              <span>{w.text}</span>
              <StatusTag done={w.done} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
