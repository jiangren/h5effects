import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './GSAPExamples.css';

export default function Timeline() {
  const containerRef = useRef();
  const tl = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      tl.current = gsap.timeline()
        .to(".box", { x: 100, duration: 1 })
        .to(".box", { y: 100, duration: 1 })
        .to(".box", { x: 0, duration: 1 })
        .to(".box", { y: 0, duration: 1 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="container" ref={containerRef}>
      <h2>Timeline</h2>
      <div className="box">Box</div>
      <button onClick={() => tl.current.restart()}>Restart</button>
    </div>
  );
}
