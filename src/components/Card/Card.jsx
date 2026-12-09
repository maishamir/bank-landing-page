import currencyImg from "../../assets/images/image-currency.jpg";
import "./Card.scss";

function Card({imgURL, author, title, desc}) {
  return (
    <article className="card">
      <div className="card__image">
        <img src={imgURL} alt="" />
      </div>
      <div className="card__content">
        <small className="card__author">by {author}</small>
        <div className="card__body">
          <h3 className="card__title">
            {title}
          </h3>
          <p className="card__text">
            {desc}
          </p>
        </div>
      </div>
    </article>
  );
}

export default Card;
