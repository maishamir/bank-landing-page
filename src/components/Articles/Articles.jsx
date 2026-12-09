import { articles } from "../../data/articles";
import Card from "../Card/Card";
import "./Articles.scss";

function Articles() {
  return (
    <section className="articles">
      <h2 className="articles__title">Latest Articles</h2>

      <div className="articles__list">
        {articles.map((art) => {
          return (
            <Card
              key={art.id}
              author={art.author}
              title={art.title}
              desc={art.desc}
              imgURL={art.imgURL}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Articles;
