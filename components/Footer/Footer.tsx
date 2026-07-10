export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] py-8 text-center text-gray-500">
      <p>
        © {new Date().getFullYear()} Prashanth Kumar G
      </p>

      <p className="mt-2 text-sm">
        Robotics • Cybersecurity • AI 
      </p>
    </footer>
  );
}