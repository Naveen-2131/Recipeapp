import React, { useState } from "react";
import RecipeItem from "./RecipeItem";
import './style.css';

const Recipe = () => {
  const [search, setSearch] = useState("");
  const [MyRecipe, setRecipe] = useState([]);
  const [showFav, setShowFav] = useState(false);

  const searchRecipe = (evt) => {
    if (evt.key === "Enter") {
      fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
        .then((res) => res.json())
        .then((data) => {
          setRecipe(data.meals);
          setSearch("");
          setShowFav(false);
        });
    }
  };

  const showFavorites = () => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setRecipe(favs);
    setShowFav(true);
  };

  return (
    <div className="main">
      <div className="heading">
        <h1>Food Recipe</h1>
      </div>

      <div className="searchBox">
        <input
          type="search"
          placeholder="Search"
          className="search-bar"
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          onKeyPress={searchRecipe}
        />
        <button className="fav-list-btn" onClick={showFavorites}>
          💖 View Favorites
        </button>
      </div>

      <div className="container">
        {MyRecipe == null ? (
          <p className="notSearch">Not found</p>
        ) : (
          MyRecipe.map((res) => <RecipeItem key={res.idMeal} data={res} />)
        )}
      </div>
    </div>
  );
};

export default Recipe;
