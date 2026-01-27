import { useEffect, useState } from "react";
import { site } from "/Users/jere9/Desktop/VINO_CULTURA/vinocultura/src/config/site";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

const go = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  
  const headerOffset = 80; // Altura de tu header fijo
  const elementPosition = el.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth"
  });
  
  setOpen(false);
};

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="container header__inner">
        <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); go("top"); }}>
          <img
            className="brand__logo"
            src="images/logo/logo_vc.png"
            srcSet="images/logo/logo_vc.png 128w, images/logo/logo_vc.png 256w, images/logo/logo_vc.png 512w"
            sizes="32px"
            width="32"
            height="32"
            alt={site.brand}
          />
         
        </a>

        <nav className="nav" aria-label="Navegação">
          <button className="nav__link" onClick={() => go("sobre")}>Quem somos</button>
          <button className="nav__link" onClick={() => go("experiencias")}>Experiências</button>
          <button className="nav__link" onClick={() => go("eventos")}>Eventos</button>
          <button className="nav__link" onClick={() => go("local")}>Onde estamos</button>
        </nav>

        <button
          className="menuBtn"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="drawer" role="dialog" aria-label="Menu">
          <div className="drawer__panel card">
            <div className="drawer__top">
              <span className="drawer__title">Menu</span>
              <button className="drawer__close" onClick={() => setOpen(false)} aria-label="Fechar">
                ✕
              </button>
            </div>

            <button className="drawer__item" onClick={() => go("sobre")}>Quem somos</button>
            <button className="drawer__item" onClick={() => go("experiencias")}>Experiências</button>
            <button className="drawer__item" onClick={() => go("eventos")}>Eventos</button>
            <button className="drawer__item" onClick={() => go("local")}>Onde estamos</button>
          </div>

          <button className="drawer__backdrop" aria-label="Fechar menu" onClick={() => setOpen(false)} />
        </div>
      )}
    </header>
  );
}