import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import './GSAPExamples.css';

export default function FlipCard() {
  const cardRef = useRef();
  const [isFlipped, setIsFlipped] = useState(false);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
        // Initial state or reset not strictly needed for toggle logic handled by state + gsap.to
    });
    return () => ctx.revert();
  }, []);

  const handleClick = () => {
      if (isFlipped) {
          gsap.to(cardRef.current, { rotationY: 0, duration: 0.6 });
      } else {
          gsap.to(cardRef.current, { rotationY: 180, duration: 0.6 });
      }
      setIsFlipped(!isFlipped);
  };

  return (
    <div className="container">
      <h2>Flip Card</h2>
      <div className="card-container" onClick={handleClick}>
          <div className="card" ref={cardRef}>
              <div className="card-face card-front">Front</div>
              <div className="card-face card-back">Back</div>
          </div>
      </div>
    </div>
  );
}
