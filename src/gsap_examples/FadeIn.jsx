import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './GSAPExamples.css';

export default function FadeIn() {
  const boxRef = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(boxRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="container">
      <h2>Fade In</h2>
      <div className="box" ref={boxRef}>Box</div>
    </div>
  );
}
