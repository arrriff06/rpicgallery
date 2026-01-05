
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navigation({ searchTerm, setSearchTerm, photos }) {
  const [showProfile, setShowProfile] = useState(false);
  const [totalPhotos, setTotalPhotos] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(false);

const suggestions =
  searchTerm && photos
    ? photos.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];


  useEffect(() => {
    fetch("http://127.0.0.1/GALLERY-BACKEND/getPhotos.php")
      .then(res => res.json())
      .then(data => setTotalPhotos(data.length));
  }, []);

  return (
    <header className="header-bar">
      <div className="header-left">
        <div className="header-title">🌸 📷 Gallery</div>
      </div>

      <div className="header-center">
        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Gallery</NavLink>
          <NavLink to="/favourites" className={({ isActive }) => isActive ? "active" : ""}>Favourites</NavLink>
          <NavLink to="/upload" className="upload-btn">➕ Upload</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>About Us</NavLink>
        </nav>
        
      </div>
      

      <div className="header-right">
        {/* Search input */}
       <div className="search-wrapper">
  <input
    className="search"
    type="text"
    placeholder="Search photos..."
    value={searchTerm}
    onChange={(e) => {
      setSearchTerm(e.target.value);
      setShowSuggestions(true);
    }}
    onFocus={() => setShowSuggestions(true)}
    onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
  />

  {showSuggestions && suggestions.length > 0 && (
    <div className="search-suggestions">
      {suggestions.slice(0, 6).map((photo) => (
        <div
          key={photo.id}
          className="suggestion-item"
          onClick={() => {
            setSearchTerm(photo.title);
            setShowSuggestions(false);
          }}
        >
          🔍 {photo.title}
        </div>
      ))}
    </div>
  )}
</div>


        {/* Profile icon */}
        <div className="profile-container" onClick={() => setShowProfile(!showProfile)}>
          <span className="profile-icon">👨🏻‍💻</span>
          {showProfile && (
            <div className="profile-menu">
              <p><strong>My Profile</strong></p>
              <p>Uploaded Photos: {totalPhotos}</p>
              <NavLink to="/upload">Upload New Photo</NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
