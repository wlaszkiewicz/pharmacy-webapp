import React from "react";
import { motion } from "framer-motion";
import "./WelcomeScreen.css";

interface WelcomeScreenProps {
  user: any;
  cart: any[];
  setActiveTab: (tab: "home" | "shop" | "cart" | "profile") => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  user,
  cart,
  setActiveTab,
}) => {
  return (
    <div className="welcome-portal">
      <div className="welcome-header">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Welcome {user?.name} to Elixir Apothecary
        </motion.h2>
        <p className="welcome-message">Thank you for being rich</p>
      </div>

      <div className="welcome-cards">
        <motion.div
          className="welcome-card"
          whileHover={{ scale: 1.03 }}
          onClick={() => setActiveTab("shop")}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3>Browse Formulations</h3>
          <p>Discover our curated collection of premium pharmaceuticals</p>
          <div className="card-link">
            Explore <span>→</span>
          </div>
        </motion.div>

        <motion.div
          className="welcome-card"
          whileHover={{ scale: 1.03 }}
          onClick={() => setActiveTab("profile")}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3>Member Portal</h3>
          <p>Access your personalized wellness dashboard</p>
          <div className="card-link">
            View <span>→</span>
          </div>
        </motion.div>

        <motion.div
          className="welcome-card"
          whileHover={{ scale: 1.03 }}
          onClick={() => setActiveTab("cart")}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3>Your Regimen</h3>
          <p>Review your selected formulations</p>
          <div className="card-link">
            {cart.length > 0
              ? `View (${cart.reduce((sum, item) => sum + item.quantity, 0)})`
              : "View"}{" "}
            <span>→</span>
          </div>
        </motion.div>
      </div>

      <div className="welcome-features">
        <h4>Featured Benefits</h4>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">✧</div>
            <h5>Concierge Service</h5>
            <p>24/7 access to our wellness specialists</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">✧</div>
            <h5>Priority Formulations</h5>
            <p>Early access to limited-edition compounds</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">✧</div>
            <h5>Discreet Delivery</h5>
            <p>Unmarked packaging with temperature control</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
