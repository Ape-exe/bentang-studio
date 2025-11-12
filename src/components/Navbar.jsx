import { useState } from "react";
import logo from "../assets/logo.png"; // ✅ import logo

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menus = ["home", "about", "team", "projects", "contact"];

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200">
      <div className="container mx-auto py-3 flex justify-between items-center px-6">

        {/* ✅ Logo Bentang */}
        <a href="#home" className="flex items-center">
          <img src={logo} alt="Bentang Logo" className="h-20 w-auto object-contain"/>
        </a>

        {/* ✅ Desktop Menu */}
        <div className="hidden md:flex gap-8 uppercase text-sm tracking-wide text-gray-700">
          {menus.map((m) => (
            <a
              key={m}
              href={"#" + m}
              className="hover:text-black transition"
            >
              {m}
            </a>
          ))}
        </div>

        {/* ✅ Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-black"
        >
          {open ? "×" : "☰"}
        </button>
      </div>

      {/* ✅ Mobile Menu Dropdown */}
      {open && (
        <div className="md:hidden flex flex-col items-center gap-5 py-5 bg-white text-sm uppercase tracking-wider border-b">
          {menus.map((m) => (
            <a
              key={m}
              href={"#" + m}
              onClick={() => setOpen(false)}
              className="hover:text-black transition text-gray-600"
            >
              {m}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
