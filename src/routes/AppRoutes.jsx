import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Gallery from "../pages/Gallery";
import Upload from "../pages/Upload";
import Favourites from "../pages/Favourites";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import { FavoritesProvider } from "../context/FavoritesContext";
import AboutUs from "../pages/AboutUs";
import { Analytics } from "@vercel/analytics/react";

export default function AppRoutes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [allPhotos, setAllPhotos] = useState([]);

  return (
    <BrowserRouter>
      <FavoritesProvider>
        <Header />
        <Navigation
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          photos={allPhotos}
        />
        <Routes>
          <Route
            path="/"
            element={
              <Gallery
                searchTerm={searchTerm}
                setAllPhotos={setAllPhotos}
              />
            }
          />
          <Route path="/upload" element={<Upload />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/about" element={<AboutUs />} /> 
        </Routes>
        <Analytics />
      </FavoritesProvider>
    </BrowserRouter>
  );
}
