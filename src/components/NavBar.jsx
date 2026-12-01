import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navColor, setNavColor] = useState("#ffffff");
  const { pathname } = useLocation();

  useEffect(() => {
    function handleScroll() {
      const sections = document.querySelectorAll("main section");

      let color = "#ffffff";

      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top;
        const bottom = section.getBoundingClientRect().bottom;

        if (top <= 60 && bottom >= 60) {
          const sectionColor = getComputedStyle(section).backgroundColor;
          if (sectionColor !== "rgba(0, 0, 0, 0)") color = sectionColor;
        }
      });

      setNavColor(color);
    }

    setTimeout(handleScroll, 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const barColor = menuOpen ? "#ffffff" : navColor;

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <Wrapper>
      <nav className="bar" style={{ backgroundColor: barColor, boxShadow: `0 16px 16px ${barColor}` }}>
        <Container className="page-container d-flex align-items-center justify-content-between">
          <Link to="/" className="logo" onClick={closeMenu}>
            CH
          </Link>

          <div className="links">
            <Link to="/" className={pathname === "/" || pathname.startsWith("/case-studies") ? "active" : ""}>
              Work
            </Link>
            <Link to="/about" className={pathname === "/about" ? "active" : ""}>
              About
            </Link>
          </div>

          <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <svg width="26" height="26" viewBox="0 0 26 26">
                <path d="M5 5 L21 21 M21 5 L5 21" stroke="#1a1a1a" strokeWidth="2" />
              </svg>
            ) : (
              <svg width="26" height="26" viewBox="0 0 26 26">
                <path d="M2 9 H24 M2 17 H24" stroke="#1a1a1a" strokeWidth="2" />
              </svg>
            )}
          </button>
        </Container>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={closeMenu}>
            Work
          </Link>
          <Link to="/about" onClick={closeMenu}>
            About
          </Link>
        </div>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.header`
  .bar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    padding: 20px 0;
    transition: background-color 0.6s ease, box-shadow 0.6s ease;
  }

  .logo {
    font-size: 1.6rem;
    font-weight: 700;
    line-height: 1;
    color: #3b6ef6;
  }

  .links {
    display: flex;
    gap: 40px;
  }

  .links a {
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #1a1a1a;
  }

  .links a {
    padding-bottom: 2px;
    border-bottom: 2px solid transparent;
    transition: border-color 0.3s ease;
  }

  .links a:hover,
  .links a.active {
    border-bottom-color: #3b6ef6;
  }

  .menu-button {
    display: none;
    padding: 0;
    border: 0;
    background: none;
  }

  .menu-button svg {
    display: block;
  }

  .mobile-menu {
    position: fixed;
    inset: 0;
    z-index: 999;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 20px;
    padding: 32px 24px;
    background: #ffffff;
  }

  .mobile-menu a {
    font-size: 44px;
    font-weight: 500;
    color: #1a1a1a;
  }

  @media (max-width: 768px) {
    .links {
      display: none;
    }

    .menu-button {
      display: block;
    }
  }
`;
