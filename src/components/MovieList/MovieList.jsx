import React from "react";
import "./MovieList.css";
import Item from "../Item/Item";

export default function MovieList({ movies, setItemId, load }) {
  const moviesArray = Array.isArray(movies) ? movies : [];

  return (
    <section className="list">
      <div className="list__inner">
        {load ? (
          <div className="loader__box">
            <span className="loader"></span>
          </div>
        ): (
          <ul className="movie-list">
            {moviesArray.map((el) => (
              <Item
                key={el.imdbID}
                movie={el}
                setItemId={setItemId}
                itemKey={el.imdbID}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
