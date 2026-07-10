"use client";

import { FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!container.current) return;

      const cards = gsap.utils.toArray<HTMLElement>(".contact-card");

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

      ScrollTrigger.refresh();
    },
    {
      scope: container,
      dependencies: [],
    }
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black py-28 text-white"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-orange-500/10 blur-[180px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[180px]" />

      <div
        ref={container}
        className="relative z-10 mx-auto max-w-7xl px-6"
      >
        {/* Heading */}
        <p className="mb-4 uppercase tracking-[8px] text-orange-400">
          Contact
        </p>

        <h2 className="mb-6 text-2xl font-black md:text-5xl">
          Let's Connect
        </h2>

        <p className="mb-16 max-w-3xl text-xl leading-9 text-gray-400">
          I'm currently open to Robotics, Cybersecurity and AI Engineering
          opportunities. Feel free to connect with me.
        </p>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Email */}
          <a
            href="mailto:prashanthkumarganesh@gmail.com"
            className="contact-card h-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-orange-400 hover:bg-white/10"
          >
            <FaEnvelope className="mb-6 text-5xl text-orange-400" />

            <h3 className="mb-3 text-5xl font-bold">Email</h3>

            <p className="break-all text-gray-400">
              prashanthkumarganesh@gmail.com
            </p>
          </a>

          {/* Phone */}
          <a
            href="tel:+918220117076"
            className="contact-card h-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-orange-400 hover:bg-white/10"
          >
            <FaPhone className="mb-6 text-5xl text-orange-400" />

            <h3 className="mb-3 text-5xl font-bold">Phone</h3>

            <p className="text-gray-400">+91 8220117076</p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/prashanthkumar82"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card h-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-orange-400 hover:bg-white/10 md:col-span-2"
          >
            <FaLinkedin className="mb-6 text-5xl text-orange-400" />

            <h3 className="mb-3 text-5xl font-bold">LinkedIn</h3>

            <p className="break-all text-gray-400">
              linkedin.com/in/prashanthkumar82
            </p>
          </a>
        </div>

        {/* Resume Button */}
        <div className="mt-16 flex justify-center">
          <a
            href="/resume.pdf"
            download
            className="rounded-full bg-orange-500 px-10 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:bg-orange-600"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}