//Shows the detail view and the featured game on the start page

import { games } from "./games.js";
import { showView } from "./views.js";
import { firstTab } from "./tabs.js";

//Fills the detail view with the chosen game and shows it
export function openGame(id) {
  for (let i = 0; i < games.length; i++) {
    if (games[i].id === id) {
      const game = games[i];

      document.querySelector("#detail-title").textContent = game.title;

      const info = document.querySelector("#p1");
      info.textContent = "";
      const summary = document.createElement("p");
      summary.textContent = game.summary;
      const facts = document.createElement("p");
      facts.textContent = game.genre + " · " + game.year + " · " + game.hours + " hrs";
      info.append(summary, facts);
      document.querySelector("#p2").textContent = game.review;
      const shots = document.querySelector("#p3");
      shots.textContent = "";
      for (let j = 0; j < game.screenshots.length; j++) {
        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = game.screenshots[j].src;
        img.alt = game.screenshots[j].alt;
        figure.append(img);
        shots.append(figure);
      }
      firstTab();
      showView("detail");
    }
  }
}

//Fills the featured game on the start page from the game data
export function setupHero() {
  const game = games[0];
  const hero = document.querySelector("#featured");

  hero.querySelector("img").src = game.image;
  hero.querySelector("img").alt = game.alt;
  hero.querySelector("h2").textContent = game.title;
  document.querySelector("#featured-summary").textContent = game.summary;
  document.querySelector("#featured-rating").textContent = "★ " + game.rating + " (" + game.hours + " hrs)";

  hero.querySelector("a").addEventListener("click", (evt) => {
    evt.preventDefault();
    openGame(game.id);
  });
}