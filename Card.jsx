// Glass card with a cursor-following spotlight on hover.
export default function Card({ children, className = "", ...props }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`spot glass relative overflow-hidden rounded-2xl transition-colors ${className}`} {...props}>
      {children}
    </div>
  );
}
