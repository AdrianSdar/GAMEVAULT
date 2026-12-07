//Keeps track of the favorite games only when the page is open and not reloaded

const favorites = [];

//Returns true if the game is in the favorites list.
export function isFavorite(id) {
  return favorites.includes(id);
}

//Adds the game to the favorites array or removes it if it's already there
export function toggleFavorite(id) {
  const index = favorites.indexOf(id);
  if (index === -1) {
    favorites.push(id);
  }
  else {
    favorites.splice(index, 1);
  }
}