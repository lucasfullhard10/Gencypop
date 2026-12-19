import { useEffect, useRef } from 'react';

/**
 * Subtle brand-color atmosphere that drifts as the visitor scrolls.
 * Uses the Gencypop cyan, green, warm orange and coral palette at low opacity.
 */
export function ScrollColorFlow() {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    let scheduled = false;
    const update = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        layer.style.setProperty('--brand-scroll', progress.toFixed(4));
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div ref={layerRef} aria-hidden="true" className="scroll-color-flow absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
      <div className="scroll-color-flow__glow scroll-color-flow__cyan" />
      <div className="scroll-color-flow__glow scroll-color-flow__green" />
      <div className="scroll-color-flow__glow scroll-color-flow__orange" />
      <div className="scroll-color-flow__glow scroll-color-flow__coral" />
      <div className="scroll-color-flow__veil" />
    </div>
  );
}
