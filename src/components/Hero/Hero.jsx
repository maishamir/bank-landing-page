import "./Hero.scss";
import Button from "../Button/Button";
import bgMobile from "../../assets/images/bg-intro-mobile.svg";
import mockups from "../../assets/images/image-mockups.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__img">
        <img src={mockups} className="hero__img--mockup" />
      </div>
      <div className="hero__content">
        <h1 className="hero__title">Next generation digital banking</h1>
        <p className="hero__text">
          Take your financial life online. Your DigitalBank account will be a
          one-stop-shop for spending, saving, budgeting, investing, and much
          more.
        </p>
      <Button />
      </div>
    </section>
  );
}

export default Hero;
