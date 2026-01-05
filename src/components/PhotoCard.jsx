import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

export default function PhotoCard({ photo }) {
  const { toggleFavorite, favorites } = useContext(FavoritesContext);
  const isFav = favorites.some((p) => p.id === photo.id);

  return (
    <div className="photo-card">
      <img
        src={photo.image_url}
        alt={photo.title}
        onError={(e) => {
          e.target.src = "/logo.svg";
        }}
      />
      <h3>{photo.title}</h3>
      <button onClick={() => toggleFavorite(photo)}>
        {isFav ? "❤️" : "🤍"}
      </button>
    </div>
  );
}
