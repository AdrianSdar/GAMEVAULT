const favorites = [];

export function isFavorite(id) {
  return favorites.includes(id);
}

export function toggleFavorite(id) {
  const index = favorites.indexOf(id);
  if (index === -1) {
    favorites.push(id);
  } 
  else {
    favorites.splice(index, 1);
  }
}