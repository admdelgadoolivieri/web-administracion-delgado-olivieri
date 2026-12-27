import React, { useEffect, useRef, useState } from "react";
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
  Phone,
  X,
} from "lucide-react";
import { LINKS, TEAM_AREAS, TERMS, TESTIMONIALS } from "./data/siteData";
import { MagneticWrap, Reveal, ScrollProgress } from "./components/MotionPrimitives";
import ParallaxHero from "./components/ParallaxHero";
import Inspection from "./components/Inspection";
import logoImg from "./assets/logo.webp";
import SampleReports from "./components/SampleReports";
import { Commitments, HowWeWork } from "./components/Method";
import Reviews from "./components/Reviews";
import { track } from "./track";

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
  const menuToggle = useRef(null);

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

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setMobileOpen(false);
      menuToggle.current.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const handleCopyForm = async () => {
    track("clic_copiar_enlace", "contacto");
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
              <span className="brand-sub">RPA CABA N° 17579</span>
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
              onClick={() => track("clic_whatsapp", "encabezado")}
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
                onClick={() => track("clic_presupuesto", "encabezado")}
              >
                Pedí tu presupuesto <ArrowUpRight size={15} />
              </a>
            </MagneticWrap>
          </div>

          <button
            ref={menuToggle}
            type="button"
            className="menu-toggle"
            aria-controls="mobileMenu"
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
              id="mobileMenu"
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
                  Se formó en CAPHAI y en Capacitarte (FCE, UBA), y trabaja en administración de
                  consorcios desde 2018. Hace cursos de actualización todos los años.
                </p>
                <ul className="person-ids">
                  <li>RPA CABA N° 17579</li>
                </ul>
                <p className="person-verify">
                  Comprobala en el{" "}
                  <a href={LINKS.registryCaba} target="_blank" rel="noopener noreferrer">
                    registro oficial de la Ciudad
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

            {TESTIMONIALS.length >= 3 && (
              <Reveal delay={0.08} className="team-block">
                <Reviews />
              </Reveal>
            )}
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
                  <Phone size={17} />
                  <span>Teléfono</span>
                  <a href={LINKS.phone} onClick={() => track("clic_telefono", "contacto")}>
                    11 5907-3399
                  </a>
                </div>
                <div className="crow">
                  <MessageCircle size={17} />
                  <span>WhatsApp</span>
                  <a
                    href={LINKS.whatsappRaw}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("clic_whatsapp", "contacto")}
                  >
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
                    onClick={() => track("clic_presupuesto", "contacto")}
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
          <span>© {new Date().getFullYear()} Administración Rafael Delgado Olivieri</span>
          <span>RPA CABA N° 17579</span>
          <p>
            Este sitio utiliza Google Analytics para obtener estadísticas de visitas. No accede a
            los datos del formulario.
          </p>
        </div>
      </footer>

      {/* Mobile Bottom Sticky Dock */}
      <nav className="mobile-dock" aria-label="Acciones rápidas móviles">
        <a
          href={LINKS.googleForm}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary-light"
          onClick={() => track("clic_presupuesto", "barra_movil")}
        >
          Pedí tu presupuesto
        </a>
        <a
          href={LINKS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-light"
          onClick={() => track("clic_whatsapp", "barra_movil")}
        >
          WhatsApp
        </a>
      </nav>
    </MotionConfig>
  );
}
