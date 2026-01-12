import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './GSAPExamples.css';

export default function ScaleRotation() {
  const boxRef = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(boxRef.current, {
        rotation: 360,
        scale: 1.5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "elastic.out(1, 0.3)"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="container">
      <h2>Scale & Rotation</h2>
      <div className="box" ref={boxRef}>Box</div>
    </div>
  );
}
