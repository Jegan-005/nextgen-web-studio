
import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";

const menuItems = [
  {
    name: "Truffle Mushroom Pasta",
    category: "Main Course",
    price: "₹349",
    description: "Creamy parmesan sauce, wild mushrooms and fresh herbs.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",
  },
  {
    name: "Classic Chicken Burger",
    category: "Main Course",
    price: "₹279",
    description: "Grilled chicken, fresh lettuce and our signature sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
  },
  {
    name: "Wood Fired Pizza",
    category: "Main Course",
    price: "₹399",
    description: "Fresh mozzarella, basil and slow-roasted tomato sauce.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700",
  },
  {
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: "₹199",
    description: "Warm chocolate cake with a rich molten centre.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700",
  },
  {
    name: "Strawberry Cheesecake",
    category: "Desserts",
    price: "₹229",
    description: "Silky cheesecake topped with fresh strawberries.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700",
  },
  {
    name: "Fresh Lime Mojito",
    category: "Drinks",
    price: "₹149",
    description: "Fresh lime, mint leaves and sparkling refreshment.",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700",
  },
];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    reservation_date: "",
    reservation_time: "",
    guests: "2",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleReservation = async (event) => {
    event.preventDefault();

    setSending(true);
    setStatus("");

    try {
      // Step 1: Save reservation in Spring Boot backend
      const reservationData = {
        customerName: formData.customer_name,
        customerEmail: formData.customer_email,
        customerPhone: formData.customer_phone,
        reservationDate: formData.reservation_date,
        reservationTime: formData.reservation_time,
        guests: Number(formData.guests),
        message: formData.message,
      };

      const response = await fetch(
        "https://nextgen-web-studio.onrender.com/api/reservations",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(reservationData),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          errorText || "Unable to save reservation."
        );
      }

      const savedReservation = await response.json();

      console.log(
        "Reservation saved successfully:",
        savedReservation
      );

      // Step 2: Send email notification
      try {
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!publicKey) {
          throw new Error("EmailJS public key is missing.");
        }

        await emailjs.send(
          "service_2pk1hnr",
          "template_rxu70du",
          {
            customer_name: formData.customer_name,
            customer_email: formData.customer_email,
            customer_phone: formData.customer_phone,
            reservation_date: formData.reservation_date,
            reservation_time: formData.reservation_time,
            guests: formData.guests,
            message: formData.message,
          },
          publicKey
        );

        console.log("Email notification sent successfully.");
      } catch (emailError) {
        console.error(
          "Reservation saved, but email notification failed:",
          emailError
        );
      }

      // Step 3: Show success and reset form
      setStatus("success");

      setFormData({
        customer_name: "",
        customer_email: "",
        customer_phone: "",
        reservation_date: "",
        reservation_time: "",
        guests: "2",
        message: "",
      });
    } catch (error) {
      console.error("Reservation error:", error);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="website">
      <header className="navbar">
        <a href="#home" className="brand">
          THE <span>URBAN</span> PLATE<span className="brand-dot">.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

          <a
            href="/admin"
            onClick={() => setMenuOpen(false)}
          >
            Admin
          </a>

          <a
            className="nav-cta"
            href="#reservation"
            onClick={() => setMenuOpen(false)}
          >
            Book a Table
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <p className="eyebrow">GOOD FOOD. GOOD MOOD.</p>
            <h1>A little taste<br />of <span>happiness.</span></h1>
            <p className="hero-description">
              Thoughtfully crafted dishes, fresh ingredients and unforgettable
              moments. Welcome to your new favourite table.
            </p>
            <div className="hero-actions">
              <a href="#menu" className="primary-btn">Explore Our Menu ↗</a>
              <a href="#about" className="text-btn">Discover Our Story</a>
            </div>
          </div>
          <div className="hero-bottom">
            <span>FRESH INGREDIENTS</span>
            <span className="hero-line"></span>
            <span>MADE WITH LOVE</span>
          </div>
        </section>

        <section className="intro section-padding" id="about">
          <div className="intro-image">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000"
              alt="Beautifully presented restaurant dining table"
            />
            <div className="image-note">
              <span>EST.</span>
              <strong>2026</strong>
            </div>
          </div>

          <div className="intro-content">
            <p className="eyebrow">A STORY ON EVERY PLATE</p>
            <h2>More than food.<br /><span>It's an experience.</span></h2>
            <p>
              At The Urban Plate, we believe great food brings people together.
              Every dish is prepared with carefully selected ingredients,
              creativity and a passion for flavour.
            </p>
            <p>
              From casual lunches to special celebrations, we're here to make
              every visit memorable.
            </p>
            <a href="#contact" className="underlined-link">Get to know us ↗</a>
          </div>
        </section>

        <section className="menu-section section-padding" id="menu">
          <div className="section-heading">
            <p className="eyebrow">MADE FRESH, SERVED WITH LOVE</p>
            <h2>Our <span>favourites.</span></h2>
            <p>Explore a few of the dishes that make us special.</p>
          </div>

          <div className="category-tabs">
            {["All", "Main Course", "Desserts", "Drinks"].map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {filteredItems.map((item) => (
              <article className="menu-card" key={item.name}>
                <div className="menu-image">
                  <img src={item.image} alt={item.name} />
                  <span>{item.category}</span>
                </div>
                <div className="menu-info">
                  <div className="menu-title">
                    <h3>{item.name}</h3>
                    <strong>{item.price}</strong>
                  </div>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="quote-section">
          <p className="eyebrow">THE URBAN PLATE PROMISE</p>
          <h2>Good food is the<br />beginning of <span>great stories.</span></h2>
          <a href="#reservation" className="primary-btn">Make a Reservation ↗</a>
        </section>

        <section className="gallery-section section-padding" id="gallery">
          <div className="section-heading">
            <p className="eyebrow">A FEAST FOR THE EYES</p>
            <h2>Moments worth <span>savouring.</span></h2>
          </div>
          <div className="gallery-grid">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900" alt="Restaurant interior" />
            <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=700" alt="Fresh food" />
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=700" alt="Restaurant dining" />
          </div>
        </section>

        <section className="reservation-section section-padding" id="reservation">
          <div className="reservation-content">
            <p className="eyebrow">YOUR TABLE IS WAITING</p>
            <h2>Let's make it<br /><span>a memorable one.</span></h2>
            <p>
              Planning a dinner, a date or a celebration? Fill in the details
              and send us your reservation enquiry.
            </p>
          </div>

          <form className="reservation-form" onSubmit={handleReservation}>
            <h3>Reserve your table</h3>

            <label htmlFor="customer_name">Full Name</label>
            <input
              id="customer_name"
              name="customer_name"
              value={formData.customer_name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />

            <label htmlFor="customer_email">Email Address</label>
            <input
              id="customer_email"
              type="email"
              name="customer_email"
              value={formData.customer_email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />

            <label htmlFor="customer_phone">Phone Number</label>
            <input
              id="customer_phone"
              type="tel"
              name="customer_phone"
              value={formData.customer_phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
            />

            <div className="form-row">
              <div>
                <label htmlFor="reservation_date">Date</label>
                <input
                  id="reservation_date"
                  type="date"
                  name="reservation_date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={formData.reservation_date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="reservation_time">Time</label>
                <input
                  id="reservation_time"
                  type="time"
                  name="reservation_time"
                  value={formData.reservation_time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label htmlFor="guests">Number of Guests</label>
            <select
              id="guests"
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              required
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                <option key={number} value={number}>
                  {number} {number === 1 ? "Guest" : "Guests"}
                </option>
              ))}
            </select>

            <label htmlFor="message">Additional Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Any special requests?"
              rows="4"
            />

            <button type="submit" className="primary-btn" disabled={sending}>
              {sending ? "Submitting..." : "Submit Reservation ↗"}
            </button>

            {status === "success" && (
              <p className="form-success">
                Your reservation enquiry has been saved successfully!
                We will contact you soon.
              </p>
            )}

            {status === "error" && (
              <p className="form-error">
                Unable to save your reservation. Please check your connection
                and try again.
              </p>
            )}
          </form>
        </section>

        <section className="contact-section section-padding" id="contact">
          <div>
            <p className="eyebrow">COME SAY HELLO</p>
            <h2>Good food.<br /><span>Great company.</span></h2>
          </div>
          <div className="contact-details">
            <div>
              <span>FIND US</span>
              <p>Coimbatore, Tamil Nadu, India</p>
            </div>
            <div>
              <span>CALL US</span>
              <p>+91 98765 43210</p>
            </div>
            <div>
              <span>OPENING HOURS</span>
              <p>Monday – Sunday · 11 AM – 11 PM</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">
          THE <span>URBAN</span> PLATE<span className="brand-dot">.</span>
        </a>
        <p>Where Every Bite Tells a Story.</p>
        <span>© 2026 The Urban Plate. Concept website by NextGen Web Studio.</span>
      </footer>
    </div>
  );
}

export default App;
