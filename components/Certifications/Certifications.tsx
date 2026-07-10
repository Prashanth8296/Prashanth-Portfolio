"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certificationCategories } from "./certificationsData";

gsap.registerPlugin(ScrollTrigger);

export default function Certifications() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
  () => {
    const cards = gsap.utils.toArray<HTMLElement>(".cert-card");

    cards.forEach((card) => {
      gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });

    ScrollTrigger.refresh();
  },
  { scope: container }
);

  return (
    <section
      id="certifications"
      className="relative bg-[#090909] py-24 text-white"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-24 h-96 w-96 rounded-full bg-orange-500/10 blur-[180px]" />
      <div className="absolute right-0 bottom-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[180px]" />

      <div
        ref={container}
        className="relative z-10 mx-auto w-full max-w-screen-2xl px-8 lg:px-12"
      >
        {/* Heading */}

        <p className="mb-4 uppercase tracking-[8px] text-orange-400">
          Achievements
        </p>

        <h2 className="mb-16 text-5xl font-black md:text-6xl">
          Certifications
        </h2>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2">
          {certificationCategories.map((category) => (
            <div
              key={category.title}
              className="cert-card rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-orange-400 hover:bg-white/10"
            >
              <h3 className="mb-5 text-2xl font-bold text-orange-400">
                {category.title}
              </h3>

              <ul className="space-y-3">
                {category.certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-3 text-[15px] leading-6 text-gray-300 transition duration-300 hover:text-white"
                  >
                    <span className="mt-1 text-green-400">✔</span>

                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}