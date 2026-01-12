import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './GSAPExamples.css';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollTriggerExample() {
  const containerRef = useRef();
  const boxRef = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(boxRef.current, {
        scrollTrigger: {
          trigger: boxRef.current,
          start: "top center",
          end: "bottom top",
          scrub: true,
          markers: true
        },
        rotation: 360,
        x: 200
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="container" ref={containerRef}>
      <h2>ScrollTrigger</h2>
      <div className="spacer">Scroll Down</div>
      <div className="box" ref={boxRef}>Animate</div>
      <div className="spacer">End</div>
    </div>
  );
}
