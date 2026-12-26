import React from "react";
import { COMMITMENTS, STEPS } from "../data/siteData";
import { Reveal } from "./MotionPrimitives";
import lobbyImg from "../assets/lobby.webp";

export function HowWeWork() {
  return (
    <section className="sec sec--white" id="metodologia">
      <div className="container">
        <Reveal>
          <h2>Cómo trabajamos.</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <ol className="steps">
            {STEPS.map((step, i) => (
              <li key={step.title} className="step">
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* Everything in sight on purpose: a commitment nobody opens is not read */
export function Commitments() {
  return (
    <section className="sec sec--white" id="esquema">
      <div className="container commitments-grid">
        <Reveal className="commitments-intro">
          <h2>Seis compromisos por escrito.</h2>
          <img
            src={lobbyImg}
            alt="Hall de entrada de un edificio, ordenado y luminoso"
            width="960"
            height="720"
            loading="lazy"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="commitments">
            {COMMITMENTS.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
