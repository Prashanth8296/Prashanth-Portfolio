export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full">

      <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/20 px-8 py-5 backdrop-blur-xl">

        <h1 className="text-2xl font-bold tracking-wider text-orange-400">
          PK
        </h1>

        <nav className="hidden gap-10 text-gray-300 md:flex">

          <a href="#about" className="transition hover:text-orange-400">
            About
          </a>

          <a href="#experience" className="transition hover:text-orange-400">
            Experience
          </a>

          <a href="#projects" className="transition hover:text-orange-400">
            Projects
          </a>

          <a href="#skills" className="transition hover:text-orange-400">
            Skills
          </a>

          <a href="#contact" className="transition hover:text-orange-400">
            Contact
          </a>

        </nav>

      </div>

    </header>
  );
}