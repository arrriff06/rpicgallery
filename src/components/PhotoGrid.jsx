import PhotoCard from "./PhotoCard";
import "../styles/gallery.css";

export default function PhotoGrid({ photos }) {
  return (
    <div className="photo-grid">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </div>
  );
}
