import React, { useState } from "react";
import { MdClose, MdMenu } from "react-icons/md";
import { Link, NavLink } from "react-router";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="w-full h-30 flex items-center shadow-md sticky top-0 z-50 bg-gradient-to-b from-[#101010]  to-[#00000000]">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex gap-2">
          <img src="loglo-klean.jpg" className="w-6 h-6" alt="" />
          <Link to="/" className="text-xl font-bold text-white">
            Portafolio
          </Link>
        </div>

        {/* Navegación */}
        <nav className="hidden md:flex gap-6 text-lg md:text-md font-medium md:items-center text-white">
          {["/", "/proyectos", "/sobremi", "/contacto"].map((path, i) => (
            <NavLink
              key={path}
              to={path}
              onClick={closeMenu}
              className={({ isActive }) =>
                (isActive
                  ? "text-white font-semibold bg-[#2C66C3] px-1 py-1.5 rounded-xl"
                  : "") + " transition hover:text-[#6C63FF]"
              }
            >
              {["Home", "Proyectos", "Sobre Mi", "Contacto"][i]}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Dropdown - Mobile */}
      {menuOpen && (
        <div className="absolute top-20 left-0 w-full bg-[#101010] px-6 py-4 z-40 md:hidden ">
          <nav className="flex flex-col gap-4 text-white text-base font-medium">
            {["/", "/proyectos", "/sobremi", "/contacto"].map((path, i) => (
              <NavLink
                key={path}
                to={path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  (isActive ? "text-[#2CB67D] font-semibold" : "") +
                  " transition hover:text-[#2CB67D]"
                }
              >
                {["Home", "Proyectos", "Sobre Mi", "Contacto"][i]}
              </NavLink>
            ))}
          </nav>
        </div>
      )}

      <button
        onClick={toggleMenu}
        className="md:hidden text-white mr-3 text-2xl focus:outline-none"
      >
        {menuOpen ? <MdClose /> : <MdMenu />}
      </button>
    </header>
  );
}
