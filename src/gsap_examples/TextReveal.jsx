import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './GSAPExamples.css';

export default function TextReveal() {
  const textRef = useRef();

  useLayoutEffect(() => {
    const text = textRef.current;
    const chars = text.innerText.split('');
    text.innerHTML = '';

    chars.forEach(char => {
      const span = document.createElement('span');
      span.innerText = char;
      span.style.opacity = 0;
      span.style.display = 'inline-block';
      text.appendChild(span);
    });

    let ctx = gsap.context(() => {
      gsap.to(text.children, {
        opacity: 1,
        y: 0,
        x: 0,
        rotation: 0,
        scale: 1,
        stagger: 0.05,
        duration: 0.5,
        ease: "back.out(1.7)",
        startAt: { y: 20, rotation: 10, scale: 2 }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="container">
      <h2>Text Reveal</h2>
      <h1 ref={textRef} style={{ fontSize: '3rem' }}>GSAP Animation</h1>
    </div>
  );
}
