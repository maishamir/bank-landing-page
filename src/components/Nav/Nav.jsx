import { useState } from "react";
import menuIcon from "../../assets/images/icon-hamburger.svg";
import closeIcon from "../../assets/images/icon-close.svg";
import logoDark from "../../assets/images/logo-dark.svg";
import Button from "../Button/Button";
import "./Nav.scss";

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");
  console.log(menuIcon);

  return (
    <header className="nav">
      <img src={logoDark} className="nav__logo" />
      <nav aria-label="Main navigation">
        <ul className={`nav__nav ${isMenuOpen ? "nav__nav--open" : ""}`}>
          <li
            className={`nav__item ${activeItem === "Home" ? "nav__item--active" : ""}`}
            onClick={() => setActiveItem("Home")}
          >
            <a href="#">Home</a>
          </li>
          <li
            className={`nav__item ${activeItem === "About" ? "nav__item--active" : ""}`}
            onClick={() => setActiveItem("About")}
          >
            <a href="#">About</a>
          </li>
          <li
            className={`nav__item ${activeItem === "Contact" ? "nav__item--active" : ""}`}
            onClick={() => setActiveItem("Contact")}
          >
            <a href="#">Contact</a>
          </li>
          <li
            className={`nav__item ${activeItem === "Blog" ? "nav__item--active" : ""}`}
            onClick={() => setActiveItem("Blog")}
          >
            <a href="#">Blog</a>
          </li>
          <li
            className={`nav__item ${activeItem === "Careers" ? "nav__item--active" : ""}`}
            onClick={() => setActiveItem("Careers")}
          >
            <a href="#">Careers</a>
          </li>
        </ul>
      </nav>

      <Button className="nav__cta" />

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
