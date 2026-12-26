import React, { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import { LINKS, REVIEW_THEMES, TEAM_AREAS, TERMS, TESTIMONIALS } from "./data/siteData";
import { MagneticWrap, Reveal, ScrollProgress } from "./components/MotionPrimitives";
import ParallaxHero from "./components/ParallaxHero";
import Inspection from "./components/Inspection";
import logoImg from "./assets/logo.webp";
import SampleReports from "./components/SampleReports";
import { Commitments, HowWeWork } from "./components/Method";

const NAV = [
  ["#metodologia", "Cómo trabajamos"],
  ["#inspeccion", "Revisión"],
  ["#informes", "Informes"],
  ["#esquema", "Compromisos"],
  ["#equipo", "Equipo"],
  ["#contacto", "Contacto"],
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* The sections do not exist yet when the browser looks for the #section of a
     shared link, so the jump is made here once they do. */
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }, []);

  const handleCopyForm = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.googleForm);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.open(LINKS.googleForm, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />

      {/* Borderless transparent header at y=0, crisp frosted separation on scroll */}
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`} id="siteHeader">
        <div className="container header-inner">
          <a href="#inicio" className="brand">
            <img src={logoImg} alt="" width="40" height="40" className="brand-logo" />
            <span className="brand-copy">
              <span className="brand-name">Rafael Delgado Olivieri</span>{" "}
              <span className="brand-sub">RPA CABA 17579 · RPAC PBA 1866</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Navegación principal">
            {NAV.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>

          <div className="header-cta">
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm header-wa"
              aria-label="WhatsApp 11 5907-3399"
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </a>
            <MagneticWrap>
              <a
                href={LINKS.googleForm}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary-light btn-sm"
                id="headerQuoteBtn"
              >
                Pedí tu presupuesto <ArrowUpRight size={15} />
              </a>
            </MagneticWrap>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mobile-drawer"
              /* Do not animate height here: while it closes, Motion restores the
                 scroll position and cancels the jump to the chosen section. */
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-drawer-inner">
                {NAV.map(([href, label]) => (
                  <a key={href} href={href} onClick={() => setMobileOpen(false)}>
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <ParallaxHero />
        <HowWeWork />
        <Inspection />
        <SampleReports />
        <Commitments />

        {/* People first, then who backs them and the terms */}
        <section className="sec sec--paper" id="equipo">
          <div className="container">
            <Reveal>
              <h2>Quiénes te van a atender.</h2>
            </Reveal>

            <Reveal delay={0.08} className="people-grid">
              <article className="person">
                <p className="meta-line">Titular de la administración</p>
                <h3>Rafael Delgado Olivieri</h3>
                <p className="person-role">Abogado y administrador de consorcios</p>
                <p>
                  Se formó en CAPHAI y en Capacitarte (FCE, UBA), y co-administró consorcios entre
                  2018 y 2023. Hace cursos de actualización todos los años.
                </p>
                <ul className="person-ids">
                  <li>RPA CABA N° 17579</li>
                  <li>RPAC Prov. Bs. As. N° 1866</li>
                </ul>
                <p className="person-verify">
                  Comprobalas en los registros oficiales de{" "}
                  <a href={LINKS.registryCaba} target="_blank" rel="noopener noreferrer">
                    la Ciudad
                  </a>{" "}
                  y de{" "}
                  <a href={LINKS.registryPba} target="_blank" rel="noopener noreferrer">
                    la Provincia
                  </a>
                  .
                </p>
              </article>

              <article className="person">
                <p className="meta-line">Inspector técnico de la administración</p>
                <h3>Cristian Pérez</h3>
                <p>
                  Supervisa en persona los trabajos del consorcio en las unidades y en los espacios
                  comunes.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.08} className="team-block">
              <h3 className="block-title">Profesionales que nos acompañan</h3>
              <ul className="team-areas">
                {TEAM_AREAS.map((area) => (
                  <li key={area.title}>
                    <h4>{area.title}</h4>
                    <p>{area.desc}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="team-block">
              <h3 className="block-title">Condiciones</h3>
              <dl className="terms">
                {TERMS.map((t) => (
                  <div key={t.term}>
                    <dt>{t.term}</dt>
                    <dd>{t.desc}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.08} className="team-block">
              <h3 className="block-title">Qué destacan en Google Maps</h3>
              <ul className="team-areas">
                {REVIEW_THEMES.map((r) => (
                  <li key={r.title}>
                    <h4>{r.title}</h4>
                    <p>{r.desc}</p>
                  </li>
                ))}
              </ul>
              {TESTIMONIALS.length > 0 && (
                <div className="testimonials">
                  {TESTIMONIALS.map((t) => (
                    <figure key={t.author}>
                      <blockquote>{t.text}</blockquote>
                      <figcaption>{t.author}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              <p className="review-note">Resumen de las opiniones publicadas en Google Maps.</p>
            </Reveal>
          </div>
        </section>

        {/* Contact & Official Google Form */}
        <section className="sec sec--dark" id="contacto">
          <div className="container contact-grid">
            <Reveal>
              <h2>Conversemos sobre tu consorcio.</h2>
              <p className="sec-lead">
                El mismo número atiende consultas y emergencias, por teléfono o WhatsApp.
              </p>

              <div className="contact-rows">
                <div className="crow">
                  <MapPin size={17} />
                  <span>Oficina</span>
                  <a href={LINKS.maps} target="_blank" rel="noopener noreferrer">
                    Cerrito 146, 6° piso, CABA
                  </a>
                </div>
                <div className="crow">
                  <MessageCircle size={17} />
                  <span>Tel. / WhatsApp</span>
                  <a href={LINKS.whatsappRaw} target="_blank" rel="noopener noreferrer">
                    11 5907-3399
                  </a>
                </div>
                <div className="crow">
                  <Clock size={17} />
                  <span>Horarios</span>
                  <p>Lunes a viernes de 8 a 17 h. Emergencias, las 24 horas.</p>
                </div>
                <div className="crow">
                  <Mail size={17} />
                  <span>Correo</span>
                  <a href={LINKS.email}>adm.delgadoolivieri@gmail.com</a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="form-cta-card">
                <div className="seal-lockup">
                  <img
                    src={logoImg}
                    alt="Sello de la Administración Rafael Delgado Olivieri"
                    width="72"
                    height="72"
                    loading="lazy"
                  />
                  <h3>Pedí tu presupuesto</h3>
                </div>

                <p>
                  Completá el formulario y te enviamos una propuesta para tu edificio. Son unas doce
                  preguntas cortas.
                </p>
                <p>
                  Tené a mano la cantidad de unidades y de ascensores, y si hay encargado, cocheras,
                  caldera, amenities o juicios en curso.
                </p>

                <div className="cta-btn-stack">
                  <a
                    href={LINKS.googleForm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary-light"
                    id="openGoogleFormBtn"
                  >
                    Abrir el formulario <ArrowUpRight size={16} />
                  </a>
                  <button
                    type="button"
                    className="link-action-light"
                    id="copyFormLinkBtn"
                    onClick={handleCopyForm}
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? "Enlace copiado al portapapeles" : "Copiar enlace para el Consejo"}
                  </button>
                </div>

                <p className="privacy-note">
                  Los datos enviados se utilizan únicamente para elaborar la propuesta de
                  administración solicitada (Ley&nbsp;25.326).
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© 2026 Administración Rafael Delgado Olivieri</span>
          <span>RPA CABA N° 17579 · RPAC Prov. Bs. As. N° 1866</span>
        </div>
      </footer>

      {/* Mobile Bottom Sticky Dock */}
      <nav className="mobile-dock" aria-label="Acciones rápidas móviles">
        <a
          href={LINKS.googleForm}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary-light"
        >
          Pedí tu presupuesto
        </a>
        <a
          href={LINKS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-light"
        >
          WhatsApp
        </a>
      </nav>
    </MotionConfig>
  );
}
