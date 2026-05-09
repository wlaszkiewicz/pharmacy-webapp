import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BsCart3, BsArrowLeft } from "react-icons/bs";
import { GiGoldBar } from "react-icons/gi";
import { FaMinus, FaPlus, FaFilePrescription, FaTimes } from "react-icons/fa";
import Button from "../../../components/Button/Button";
import { Drug } from "../../../types/Drug";
import "./CartPanel.css";

interface CartPanelProps {
  cart: { drug: Drug; quantity: number }[];
  removeFromCart: (drugId: number) => void;
  updateQuantity: (drugId: number, quantity: number) => void;
  handleCheckout: () => void;
  loading: boolean;
  setActiveTab: (tab: "home" | "shop" | "cart" | "profile") => void;
}

const CartPanel: React.FC<CartPanelProps> = ({
  cart,
  removeFromCart,
  updateQuantity,
  handleCheckout,
  loading,
  setActiveTab,
}) => {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.drug.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const shipping = 0;
  const total = subtotal + tax + shipping;

  return (
    <div className="regimen-container">
      {cart.length === 0 ? (
        <motion.div
          className="empty-regimen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="empty-icon">{BsCart3({ size: 48 })}</div>
          <h3>Your Regimen is Empty</h3>
          <p>
            Begin your journey to optimal health with our premium formulations
          </p>
          <Button
            variant="secondary"
            onClick={() => setActiveTab("shop")}
            className="back-to-shop-btn"
          >
            {BsArrowLeft({})} Browse Formulations
          </Button>
        </motion.div>
      ) : (
        <>
          <div className="regimen-header">
            <h2>{GiGoldBar({})} Your Personalized Regimen</h2>
            <p>Review and customize your selected formulations</p>
          </div>

          <div className="regimen-items">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.drug.id}
                  className="regimen-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  layout
                >
                  <div className="item-image">
                    <img src={item.drug.imagePath} alt={item.drug.brandName} />
                  </div>
                  <div className="item-details">
                    <div className="item-header">
                      <h4>{item.drug.brandName}</h4>
                      <span className="item-category">
                        {item.drug.category}
                      </span>
                      {item.drug.manufacturer && (
                        <span className="item-manufacturer">
                          {item.drug.manufacturer}
                        </span>
                      )}
                    </div>
                    <div className="item-description">
                      {item.drug.description?.substring(0, 120)}
                      {item.drug.description?.length > 120 ? "..." : ""}
                    </div>
                  </div>
                  <div className="item-controls">
                    <div className="quantity-control">
                      <motion.button
                        onClick={() =>
                          updateQuantity(item.drug.id, item.quantity - 1)
                        }
                        className="quantity-btn"
                        disabled={item.quantity <= 1}
                        whileTap={{ scale: 0.9 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {FaMinus({})}
                      </motion.button>
                      <span className="quantity">{item.quantity}</span>
                      <motion.button
                        onClick={() =>
                          updateQuantity(item.drug.id, item.quantity + 1)
                        }
                        className="quantity-btn"
                        whileTap={{ scale: 0.9 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {FaPlus({})}
                      </motion.button>
                    </div>
                    <div className="price-control">
                      <span className="item-price">
                        ${(item.drug.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    <motion.button
                      className="remove-item"
                      onClick={() => removeFromCart(item.drug.id)}
                      whileHover={{ rotate: 90, color: "#ff6b6b" }}
                      whileTap={{ scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                    >
                      {FaTimes({})}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <motion.div
            className="regimen-summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="summary-card">
              <h4>Order Summary</h4>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>COMPLIMENTARY</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Button
                variant="primary"
                className="checkout-btn"
                onClick={handleCheckout}
                disabled={loading}
              >
                {loading ? "Processing..." : "Complete Your Order"}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default CartPanel;
