const FAVORITES_KEY = 'vora_favorites'

export const getFavorites = () => {
  return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || []
}

export const addFavorite = (movie) => {
  const favorites = getFavorites()

  if (!favorites.find((item) => item.id === movie.id)) {
    favorites.push(movie)
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  }
}

export const removeFavorite = (id) => {
  const favorites = getFavorites().filter((movie) => movie.id !== id)
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
}

export const isFavorite = (id) => {
  return getFavorites().some((movie) => movie.id === id)
}
