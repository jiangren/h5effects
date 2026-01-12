import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './GSAPExamples.css';

export default function Parallax() {
  const containerRef = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.parallax-item');

      containerRef.current.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = containerRef.current.getBoundingClientRect();

        const x = (clientX - left) / width - 0.5;
        const y = (clientY - top) / height - 0.5;

        items.forEach((item, i) => {
          const depth = (i + 1) * 20;
          gsap.to(item, {
            x: x * depth,
            y: y * depth,
            duration: 0.5,
            ease: "power1.out"
          });
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="container">
      <h2>Parallax (Mouse Move)</h2>
      <div className="parallax-container" ref={containerRef}>
          {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="parallax-item"
                style={{
                    left: `${20 + i * 15}%`,
                    top: `${20 + i * 10}%`,
                    backgroundColor: `hsl(${i * 60}, 70%, 50%)`
                }}
              />
          ))}
      </div>
    </div>
  );
}
