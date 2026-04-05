const API = "/api";

export const fetchPhotos = async () => {
  const res = await fetch(`${API}/photos`);
  return res.json();
};

export const uploadPhoto = async (formData) => {
  return fetch(`${API}/photos`, {
    method: "POST",
    body: formData,
  });
};

export const deletePhoto = async (id) => {
  return fetch(`${API}/photos/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
};

export const updatePhotoTitle = async (id, title) => {
  const formData = new FormData();
  formData.append("title", title);
  return fetch(`${API}/photos/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: formData,
  });
};
