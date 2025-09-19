// src/Home.js
import "./home.css";

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="welcome">
        <h1>Welcome to Vedant Institute</h1>
        <p>Your path to IT career success starts here.</p>
      </section>

      {/* Upcoming Batches */}
      <section className="upcoming-batches">
        <h2>📅 Upcoming Batches</h2>
        <p>Full Stack Web Dev – Starting Oct 1, 2025</p>
        <p>Data Science with Python – Starting Oct 5, 2025</p>
      </section>

      {/* Call to Action */}
      <section className="call-to-action">
        <h2>Ready to Start Your Career?</h2>
        <p>Contact us today and speak to our counselor.</p>
        <button className="enroll-btn">Get in Touch</button>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>🌟 What Our Students Say</h2>
        <blockquote>
          “Vedant Institute helped me transition from a beginner to a full-time
          developer in just 6 months!” – Rahul S.
        </blockquote>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Vedant Institute. All Rights Reserved.</p>
      </footer>
    </div>
  );
}