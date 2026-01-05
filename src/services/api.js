const API = "http://localhost/GALLERY-BACKEND";

export const fetchPhotos = async () => {
  const res = await fetch(`${API}/getPhotos.php`);
  return res.json();
};

export const uploadPhoto = async (formData) => {
  return fetch(`${API}/addPhoto.php`, {
    method: "POST",
    body: formData,
  });
};
