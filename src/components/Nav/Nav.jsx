import { useState } from "react";
import menuIcon from "../../assets/images/icon-hamburger.svg";
import closeIcon from "../../assets/images/icon-close.svg";
import logoDark from "../../assets/images/logo-dark.svg";
import "./Nav.scss";

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  console.log(menuIcon);

  return (
    <header className="nav">
      <img src={logoDark} className="nav__logo" />
      <nav aria-label="Main navigation">
        <ul className={`nav__nav ${isMenuOpen ? "nav__nav--open" : ""}`}>
          <li className="nav__item">
            <a href="#">Home</a>
          </li>
          <li className="nav__item">
            <a href="#">About</a>
          </li>
          <li className="nav__item">
            <a href="#">Contact</a>
          </li>
          <li className="nav__item">
            <a href="#">Blog</a>
          </li>
          <li className="nav__item">
            <a href="#">Careers</a>
          </li>
        </ul>
      </nav>

      <button
        className="nav__menuButton"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <img src={isMenuOpen ? closeIcon : menuIcon} alt="" />
      </button>
    </header>
  );
}

export default Nav;
