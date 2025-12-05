import React from 'react'
import "./Main.css"
import MovieList from '../MovieList/MovieList'
import About from '../About/About'
export default function Main({movie , setItemId, itemId , load}) {
  return (
    <main>
        <MovieList load={load} setItemId={setItemId} movies={movie}/>
        <About setItemId={setItemId} itemId={itemId} />
    </main>
  )
}
