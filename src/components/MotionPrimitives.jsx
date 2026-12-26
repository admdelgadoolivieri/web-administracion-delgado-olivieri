import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useSpring } from "motion/react";
import { Plus } from "lucide-react";

/* Motion Primitives inspired: Masked Line Reveal */
export function MaskedLine({ children, delay = 0 }) {
  return (
    <span className="mask-wrap">
      <motion.span
        className="mask-inner"
        initial={{ y: "130%", opacity: 0.01 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* Motion Primitives inspired: Scroll Reveal Wrapper */
export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Magic UI inspired: Number Ticker with Argentine number formatting */
export function NumberTicker({ value, prefix = "", suffix = "", duration = 1100 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frameId;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, duration]);

  const formatted = new Intl.NumberFormat("es-AR").format(Math.abs(display));
  const sign = value < 0 && display !== 0 ? "-" : "";

  return (
    <span ref={ref} className="tabular">
      {sign}
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* Motion Primitives inspired: Sliding Pill Tabs using spring layoutId.
   Always a single row: if the options do not fit, the row scrolls sideways and
   the active option is brought into view. */
export function SlidingTabs({ tabs, activeId, onChange, layoutId, variant = "dark" }) {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const active = list.querySelector('[aria-selected="true"]');
    if (!active) return;
    list.scrollTo({
      left: active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [activeId]);

  return (
    <motion.div
      ref={listRef}
      layoutScroll
      className={`sliding-tabs sliding-tabs--${variant}`}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`sliding-tab ${isActive ? "is-active" : ""}`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="sliding-tab-bg"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="sliding-tab-label">{tab.label}</span>
          </button>
        );
      })}
    </motion.div>
  );
}

/* Closed by default: keeps secondary detail one tap away */
export function Disclosure({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="disclosure">
      <button
        type="button"
        className="disclosure-trigger"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{title}</span>
        <motion.span
          className="disclosure-ico"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22 }}
        >
          <Plus size={17} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="disclosure-body">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Top Spring Scroll Progress Bar */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* Magic UI inspired: Subtle Magnetic Button wrapper for desktop pointers */
export function MagneticWrap({ children, className = "" }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (window.innerWidth < 860 || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setPos({ x: dx, y: dy });
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      style={{ display: "inline-flex" }}
    >
      {children}
    </motion.div>
  );
}
