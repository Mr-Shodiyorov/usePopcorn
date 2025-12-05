export default function Item({ movie, itemKey, setItemId }) {
  return (
    <li
      onClick={() =>
        setItemId((prev) =>
          prev === itemKey ? null : itemKey
        )
      }
      className="list__item"
    >
      <img
        width={70}
        src={movie.Poster}
        alt=""
        className="item__img"
      />
      <div className="item__content">
        <p className="item__title">{movie.Title}</p>
        <p className="item__date">📅 {movie.Year}</p>
      </div>
    </li>
  );
}
