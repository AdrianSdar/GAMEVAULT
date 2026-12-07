//Builds the game cards with JavaScript

import { openGame } from "./detail.js";
import { isFavorite, toggleFavorite } from "./favorites.js";

//Draws one card for each game in the list and adds the favorite button to each card.
export function gameCards(list, onChange) {
  const grid = document.querySelector("#game-grid");
  grid.textContent = "";

  for (let i = 0; i < list.length; i++) {
    const game = list[i];

    const item = document.createElement("li");
    const card = document.createElement("article");

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = game.image;
    img.alt = game.alt;
    figure.append(img);

    const genre = document.createElement("p");
    genre.textContent = game.genre + " · " + game.year;

    const title = document.createElement("h3");
    title.textContent = game.title;

    const rating = document.createElement("p");
    rating.textContent = "★ " + game.rating + " (" + game.hours + " hrs)";

    const link = document.createElement("a");
    link.href = "#game-" + game.id;
    link.textContent = "Explore review";
    link.addEventListener("click", (evt) => {
      evt.preventDefault();
      openGame(game.id);
    });

    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("heart");
    heart.setAttribute("aria-label", "Favorite " + game.title);

    if (isFavorite(game.id)) {
      heart.textContent = "♥";
      heart.setAttribute("aria-pressed", "true");
    }
    else {
      heart.textContent = "♡";
      heart.setAttribute("aria-pressed", "false");
    }

    heart.addEventListener("click", () => {
      toggleFavorite(game.id);
      onChange();
    });

    card.append(figure, genre, title, rating, link, heart);
    item.append(card);
    grid.append(item);
  }
}