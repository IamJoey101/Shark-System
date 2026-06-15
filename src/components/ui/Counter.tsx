"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface CounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

export default function Counter({ value, suffix = "", className = "" }: CounterProps) {
  const counterRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!counterRef.current) return;

    gsap.fromTo(
      counterRef.current,
      { innerHTML: 0 },
      {
        innerHTML: value,
        duration: 2.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: counterRef.current,
          start: "top 90%",
          once: true,
        },
        snap: { innerHTML: 1 },
        onUpdate: function () {
          if (counterRef.current) {
            // Ensure snap value is converted to a whole number string
            counterRef.current.innerHTML = Math.round(Number(this.targets()[0].innerHTML)).toString();
          }
        }
      }
    );
  }, [value]);

  return (
    <span className={className}>
      <span ref={counterRef}>0</span>
      {suffix}
    </span>
  );
}
