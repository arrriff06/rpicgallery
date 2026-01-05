import React from "react";

export default function AboutUs() {
  return (
    <div style={{ padding: "20px", lineHeight: "1.6" }}>
      <h1>About Us</h1>
      <p>Meet our amazing team:</p>
      <ul>
        <li><strong>Arif Hossain</strong> - Project Lead</li>
        <li><strong>Jane Doe</strong> - Frontend Developer</li>
        <li><strong>John Smith</strong> - Backend Developer</li>
      </ul>

      <h2>Our Work</h2>
      <p>
        Our project is a dynamic and user-friendly <strong>Photo Gallery Application</strong> designed
        to help users upload, view, and manage their photos effortlessly. We focused on creating an
        intuitive interface, smooth navigation, and a responsive design that works across devices.
      </p>

      <h2>Key Features</h2>
      <ul>
        <li>Upload and manage photos easily</li>
        <li>Search photos by title with suggestions</li>
        <li>Mark favorite photos and view them separately</li>
        <li>Responsive design for both desktop and mobile</li>
      </ul>

      <h2>Future Scope</h2>
      <p>
        We plan to enhance the application with advanced features such as:
      </p>
      <ul>
        <li>Photo categorization and tagging for better organization</li>
        <li>Cloud storage integration to securely save user photos</li>
        <li>Sharing options to social media platforms</li>
        <li>User authentication for personalized galleries</li>
        <li>AI-based photo recommendations and search</li>
      </ul>

      <p>
        Our goal is to continuously improve user experience and make photo management
        seamless, interactive, and enjoyable for everyone.
      </p>
    </div>
  );
}
