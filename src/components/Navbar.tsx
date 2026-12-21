import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/brand/Wordmark";
import { RESIDENT_PORTAL_URL } from "@/lib/constants";

const pages = ["Portfolio", "Capital", "Development", "Management", "About", "Contact"];

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const overlay = pathname === "/" && !scrolled && !open;
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 28);
    check();
    window.addEventListener("scroll", check, { passive: true });
    const wide = matchMedia("(min-width: 1200px)");
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    return () => {
      window.removeEventListener("scroll", check);
      wide.removeEventListener("change", close);
    };
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("keydown", escape);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      {open && <div className="menu-shade" aria-hidden onClick={() => setOpen(false)} />}
      <header className={overlay ? "mast overlay" : "mast"} onBlur={e => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}>
        <div className="frame mast-inner">
          <Link to="/" aria-label="Thane & Reeve home" onClick={() => setOpen(false)}>
            <Wordmark size="sm" tone={overlay ? "paper" : "ink"} />
          </Link>
          <button className="menu-switch" ref={toggle} aria-expanded={open}
            aria-label="Toggle menu" aria-controls="navigation" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          <nav id="navigation" aria-label="Main" className={open ? "is-open" : ""} onClick={() => setOpen(false)}>
            {pages.map(page => <NavLink key={page} to={"/" + page.toLowerCase()}>{page}</NavLink>)}
            <a className="resident" href={RESIDENT_PORTAL_URL} target="_blank" rel="noopener noreferrer">
              Resident portal <ArrowUpRight size={14} />
            </a>
            <NavLink className="seller" to="/sell-your-property">Submit a property</NavLink>
          </nav>
        </div>
      </header>
    </>
  );
}
