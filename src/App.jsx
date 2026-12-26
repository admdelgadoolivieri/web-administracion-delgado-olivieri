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
  Shield,
  X,
} from "lucide-react";
import { LINKS, TEAM } from "./data/siteData";
import { MagneticWrap, Reveal, ScrollProgress } from "./components/MotionPrimitives";
import ParallaxHero from "./components/ParallaxHero";
import InspectionTower from "./components/InspectionTower";
import logoImg from "./assets/logo.webp";
import SampleReports from "./components/SampleReports";
import { Roadmap, RulesCatalog } from "./components/WorkSchemeAndBeam";

const NAV = [
  ["#metodologia", "Hoja de ruta"],
  ["#inspeccion", "Dron e ingeniería"],
  ["#informes", "Informes"],
  ["#esquema", "Reglas"],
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
        {/* 3-Plane 2.5D Architectural Parallax Opening Stage */}
        <ParallaxHero />

        {/* The method in four steps, before any detail */}
        <Roadmap />

        {/* Interactive Unified Inspection Tower (Drone + Structural Report) */}
        <InspectionTower />

        {/* Sample reports: works, units, accounts and notices, one at a time */}
        <SampleReports />

        {/* Editorial 8-Rule Catalog */}
        <RulesCatalog />

        {/* Team, Profile & Guarantees */}
        <section className="sec sec--paper" id="equipo">
          <div className="container">
            <Reveal>
              <h2>Ingeniería, contabilidad y derecho al servicio de tu consorcio.</h2>
              <p className="sec-lead">
                Trabajamos con profesionales matriculados en cada disciplina para respaldar obras,
                balances, Reglamentos de Copropiedad y gestión laboral. La nómina completa se
                comparte en cada entrevista y propuesta formal.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="swiss-team-grid">
              {TEAM.map((group) => (
                <div key={group.area} className="swiss-team-col">
                  <h3 className="team-area-title">{group.area}</h3>
                  <ul>
                    {group.members.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.12} className="people-grid">
              <article className="person">
                <p className="meta-line">Titular de la administración</p>
                <h3>Rafael Delgado Olivieri</h3>
                <p className="person-role">Abogado y administrador de consorcios</p>
                <p>
                  Formación en <strong>CAPACITARTE (FCE, UBA)</strong> y <strong>CAPHAI</strong>,
                  con experiencia en estudios jurídicos (2015 a 2017) y co-administración de
                  consorcios (2018 a 2023), más actualización anual en liquidación de sueldos,
                  ascensores, impermeabilización, libros obligatorios y derecho laboral.
                </p>
                <ul className="person-ids">
                  <li>RPA CABA N° 17579</li>
                  <li>RPAC Prov. Bs. As. N° 1866</li>
                </ul>
              </article>

              <article className="person">
                <p className="meta-line">Inspector técnico de la administración</p>
                <h3>Cristian Pérez</h3>
                <p>
                  Supervisión presencial de los trabajos de índole consorcial en las unidades
                  funcionales y espacios comunes.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.12} className="guarantees">
              <h3 className="team-area-title">Condiciones claras y garantías</h3>
              <ul className="guarantee-list">
                <li>
                  <strong>Honorarios CAPHAI (sin IVA adicional):</strong> definidos según tabla oficial por
                  categoría y unidades, con actualización cuatrimestral transparente.
                </li>
                <li>
                  <strong>Sin cargo adicional:</strong> asistencia a asambleas, mediaciones y
                  conciliaciones laborales incluida en los honorarios.
                </li>
                <li>
                  <strong>Seguro de Responsabilidad Civil Profesional vigente:</strong> póliza
                  obligatoria art. 12 Ley 941 CABA emitida por <strong>Federación Patronal Seguros</strong>.
                </li>
                <li>
                  <strong>Referencias comprobables:</strong> contactos de Consejos de Propietarios de
                  edificios administrados disponibles en cada entrevista. Calificación 5,0 en Google
                  Maps.
                </li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Contact & Official Google Form */}
        <section className="sec sec--dark" id="contacto">
          <div className="container contact-grid">
            <Reveal>
              <h2>Conversemos sobre tu consorcio.</h2>
              <p className="sec-lead">
                Unificamos toda la comunicación en un número único: atención administrativa de
                lunes a viernes y guardia exclusiva para emergencias las 24 horas.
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
                    11 5907-3399 (número único)
                  </a>
                </div>
                <div className="crow">
                  <Clock size={17} />
                  <span>Horarios</span>
                  <p>Administración: lun. a vie. de 8 a 17 h. Solo emergencias: 24/7.</p>
                </div>
                <div className="crow">
                  <Mail size={17} />
                  <span>Correo</span>
                  <a href={LINKS.email}>adm.delgadoolivieri@gmail.com</a>
                </div>
                <div className="crow">
                  <Shield size={17} />
                  <span>Matrículas</span>
                  <p>RPA CABA N°&nbsp;17579 y RPAC Prov. Bs. As. N°&nbsp;1866</p>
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
                  <div>
                    <p className="meta-line meta-line--light">Formulario oficial de presupuesto</p>
                    <h3>Pedí tu presupuesto administrativo</h3>
                  </div>
                </div>

                <p>
                  Completá el formulario oficial con los datos de tu consorcio para recibir la
                  propuesta CAPHAI junto al esquema de transparencia, tableros Power BI e informe
                  técnico con dron sin cargo.
                </p>

                <div className="cta-btn-stack">
                  <a
                    href={LINKS.googleForm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary-light"
                    id="openGoogleFormBtn"
                  >
                    Abrir formulario de presupuesto <ArrowUpRight size={16} />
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
          <span>© 2026 Administración Rafael Delgado Olivieri · RPA CABA 17579 · RPAC PBA 1866</span>
          <span>Expensas Claras GCBA · Res. DI-2024-1146 · Federación Patronal R.C.</span>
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
