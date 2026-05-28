
import { motion } from "framer-motion";
import "./index.css";

const products = [
  {
    title: "iPhone 15 Pro Max",
    price: "Starting from PKR 485,000",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Samsung Galaxy S24 Ultra",
    price: "Starting from PKR 420,000",
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function App() {
  return (
    <div className="app">
      <header className="navbar">
        <h1>STARLINKS MOBILES</h1>

        <a
          className="whatsapp"
          href="https://wa.me/923114769999"
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
      </header>

      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="badge">PREMIUM MOBILE TECHNOLOGY</span>

          <h2>Modern Mobile Experience</h2>

          <p>
            Premium smartphones and accessories with luxury branding.
          </p>

          <div className="buttons">
            <button>Explore Products</button>
          </div>
        </motion.div>

        <img
          src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop"
          alt="Phone"
        />
      </section>

      <section className="products">
        <div className="title">
          <span>FEATURED PRODUCTS</span>
          <h3>Latest Collection</h3>
        </div>

        <div className="grid">
          {products.map((product) => (
            <motion.div
              whileHover={{ y: -10 }}
              key={product.title}
              className="card"
            >
              <img src={product.image} alt={product.title} />

              <div className="card-body">
                <h4>{product.title}</h4>
                <p className="price">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
