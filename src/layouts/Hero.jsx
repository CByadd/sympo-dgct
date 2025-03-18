import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./../styles/Hero.css";

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }
    );

    gsap.fromTo(
      textRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1.5, ease: "power3.out", delay: 0.5 }
    );
  }, []);

  return (
    <div className="hero-section" ref={heroRef}>
      <div className="background-elements">
        <div className="floating-blob blob1"></div>
        <div className="floating-blob blob2"></div>
        <div className="floating-blob blob3"></div>
        <div className="grid-lines"></div>
        <div className="glow-ring"></div>
      </div>
      <div className="hero-content">
        <h1 ref={textRef}>NOVITAS'25</h1>
        <p>A national level technical symposium will be conducted by Department of Computer science and Engineering,Dhirajlal Gandhi College of Technology, Salem.</p>
        <button className="glow-button">Register Now</button>
      </div>
    </div>
  );
};

export default Hero;
