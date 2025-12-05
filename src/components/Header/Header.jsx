import React from "react";
import popcorn from "../../assets/popcorn.png";
import "./Header.css"

export default function Header({inpValue ,setInpValue , count}) {
  
  return (
    <header>
      <div className="header__inner">
        <a href="/" className="header__link">
          <img className="header__logo" src={popcorn} alt="" />
          <h2 className="header__title">usePopcorn</h2>
        </a>
        <div className="header__form">
          <input value={inpValue} type="text" onChange={(e)=>setInpValue(e.target.value)} className="header__input" />
        </div>
        <p className="header__found">Found {count.length} results</p>
      </div>
    </header>
  );
}
