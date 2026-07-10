"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { education } from "./educationData";
import { FaGraduationCap } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!container.current) return;

      const cards = gsap.utils.toArray<HTMLElement>(".education-card");

      cards.forEach((card) => {
        gsap.from(card, {
          y: 50,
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
    },
    {
      scope: container,
      dependencies: [],
    }
  );

  return (
    <section
      id="education"
      className="relative bg-[#090909] py-28 text-white overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-orange-500/10 blur-[180px]" />

      <div className="absolute right-0 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[180px]" />

      <div
        ref={container}
        className="relative z-10 mx-auto max-w-7xl px-6"
      >
        <p className="mb-4 uppercase tracking-[8px] text-orange-400">
          Academic Journey
        </p>

        <h2 className="mb-20 text-5xl font-black md:text-7xl">
          Education
        </h2>

        <div className="space-y-10">
          {education.map((item) => (
            <div
              key={item.degree}
              className="education-card rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-orange-400 hover:bg-white/10"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-start">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/20">
                  <FaGraduationCap className="text-3xl text-orange-400" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col justify-between md:flex-row md:items-center">
                    <div>
                      <h3 className="text-3xl font-bold">
                        {item.degree}
                      </h3>

                      <p className="mt-2 text-lg text-gray-400">
                        {item.institute}
                      </p>
                    </div>

                    <div className="mt-4 md:mt-0 md:text-right">
                      <p className="font-semibold text-orange-400">
                        {item.period}
                      </p>

                      <p className="mt-2 text-lg text-white">
                        CGPA : {item.cgpa}
                      </p>
                    </div>
                  </div>

                  <p className="mt-8 text-lg leading-8 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}