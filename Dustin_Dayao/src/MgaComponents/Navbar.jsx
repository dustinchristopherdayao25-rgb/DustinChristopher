import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>Dustin</a>

      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
        aria-expanded={open}
      >
        {open ? "✕" : "☰"}
      </button>

      <div className={open ? "links open" : "links"}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About Me</a>
        <a href="#hobbies" onClick={closeMenu}>Hobbies</a>
        <a href="#girlfriend" onClick={closeMenu}>My Gf</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#contacts" onClick={closeMenu}>Contacts</a>
      </div>
    </nav>
  );
}

export default Navbar;