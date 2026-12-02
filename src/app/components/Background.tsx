"use client";
import { useEffect, useRef } from "react";

export default function Background() {
  const lit = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        lit.current?.style.setProperty("--x", `${e.pageX}px`);
        lit.current?.style.setProperty("--y", `${e.pageY}px`);
      });
    };
    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <div className="bg-grid absolute inset-0" />
      <div ref={lit} className="bg-grid-lit absolute inset-0" />
      <div className="beam-glow absolute left-1/2 top-[-340px] h-[760px] w-[1200px] max-w-[200vw] -translate-x-1/2" />
    </div>
  );
}
