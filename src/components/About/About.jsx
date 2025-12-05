import React, { use, useEffect, useState } from "react";
import "./About.css";

export default function About({ itemId, setItemId }) {
  const KEY = "a153cd68";
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [favFilms, setFavFilms] = useState([]);
  const [filmRunTime, setRuntime] = useState(0);
  const [filmRating, setRating] = useState(0);

  useEffect(() => {
    if (!itemId) {
      setMovie(null);
      return;
    }

    setLoading(true);
    fetch(`https://www.omdbapi.com/?apikey=${KEY}&i=${itemId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.Response === "False") {
          setMovie(null);
        } else {
          setMovie(data);
        }
      })
      .catch(() => setMovie(null))
      .finally(() => setLoading(false));
  }, [itemId]);

  function addFav() {
    let newObj = {
      id: movie.imdbID,
      title: movie.Title,
      poster: movie.Poster,
      rating: movie.imdbRating,
      runTime: movie.Runtime,
      personalRating: movie.imdbRating,
    };
    setFavFilms([newObj, ...favFilms]);
    setItemId(null);
  }
  function deleteFilm(id) {
    let ask = confirm("You really want to delete this film from favorites ?");
    let deletedArr = favFilms.filter((el) => {
      return el.id != id;
    });
    setFavFilms(ask ? deletedArr : favFilms);
  }
  useEffect(() => {
    const totalMinutes = favFilms.reduce((total, el) => {
      return total + Number(el.runTime.split(" ")[0]);
    }, 0);

    setRuntime(totalMinutes);

    const totalRating = favFilms.reduce((rat, el) => {
      return rat + (+el.rating || 0);
    }, 0);

    setRating(totalRating);
  }, [favFilms]);

  return (
    <section className="about">
      <div className="about__inner">
        {!itemId ? (
          <div className="main">
            <div className="inner">
              <h2 className="watched-title">MOVIES YOU HAVE WATCHED</h2>
              <div className="watched-info">
                <p className="count-movies">
                  <span>#️⃣</span> {favFilms.length} movies
                </p>
                <p className="watched-rating">
                  <span>⭐️</span>{" "}
                  {filmRating == 0
                    ? Number(0)
                    : (filmRating / favFilms.length).toFixed(2)}
                </p>
                <p className="personal-rating">
                  <span>🌟</span> 5.00
                </p>
                <p className="time">
                  <span>⏳️</span>{" "}
                  {filmRunTime == 0
                    ? Number(0)
                    : (filmRunTime / favFilms.length).toFixed(2)}{" "}
                  mins
                </p>
              </div>
            </div>
            <ul className="favList">
              {favFilms.map((el) => (
                <li
                  onClick={() => setItemId(el.id)}
                  className="list__item list__item-2"
                >
                  <div className="right">
                    <img
                      width={70}
                      src={el.poster}
                      alt=""
                      className="item__img"
                    />
                    <div className="item__content item__content-2">
                      <p className="item__title">{el.title}</p>
                      <div className="item__infos">
                        <p className="film-rating">⭐️ {el.rating}</p>
                        <p className="film-pers">🌟 {el.personalRating}</p>
                        <p className="film-runtime">⏳️ {el.runTime}</p>
                      </div>
                    </div>
                  </div>
                  <div className="left">
                    <button
                      className="btn-delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteFilm(el.id);
                      }}
                    >
                      ×
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : loading ? (
          <div className="loader__box">
            <span className="loader"></span>
          </div>
        ) : !movie ? (
          <div className="error">Movie not found.</div>
        ) : (
          <div className="main__inner">
            <div className="top">
              <img
                className="about__img"
                src={movie.Poster}
                alt={movie.Title}
              />
              <button onClick={() => setItemId(null)} className="back">
                Back
              </button>
              <div className="about__content">
                <h3 className="about__title">{movie.Title}</h3>
                <p className="about__which">
                  {movie.Released} - {movie.Runtime}
                </p>
                <p className="about__type">{movie.Genre}</p>
                <p className="about__rating">
                  ⭐️ {movie.imdbRating} IMDb Rating
                </p>
              </div>
            </div>

            <div className="middle">
              <div className="middle__rate">
                <p className="midddle__rate-stars">
                  ⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️
                </p>
                <button onClick={addFav} className="middle__rate-add">
                  Add film to favorites +
                </button>
              </div>
              <div className="middle__about">
                <p className="middle-text">{movie.Plot}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
