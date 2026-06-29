import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import BrandMark from "./BrandMark";
import { companyInfo } from "../data/projects";

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium tracking-wide transition-colors ${
    isActive ? "text-nbe-gold" : "text-gray-200 hover:text-nbe-gold"
  }`;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-nbe-dark/97 backdrop-blur-md shadow-lg border-b border-nbe-gold/20"
          : "bg-nbe-dark/80 backdrop-blur-sm border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <BrandMark light linkToHome logoClassName="h-16 sm:h-[4.5rem] w-auto max-w-[200px] object-contain" />

        <nav className="hidden lg:flex items-center gap-7">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="text-sm font-medium text-gray-200 hover:text-nbe-gold flex items-center gap-1 tracking-wide"
            >
              Projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-3 bg-nbe-dark border border-nbe-gold/20 shadow-2xl rounded-sm w-60 overflow-hidden">
                {[
                  { to: "/projects/plots", label: "Gated Community Plots" },
                  { to: "/projects/apartments", label: "Apartment" },
                  { to: "/projects/farmland", label: "Farmland" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setDropdownOpen(false)}
                    className="block px-5 py-3.5 text-sm text-gray-200 hover:bg-nbe-gold/10 hover:text-nbe-gold transition tracking-wide"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>

          <Link to="/contact#enquiry" className="luxury-btn text-xs py-2.5 px-5">
            Enquiry Now
          </Link>
        </nav>

        <button
          type="button"
          className="lg:hidden p-2 text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-nbe-dark border-t border-nbe-gold/20 px-4 py-4 space-y-1">
          <NavLink to="/" end className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <span className="block py-3">Home</span>
          </NavLink>
          <p className="text-xs text-nbe-gold tracking-widest uppercase pt-2 px-1">Projects</p>
          {[
            { to: "/projects/plots", label: "Gated Community Plots" },
            { to: "/projects/apartments", label: "Apartment" },
            { to: "/projects/farmland", label: "Farmland" },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="block py-2 pl-3 text-sm text-gray-300" onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <NavLink to="/about" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <span className="block py-3">About</span>
          </NavLink>
          <NavLink to="/contact" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <span className="block py-3">Contact</span>
          </NavLink>
          <Link to="/contact#enquiry" className="block mt-3 text-center luxury-btn justify-center" onClick={() => setMenuOpen(false)}>
            Enquiry Now
          </Link>
        </div>
      )}
    </header>
  );
}
