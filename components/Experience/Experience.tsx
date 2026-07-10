"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "./experienceData";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const container = useRef<HTMLDivElement>(null);
  //useGSAP(
   // () => {
    //  gsap.from(".timeline-card", {
     //   scrollTrigger: {
      //    trigger: container.current,
      //    start: "top 80%",
      //  },
       // y: 80,
       // opacity: 0,
       // duration: 1,
       // stagger: 0.2,
    //    ease: "power3.out",
   //   });
   // },
   // { scope: container }
 // );

  return (
    <section
      id="experience"
      className="relative bg-[#0b0b0b] py-24 text-white"
    >
      {/* Background Glow */}
      <div className="absolute left-20 top-32 h-72 w-72 rounded-full bg-orange-500/10 blur-[140px]" />
      <div className="absolute right-10 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[170px]" />

      {/* Attach ref here */}
      <div
        ref={container}
        className="relative z-10 mx-auto w-full max-w-screen-2xl px-8 lg:px-12"
      >
        <p className="mb-4 uppercase tracking-[8px] text-orange-400">
          Career Journey
        </p>

        <h2 className="mb-20 text-5xl font-black md:text-7xl">
          Experience
        </h2>

        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute left-5 top-10 bottom-0 w-1 bg-gradient-to-b from-orange-500 via-orange-300 to-transparent"></div>

          {experience.map((item, index) => (
            <div
              key={index}
              className="timeline-card group relative mb-16 flex items-start gap-8"
            >
              {/* Timeline Dot */}
              <div className="relative z-20 mt-2">
                <div className="h-10 w-10 rounded-full border-4 border-orange-400 bg-black shadow-[0_0_30px_rgba(255,140,0,0.6)] transition duration-300 group-hover:scale-125"></div>
              </div>

              {/* Timeline Card */}
              <div className="timeline-card w-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-orange-400 hover:bg-white/10">

                <p className="text-sm font-semibold uppercase tracking-[4px] text-orange-400">
                  {item.year}
                </p>

                <h3 className="mt-2 text-3xl font-bold">
                  {item.role}
                </h3>

                <h4 className="mt-2 text-xl text-gray-300">
                  {item.company}
                </h4>

                <p className="mt-6 leading-8 text-gray-400">
                  {item.description}
                </p>

              </div>
            </div>
          ))}
          <div className="h-20"></div>

        </div>
      </div>
    </section>
  );
}