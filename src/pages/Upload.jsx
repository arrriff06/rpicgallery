// Upload.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  // 🔹 State
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔹 Navigation
  const navigate = useNavigate();

  // 🔹 Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a photo");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("image", file);

    setLoading(true);

    try {
      const res = await fetch(
        "http://127.0.0.1/GALLERY-BACKEND/addPhoto.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (data.status === "success") {
        // ✅ Redirect after success
        setTimeout(() => {
          navigate("/");
        }, 600);
      } else {
        alert("Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 UI
  return (
    <div className="upload-page">
      <form className="upload-card" onSubmit={handleSubmit}>
        <h2>Upload Your Photo</h2>
        <p>Share your beautiful moments ✨</p>

        <input
          type="text"
          placeholder="Photo title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload Photo"}
        </button>
      </form>
    </div>
  );
}
