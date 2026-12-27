import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import zSceneImg from "../assets/hero-z-scene.webp";
import zMidImg from "../assets/hero-z-mid.webp";
import zNearImg from "../assets/hero-z-near.webp";
import { LINKS } from "../data/siteData";
import { MagneticWrap, MaskedLine } from "./MotionPrimitives";
import { track } from "../track";

export default function ParallaxHero() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // 3 distinct scroll speeds across depth planes (disabled cleanly when reduced motion is active)
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 64]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -46]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -118]);
  const nearScale = useTransform(scrollYProgress, [0, 1], [1.05, prefersReduced ? 1.05 : 1.14]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 38]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, prefersReduced ? 1 : 0.2]);

  // Subtle opposing fine-pointer parallax (desktop mouse only; disabled on touch & reduced motion)
  const rawPx = useMotionValue(0);
  const rawPy = useMotionValue(0);
  const px = useSpring(rawPx, { stiffness: 75, damping: 24, mass: 0.6 });
  const py = useSpring(rawPy, { stiffness: 75, damping: 24, mass: 0.6 });

  const scenePx = useTransform(px, [-0.5, 0.5], [7, -7]);
  const scenePy = useTransform(py, [-0.5, 0.5], [5, -5]);
  const midPx = useTransform(px, [-0.5, 0.5], [-15, 15]);
  const midPy = useTransform(py, [-0.5, 0.5], [-9, 9]);
  const nearPx = useTransform(px, [-0.5, 0.5], [-28, 28]);
  const nearPy = useTransform(py, [-0.5, 0.5], [-16, 16]);

  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;

    const handleMove = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      rawPx.set(x);
      rawPy.set(y);
    };
    const handleLeave = () => {
      rawPx.set(0);
      rawPy.set(0);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, [prefersReduced, rawPx, rawPy]);

  return (
    <section className="hero-stage" ref={sectionRef} id="inicio">
      {/* Shared overscan 2.5D depth stack (z-scene + z-mid + z-near) */}
      <div className="parallax-stack" aria-hidden="true">
        <motion.div
          className="parallax-plane plane-scene"
          style={{ y: sceneY, x: prefersReduced ? 0 : scenePx }}
        >
          <motion.img
            src={zSceneImg}
            alt=""
            fetchPriority="high"
            style={{ y: prefersReduced ? 0 : scenePy }}
          />
        </motion.div>

        <motion.div
          className="parallax-plane plane-mid"
          style={{ y: midY, x: prefersReduced ? 0 : midPx }}
        >
          <motion.img
            src={zMidImg}
            alt=""
            style={{ y: prefersReduced ? 0 : midPy }}
          />
        </motion.div>

        <motion.div
          className="parallax-plane plane-near"
          style={{ y: nearY, scale: nearScale, x: prefersReduced ? 0 : nearPx }}
        >
          <motion.img
            src={zNearImg}
            alt=""
            fetchPriority="low"
            style={{ y: prefersReduced ? 0 : nearPy }}
          />
        </motion.div>

        {/* Soft bottom transition scrim to anchor the horizon cleanly */}
        <div className="parallax-horizon-veil" />
      </div>

      {/* Opening copy pocket in the calm left negative space (<= 25 words, 1 primary CTA, zero bottom stat strip) */}
      <motion.div
        className="container hero-stage-inner"
        style={{ y: copyY, opacity: copyOpacity }}
      >
        <div className="hero-copy-pocket">
          <h1 className="hero-h1">
            <MaskedLine delay={0.04}>Orden técnico,</MaskedLine>
            <MaskedLine delay={0.14}>cuentas claras</MaskedLine>
            <MaskedLine delay={0.24}>y presencia real.</MaskedLine>
          </h1>

          <p className="hero-lead">
            Administración de consorcios en la Ciudad de Buenos Aires, con revisión técnica inicial,
            rendición de cuentas mensual y supervisión presencial de los trabajos.
          </p>

          <div className="hero-primary-action">
            <MagneticWrap>
              <a
                href={LINKS.googleForm}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary-light"
                id="heroQuoteBtn"
                onClick={() => track("clic_presupuesto", "portada")}
              >
                Pedí tu presupuesto <ArrowUpRight size={16} />
              </a>
            </MagneticWrap>
          </div>

          {/* Plain text on purpose: no link. Update by hand if the rating changes. */}
          <p className="hero-rating">
            <span aria-hidden="true">★★★★★</span> Calificación 5,0 en Google Maps
          </p>
        </div>
      </motion.div>
    </section>
  );
}
