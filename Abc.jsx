import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  // Page Components
  const Home = () => (
    <div>
      <h2>Welcome to the Home Page</h2>
      <p>This is the homepage of our React Router demo app.</p>
    </div>
  );

  const Courses = () => (
    <div>
      <h2>Explore Our Courses</h2>
      <p>We offer React, JavaScript, Python, and Data Science courses.</p>
    </div>
  );

  const Contact = () => (
    <div>
      <h2>Contact Us</h2>
      <p>Email: info@example.com | Phone: +91-9876543210</p>
    </div>
  );

  return (
    <Router>
      <div>
        {/* Navigation Bar */}
        <nav
          style={{
            padding: "10px",
            backgroundColor: "#282c34",
            display: "flex",
            gap: "20px",
          }}
        >
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Home
          </Link>
          <Link to="/courses" style={{ color: "white", textDecoration: "none" }}>
            Courses
          </Link>
          <Link to="/contact" style={{ color: "white", textDecoration: "none" }}>
            Contact
          </Link>
        </nav>

        {/* Page Routes */}
        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
