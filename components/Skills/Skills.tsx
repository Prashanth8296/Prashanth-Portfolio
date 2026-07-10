"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillCategories } from "./skillsData";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const cards = gsap.utils.toArray<HTMLElement>(".skill-card");

    cards.forEach((card) => {
      gsap.from(card, {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
      });
    });
  });

  return (
    <section
      id="skills"
      className="relative bg-[#080808] py-28 text-white"
    >
      {/* Glow */}
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-[180px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[180px]" />

      <div
        ref={sectionRef}
         className="relative z-10 mx-auto w-full max-w-screen-2xl px-8 lg:px-12"
      >
        <p className="mb-4 uppercase tracking-[8px] text-orange-400">
          Expertise
        </p>

        <h2 className="mb-20 text-5xl font-black md:text-7xl">
          Skills
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="skill-card rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-orange-400"
            >
              <h3 className="mb-8 flex items-center gap-4 text-3xl font-bold">
                <span className="text-4xl">{category.icon}</span>
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm text-orange-300 transition-all hover:bg-orange-500 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}