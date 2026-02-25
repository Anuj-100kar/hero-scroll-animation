import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import carImage from "../assets/car.png";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const titleRef = useRef();
    const statsRef = useRef();
    const imageRef = useRef();
    const sectionRef = useRef();

    useEffect(() => {
  // Intro animations
  gsap.from(titleRef.current, {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  gsap.from(statsRef.current.children, {
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    delay: 0.5,
    ease: "power3.out",
  });

  gsap.from(imageRef.current, {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.5,
    ease: "power3.out",
  });

  // Scroll timeline
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top top",
      end: "+=1800",
      scrub: 1.5,
      pin: true,
    },
  });

  tl.to(imageRef.current, {
    x: 600,
    scale: 1.1,
    rotate: 2,
    ease: "none",
  });

  tl.to(
    titleRef.current,
    {
      opacity: 0,
      y: -50,
      ease: "none",
    },
    0
  );

  tl.to(
    statsRef.current,
    {
      opacity: 0,
      y: -30,
      ease: "none",
    },
    0
  );
}, []);
    return (
        <section ref={sectionRef} className="h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white flex flex-col items-center justify-center relative overflow-hidden">

            {/* Headline */}
            <h1
                ref={titleRef}
                className="text-7xl font-extrabold tracking-[0.6em] mb-12 text-white/90"
            >
                WELCOME ITZFIZZ
            </h1>

            {/* Stats */}
            <div ref={statsRef} className="flex gap-16">
                <div className="text-center">
                    <h2 className="text-4xl font-bold">250%</h2>
                    <p className="text-gray-400">Growth</p>
                </div>

                <div className="text-center">
                    <h2 className="text-4xl font-bold">120%</h2>
                    <p className="text-gray-400">Engagement</p>
                </div>

                <div className="text-center">
                    <h2 className="text-4xl font-bold">98%</h2>
                    <p className="text-gray-400">Satisfaction</p>
                </div>
            </div>

            {/* Main Visual */}
            <img
                ref={imageRef}
                src={carImage}
                alt="car"
                className="absolute bottom-10 w-[500px] will-change-transform"
            />
            <div className="absolute bottom-16 w-[600px] h-[200px] bg-red-500/20 blur-3xl rounded-full"></div>
        </section>
    );
};

export default Hero;