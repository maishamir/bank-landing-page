import currencyImg from "../../assets/images/image-currency.jpg";
import "./Card.scss";

function Card() {
  return (
    <article className="card">
      <div className="card__image">
        <img src={currencyImg} alt="" />
      </div>
      <div className="card__content">
        <small className="card__author">by Claire Robinson</small>
        <div className="card__body">
          <h3 className="card__title">
            Receive money in any currency with no fees
          </h3>
          <p className="card__text">
            The word is getting smaller and we're becoming more mobile. So why
            should you be forced to only receive money in a single ...
          </p>
        </div>
      </div>
    </article>
  );
}

export default Card;
