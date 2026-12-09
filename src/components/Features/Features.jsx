import { features } from "../../data/features";
import "./Features.scss";

function FeatureCard({ image, title, desc }) {
  return (
    <article className="feature-card">
      <img src={image} alt="" className="feature-card__img" />
      <div className="feature-card__content">
        <h3 className="feature-card__title">{title}</h3>
        <p className="feature-card__desc">{desc}</p>
      </div>
    </article>
  );
}

function Features() {
  return (
    <section className="features">
      <div className="features__text">
        <h2 className="features__title">Why choose DigitalBank?</h2>
        <p className="features__subtitle">
          We leverage Open Banking to turn your bank account into your financial
          hub. Control your finances like never before.
        </p>
      </div>

      <div className="features__list">
        {features.map((f) => {
          return (
            <FeatureCard
              key={f.id}
              image={f.imgURL}
              title={f.title}
              desc={f.desc}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Features;
