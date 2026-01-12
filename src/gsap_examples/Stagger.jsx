import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './GSAPExamples.css';

export default function Stagger() {
  const containerRef = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".box", {
        opacity: 0,
        y: 50,
        stagger: 0.1,
        duration: 0.8,
        ease: "back.out(1.7)"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="container" ref={containerRef}>
      <h2>Stagger</h2>
      <div className="grid">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="box">{i + 1}</div>
        ))}
      </div>
    </div>
  );
}
