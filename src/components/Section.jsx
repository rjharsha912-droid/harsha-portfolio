import { useEffect, useRef } from "react";

const css = `
html.custom-cursor, html.custom-cursor * { cursor: none !important; }
html.custom-cursor input, html.custom-cursor textarea, html.custom-cursor select { cursor: auto !important; }

.cc { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9999; opacity: 0; }
.cc > span { display: block; border-radius: 9999px; transform: translate(-50%, -50%);
  transition: width .2s, height .2s, background-color .2s; }
.cc-dot > span { width: 8px; height: 8px; background: #c4b5fd; }
.cc-ring > span { width: 34px; height: 34px; border: 1.5px solid #8b5cf6; }

.cc-ring.is-hover > span { width: 56px; height: 56px; background: rgba(139, 92, 246, .18); }
.cc-ring.is-down > span { width: 24px; height: 24px; }
`;

export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    // Mouse irukura devices-la mattum (phone/tablet-la venam)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = dot.current;
    const r = ring.current;
    const mouse = { x: 0, y: 0 };
    const trail = { x: 0, y: 0 };
    let started = false;
    let frame;

    const show = (visible) => {
      d.style.opacity = r.style.opacity = visible ? "1" : "0";
    };

    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!started) {
        Object.assign(trail, mouse);
        started = true;
        document.documentElement.classList.add("custom-cursor");
      }
      d.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      const target = e.target;
      show(!target.closest("input, textarea, select"));
      r.classList.toggle("is-hover", !!target.closest("a, button, [data-cursor]"));
    };

    const animate = () => {
      const speed = reduced ? 1 : 0.18; // kammi panna ring innum slow-a follow pannum
      trail.x += (mouse.x - trail.x) * speed;
      trail.y += (mouse.y - trail.y) * speed;
      r.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`;
      frame = requestAnimationFrame(animate);
    };

    const down = () => r.classList.add("is-down");
    const up = () => r.classList.remove("is-down");
    const leave = () => show(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  return (
    <>
      <style>{css}</style>
      <div ref={dot} className="cc cc-dot" aria-hidden="true"><span /></div>
      <div ref={ring} className="cc cc-ring" aria-hidden="true"><span /></div>
    </>
  );
}
