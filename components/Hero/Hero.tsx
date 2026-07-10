"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [muted, setMuted] = useState(true);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(".tagline", {
      opacity: 0,
      y: 40,
      duration: 0.8,
    })
      .from(
        ".title",
        {
          opacity: 0,
          y: 60,
          duration: 1,
        },
        "-=0.4"
      )
      .from(
        ".subtitle",
        {
          opacity: 0,
          y: 40,
          duration: 0.8,
        },
        "-=0.5"
      )
      .from(
        ".description",
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
        },
        "-=0.5"
      )
      .from(
        ".buttons",
        {
          opacity: 0,
          y: 20,
          duration: 0.8,
        },
        "-=0.5"
      )
      .from(
        ".video-card",
        {
          opacity: 0,
          scale: 0.9,
          duration: 1,
        },
        "-=0.5"
      );

    const timer = setTimeout(() => {
      setShowHint(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const toggleMute = () => {
    if (!videoRef.current) return;

    const video = videoRef.current;

    video.muted = !video.muted;

    if (!video.paused) {
      video.volume = 1;
    }

    setMuted(video.muted);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden"
    >
      {/* Orange Glow */}

      <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-orange-500/20 blur-[180px]" />

      {/* Blue Glow */}

      <div className="absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-[180px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-between gap-20 px-6 py-24 lg:flex-row">

        {/* LEFT */}

        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-8 lg:px-12">

          <p className="tagline uppercase tracking-[8px] text-orange-400">
            Welcome
          </p>

          <h1 className="title mt-6 text-6xl font-black leading-none md:text-8xl">
            PRASHANTH
            <br />
            KUMAR G
          </h1>

          <h2 className="subtitle mt-8 text-2xl leading-10 text-gray-300">
            Robotics Engineer
            <br />
            Cybersecurity Analyst
          </h2>

          <p className="description mt-8 max-w-xl leading-8 text-gray-400">
            Passionate about Robotics, Machine Vision,
            Artificial Intelligence, Industrial Automation
            and Cybersecurity.
          </p>

          <div className="buttons mt-10 flex flex-wrap gap-5">

            <button className="rounded-full bg-orange-500 px-8 py-4 transition hover:bg-orange-600">
              Download Resume
            </button>

            <button className="rounded-full border border-white/20 px-8 py-4 transition hover:border-orange-500">
              View Projects
            </button>

          </div>

        </div>

        {/* RIGHT */}

        <div className="video-card relative w-full max-w-md">

          {/* Ambient Video */}

          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 -z-10 h-full w-full scale-110 rounded-3xl object-cover opacity-30 blur-3xl"
          >
            <source src="/videos/intro.mp4" type="video/mp4" />
          </video>

          {/* Main Video */}

          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full rounded-3xl border border-white/10 shadow-2xl"
          >
            <source src="/videos/intro.mp4" type="video/mp4" />
          </video>

          {/* Speaker Button */}

          <div className="mt-6 flex justify-center">

            <button
              onClick={toggleMute}
              className="rounded-full border border-white/20 bg-white/10 p-5 backdrop-blur-xl transition-all duration-300 hover:bg-orange-500 hover:scale-110"
            >
              {muted ? (
                <FaVolumeMute size={22} />
              ) : (
                <FaVolumeUp size={22} />
              )}
            </button>

          </div>

          {showHint && (

            <p className="mt-4 animate-pulse text-center text-orange-300">
              🔊 Click the speaker icon to enable audio
            </p>

          )}

        </div>

      </div>

    </section>
  );
}