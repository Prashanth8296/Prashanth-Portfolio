export default function About() {
  return (
    <section
      id="about"
      className="bg-[#0b0b0b] py-24 text-white"
    >
      <div className="mx-auto w-full max-w-screen-2xl px-8 lg:px-12">

        <h2 className="text-5xl font-bold text-orange-400 mb-12">
          About Me
        </h2>

        <p className="text-xl text-gray-300 leading-10">
          I am a multidisciplinary engineer specializing in both cybersecurity and robotics. I have hands-on experience in SOC operations, Threat intelligence, real-time cyber attack detection and Robot Operating System.
          Alongside cybersecurity, I design and develop robotic systems using ESP32, Raspberry Pi, and embedded systems, focusing on automation and intelligent control.
          My goal is to build secure, intelligent systems that integrate AI, robotics, and cybersecurity to solve real-world problems.
        </p>

      </div>
    </section>
  );
}