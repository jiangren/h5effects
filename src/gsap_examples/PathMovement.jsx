import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './GSAPExamples.css';

export default function PathMovement() {
  const boxRef = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Simulating a path movement using keyframes for x/y
      gsap.to(boxRef.current, {
        keyframes: {
          "0%": { x: 0, y: 0 },
          "25%": { x: 100, y: 0 },
          "50%": { x: 100, y: 100 },
          "75%": { x: 0, y: 100 },
          "100%": { x: 0, y: 0 }
        },
        duration: 4,
        repeat: -1,
        ease: "none"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="container">
      <h2>Path Movement (Keyframes)</h2>
      <div className="box" ref={boxRef}>Box</div>
    </div>
  );
}
