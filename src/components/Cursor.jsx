import { useEffect, useRef, useState } from 'react';

// Custom cursor: pink dot + trailing ring. Desktop fine-pointer only,
// disabled for touch and prefers-reduced-motion. Grows with a label over
// products / elements carrying data-cursor-label, grows plain over links/buttons.
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener?.('change', update);
    reduced.addEventListener?.('change', update);
    return () => {
      fine.removeEventListener?.('change', update);
      reduced.removeEventListener?.('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    document.body.classList.add('has-custom-cursor');

    let x = -100; let y = -100; let rx = -100; let ry = -100; let raf = 0;
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dotRef.current) dotRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e) => { x = e.clientX; y = e.clientY; setVisible(true); };
    const onOver = (e) => {
      const labelled = e.target.closest?.('[data-cursor-label]');
      const interactive = e.target.closest?.('a, button, input, select, textarea, [role="button"]');
      setLabel(labelled ? labelled.getAttribute('data-cursor-label') : '');
      setHovering(Boolean(interactive));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  const ringClass = [
    'cursor-ring',
    label ? 'is-labelled' : '',
    hovering && !label ? 'is-hover' : '',
    pressed ? 'is-pressed' : '',
    visible ? 'is-visible' : '',
  ].join(' ');
  return (
    <>
      <div ref={ringRef} className={ringClass} aria-hidden="true">
        {label && <span className="cursor-label">{label}</span>}
      </div>
      <div ref={dotRef} className={`cursor-dot${visible ? ' is-visible' : ''}${label ? ' is-labelled' : ''}`} aria-hidden="true" />
    </>
  );
}
