//Search and filters for the games.

import { games } from "./games.js";
import { gameCards } from "./gamecards.js";
import { isFavorite } from "./favorites.js";

let activeFilter = "all";
let searchText = "";

//Builds the list of games based on the search and filter. If no games match the search and filter a message is shown.
function update() {
  const result = [];
  for (let i = 0; i < games.length; i++) {
    const game = games[i];
    const matchesText = game.title.toLowerCase().includes(searchText) || game.genre.includes(searchText);
    let matchesFilter = false;
    if (activeFilter === "all") {
      matchesFilter = true;
    }
    else if (activeFilter === "favorites") {
      matchesFilter = isFavorite(game.id);
    }
    else {
      matchesFilter = game.genre === activeFilter;
    }
    if (matchesText && matchesFilter) {
      result.push(game);
    }
  }
  gameCards(result, update);
  document.querySelector("#empty-message").hidden = result.length > 0;
}

//Connects the search and filter buttons to the update method.
export function setupFilter() {
  const search = document.querySelector("#search");
  search.addEventListener("input", () => {
    searchText = search.value.toLowerCase();
    update();
  });

  document.querySelector("#toolbar").addEventListener("submit", (evt) => {
    evt.preventDefault();
  });

  const buttons = document.querySelectorAll("#filters button");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", () => {
      activeFilter = buttons[i].getAttribute("data-filter");
      for (let j = 0; j < buttons.length; j++) {
        buttons[j].setAttribute("aria-pressed", String(j === i));
      }
      update();
    });
  }
  update();
}