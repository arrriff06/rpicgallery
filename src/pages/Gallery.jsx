import { useEffect, useState } from "react";

export default function Gallery({ searchTerm = "", setAllPhotos }) {  
  const [photos, setPhotos] = useState([]);
  const [favs, setFavs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [highlightedIds, setHighlightedIds] = useState([]); // ✅ track highlighted cards

  const fetchPhotos = () => {
    fetch("http://127.0.0.1/GALLERY-BACKEND/getPhotos.php")
      .then((res) => res.json())
      .then((data) => {
        setPhotos(data);
        setAllPhotos(data); // 🔥 send to parent for search suggestions
      });
  };

  useEffect(() => {
    fetchPhotos();
    const storedFavs = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavs(storedFavs.map((f) => f.id));
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setHighlightedIds([]);
      return;
    }
    const matchedIds = photos
      .filter((p) => p.title.toLowerCase().includes(searchTerm.toLowerCase()))
      .map((p) => p.id);

    setHighlightedIds(matchedIds);

    // Remove highlight after 700ms
    const timer = setTimeout(() => setHighlightedIds([]), 700);
    return () => clearTimeout(timer);
  }, [searchTerm, photos]);

  const toggleFav = (photo) => {
    let stored = JSON.parse(localStorage.getItem("favourites")) || [];
    const exists = stored.find((f) => f.id === photo.id);
    stored = exists ? stored.filter((f) => f.id !== photo.id) : [...stored, photo];
    localStorage.setItem("favourites", JSON.stringify(stored));
    setFavs(stored.map((f) => f.id));
  };

  const deletePhoto = (id) => {
    if (!window.confirm("Delete this photo?")) return;
    const form = new FormData();
    form.append("id", id);
    fetch("http://127.0.0.1/GALLERY-BACKEND/deletePhoto.php", {
      method: "POST",
      body: form,
    }).then(() => fetchPhotos());
  };

  const saveTitle = (id) => {
    const form = new FormData();
    form.append("id", id);
    form.append("title", newTitle);
    fetch("http://127.0.0.1/GALLERY-BACKEND/updateTitle.php", {
      method: "POST",
      body: form,
    }).then(() => {
      setEditingId(null);
      fetchPhotos();
    });
  };

  return (
    <div className="photo-grid">
      {photos.map((photo) => {
        const isMatch = highlightedIds.includes(photo.id);

        return (
          <div
            className={`photo-card ${isMatch ? "highlight" : ""}`}
            key={photo.id}
          >
            <div className="photo-img-wrapper">
              <img src={photo.image_url} alt={photo.title} />
            </div>

            {editingId === photo.id ? (
              <div className="edit-box">
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
                <button onClick={() => saveTitle(photo.id)}>Save</button>
              </div>
            ) : (
              <>
                <h3 className={`photo-title ${isMatch ? "highlight-title" : ""}`}>
                  {photo.title}
                </h3>

                <div className="action-icons">
                  <span
                    className={`fav-icon ${favs.includes(photo.id) ? "active" : ""}`}
                    onClick={() => toggleFav(photo)}
                    title="Favourite"
                  >
                    ♥
                  </span>
                  <span
                    className="edit-icon"
                    onClick={() => {
                      setEditingId(photo.id);
                      setNewTitle(photo.title);
                    }}
                    title="Edit title"
                  >
                    ✎
                  </span>
                  <span
                    className="del-icon"
                    onClick={() => deletePhoto(photo.id)}
                    title="Delete"
                  >
                    🗑️
                  </span>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
