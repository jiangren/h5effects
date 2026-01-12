import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './GSAPExamples.css';

export default function Keyframes() {
  const boxRef = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(boxRef.current, {
        keyframes: {
            "0%":   { x: 0,   y: 0,   backgroundColor: "red" },
            "25%":  { x: 100, y: 0,   backgroundColor: "blue" },
            "50%":  { x: 100, y: 100, backgroundColor: "green" },
            "75%":  { x: 0,   y: 100, backgroundColor: "yellow" },
            "100%": { x: 0,   y: 0,   backgroundColor: "red" }
        },
        duration: 3,
        repeat: -1,
        ease: "power1.inOut"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="container">
      <h2>Keyframes</h2>
      <div className="box" ref={boxRef} style={{ backgroundColor: 'red' }}>Box</div>
    </div>
  );
}
