import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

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

/* Motion Primitives inspired: Sliding Pill Tabs using spring layoutId.
   Always a single row: if the options do not fit, the row scrolls sideways and
   the active option is brought into view. With the keyboard, Tab reaches the
   active option and the arrows switch. Its panel needs id="panel-<tab id>". */
export function SlidingTabs({ tabs, activeId, onChange, layoutId }) {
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

  const onKeyDown = (e) => {
    const current = tabs.findIndex((t) => t.id === activeId);
    const last = tabs.length - 1;
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onChange(tabs[next].id);
    listRef.current.children[next].focus();
  };

  return (
    <motion.div
      ref={listRef}
      layoutScroll
      className="sliding-tabs"
      role="tablist"
      onKeyDown={onKeyDown}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls={isActive ? `panel-${tab.id}` : undefined}
            tabIndex={isActive ? 0 : -1}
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
