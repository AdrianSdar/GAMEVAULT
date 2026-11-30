import { games } from "./games.js";
import { showView } from "./views.js";
import { firstTab } from "./tabs.js";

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

      firstTab();
      showView("detail");
    }
  }
}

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