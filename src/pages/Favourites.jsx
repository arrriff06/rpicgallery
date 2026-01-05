import { useEffect, useState } from "react";

export default function Favourites() {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    const storedFavs = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavs(storedFavs);
  }, []);

  const removeFav = (id) => {
    const updated = favs.filter((item) => item.id !== id);
    setFavs(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
  };

  return (
    <div className="photo-grid">
      {favs.length === 0 && (
        <p style={{ textAlign: "center", width: "100%" }}>
          No favourite photos yet ❤️
        </p>
      )}

      {favs.map((photo) => (
        <div className="photo-card" key={photo.id}>
          <div className="photo-img-wrapper">
            <img src={photo.image_url} alt={photo.title} />

            <span
              className="fav-icon active"
              onClick={() => removeFav(photo.id)}
              title="Remove from favourites"
            >
              ♥
            </span>
          </div>

          <h3 className="photo-title">{photo.title}</h3>
        </div>
      ))}
    </div>
  );
}
