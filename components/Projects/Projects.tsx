"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "./projectData";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const container = useRef<HTMLDivElement>(null);

useGSAP(
  () => {
    if (!container.current) return;

    const cards = gsap.utils.toArray<HTMLElement>(".project-card");

    cards.forEach((card) => {
      gsap.from(card, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });
  },
  { scope: container }
);

  return (
    <section
      id="projects"
      className="relative bg-[#090909] py-28 text-white"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-40 h-96 w-96 rounded-full bg-orange-500/10 blur-[180px]" />
      <div className="absolute right-0 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[180px]" />

      {/* Main Container */}
      <div
        ref={container}
        className="relative z-10 mx-auto w-full max-w-screen-2xl px-8 lg:px-12"
      >
        <p className="mb-4 uppercase tracking-[8px] text-orange-400">
          Portfolio
        </p>

        <h2 className="mb-20 text-5xl font-black md:text-7xl">
          Projects
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-orange-400 hover:bg-white/10"
            >
              {/* Category */}
              <p className="text-sm uppercase tracking-[4px] text-orange-400">
                {project.category}
              </p>

              {/* Title */}
              <h3 className="mt-4 text-3xl font-bold">
                {project.title}
              </h3>

              {/* Description */}
              <p className="mt-6 leading-8 text-gray-400">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mt-8 flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-orange-400/30 px-4 py-2 text-sm text-orange-300"
                  >
                    {tech}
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