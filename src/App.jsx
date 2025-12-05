import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";

function App() {
  const [movies, setMovies] = useState([]);
  const [inpValue, setInpValue] = useState("");
  const [itemId , setItemId] = useState(null);
  const [load , setLoad] = useState(false);

  const KEY = "a153cd68";

  useEffect(() => {
    if (inpValue.trim() === "") {
      setMovies([]);
      return;
    }

    setLoad(true);

    fetch(`https://www.omdbapi.com/?apikey=${KEY}&s=${inpValue}`)
      .then((res) => res.json())
      .then((data) => setMovies(data.Search || []))
      .finally(() => setLoad(false));
  }, [inpValue]);

  return (
    <>
      <Header count={movies} inpValue={inpValue} setInpValue={setInpValue} />
      <Main load={load} movie={movies} itemId={itemId} setItemId={setItemId} />
    </>
  );
}

export default App;
