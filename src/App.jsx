
import React from 'react';
import './styles.css'; // Assuming styles.css is in the same directory

export default function App() {
  return (
    <>
     <header>
        <nav className="navbar" aria-label="Main navigation">
          <a href="#" className="navbar-brand">Pedros Barber Shop</a>
          <ul className="navbar-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#prices">Prices</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>
      <main>
        <section id="home"  className="home-section">
          <h1>Welcome to Pedros Barber Shop</h1>
          <p>Your one-stop destination for the best haircuts in town!</p>
          <button className="book-btn">Book an Appointment</button>
        </section>
        <section id="gallery" className="gallery-section">
          <h1>Gallery</h1>
          <div className="gallery-grid">
            {[
              '/img/haircuts/gallery1.jpg',
              '/img/haircuts/gallery2.jpg',
              '/img/haircuts/gallery3.jpg',
              '/img/haircuts/gallery4.jpg',
              '/img/haircuts/gallery5.jpg',
              '/img/haircuts/gallery6.jpg',
              '/img/haircuts/gallery7.jpg'
            ].map((src, idx) => (
              <img key={idx} src={src} alt={`Gallery ${idx + 1}`} className="gallery-img" />
            ))}
          </div>
        </section>
        <section id="prices" className="prices-section">
          <h1>Prices</h1>
          <table className="prices-table">
            <tbody>
              <tr>
                <td>Men's Haircut</td>
                <td>$20</td>
              </tr>
              <tr>
                <td>Beard Trim</td>
                <td>$10</td>
              </tr>
              <tr>
                <td>Shave</td>
                <td>$15</td>
              </tr>
              <tr>
                <td>Kids Haircut</td>
                <td>$15</td>
              </tr>
              <tr>
                <td>Hair Styling</td>
                <td>$18</td>
              </tr>
            </tbody>
          </table>
        </section>
        <section id="contact" className="contact-section">
          <h1>Contact</h1>
          <p>Have questions or want to book an appointment?</p>
          <ul className="contact-list">
            <li><strong>Phone:</strong> (123) 456-7890</li>
            <li><strong>Email:</strong> pedrosbarbershop@email.com</li>
            <li><strong>Address:</strong> 123 Main St, Your City</li>
          </ul>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required />
            <button type="submit">Send Message</button>
          </form>
        </section>
        <section className="testimonials-section">
          <h1>What Our Clients Say</h1>
          <blockquote>
            "Best barber in town! Always a great experience." <br /> <span>- Alex R.</span>
          </blockquote>
        </section>
      </main>
      <footer>
        <p>&copy; 2024 Pedros Barber Shop. All rights reserved.</p>
        <div className="social-links">
          <a href="#"><img src="/img/instagram.svg" alt="Instagram" /></a>
          <a href="#"><img src="/img/facebook.svg" alt="Facebook" /></a>
        </div>
      </footer>
    </>
  );
}
