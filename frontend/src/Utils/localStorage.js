export const addFavoriteToLocalStorage = (product) => {
    const favorites = getFavoritesFromLocalStorage();
    if (!favorites.some((p) => p._id === product._id)) {
      favorites.push(product);
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }
  };
  
  export const removeFormLocalStorage = (product_id) => {
    const deleteFavorites = getFavoritesFromLocalStorage();
    const updatedFavorites = deleteFavorites.filter((product) => product._id !== product_id);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };
  // Utils/localStorage.js
export const getFavoritesFromLocalStorage = () => {
    const favorites = localStorage.getItem('favorites');
    return favorites ? JSON.parse(favorites) : [];
  };
  