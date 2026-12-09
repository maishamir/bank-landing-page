import LogoLight from "../../assets/images/logo-light.svg?react";
import fbLogo from "../../assets/images/icon-facebook.svg";
import ytLogo from "../../assets/images/icon-youtube.svg";
import twitterIcon from "../../assets/images/icon-twitter.svg";
import pinIcon from "../../assets/images/icon-pinterest.svg";
import instaIcon from "../../assets/images/icon-instagram.svg";
import "./Footer.scss";
import Button from "../Button/Button";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__links">
        <LogoLight />
        <ul className="footer__social-links">
          <li className="footer__social-item">
            <a href="https://facebook.com">
              <img src={fbLogo} alt="facebook" />
            </a>
          </li>
          <li className="footer__social-item">
            <a href="https://youtube.com">
              <img src={ytLogo} alt="YouTube" />
            </a>
          </li>
          <li className="footer__social-item">
            <a href="https://x.com">
              <img src={twitterIcon} alt="twitter/x" />
            </a>
          </li>
          <li className="footer__social-item">
            <a href="https://pinterest.com">
              <img src={pinIcon} alt="pinterest" />
            </a>
          </li>
          <li className="footer__social-item">
            <a href="https://instagram.com">
              <img src={instaIcon} alt="instagram" />
            </a>
          </li>
        </ul>
      </div>

      <nav aria-label="Footer navigation">
        <ul className="footer__nav">
          <li className="footer__item">About Us</li>
          <li className="footer__item">Contact</li>
          <li className="footer__item">Blog</li>
          <li className="footer__item">Careers</li>
          <li className="footer__item">Support</li>
          <li className="footer__item">Privacy Policy</li>
        </ul>
      </nav>
      <div className="footer__button">
        <Button />
        <small className="footer__copyright">
          {" "}
          &copy; Digitalbank. All Rights Reserved
        </small>
      </div>
    </footer>
  );
}

export default Footer;
