import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MdSearch,
  MdOutlineLogout,
  MdCheckCircle,
  MdError,
} from "react-icons/md";
import { GiMedicinePills } from "react-icons/gi";
import { BsCart3, BsPersonCircle } from "react-icons/bs";
import { RiHome4Line } from "react-icons/ri";
import { FaHeart } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import Input from "../../components/Input/Input";
import WelcomeScreen from "./components/WelcomeScreen";
import DrugGrid from "./components/DrugGrid";
import CartPanel from "./components/CartPanel";
import ProfilePanel from "./components/ProfilePanel";
import { useDrugs } from "../../hooks/useDrugs";
import type { Drug } from "../../types/Drug";
import userService from "../../services/userService";
import "./Home.css";
import orderService from "../../services/orderService";
import FavoritesScreen from "./components/FavoritesScreen";

const HomePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<
    "home" | "shop" | "cart" | "profile" | "favorites"
  >("home");
  const [cart, setCart] = useState<Array<{ drug: Drug; quantity: number }>>([]);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const { drugs, loadingDrugs, error } = useDrugs(page, size);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { logout, user } = useAuth();
  const updateUser = userService.updateUser;
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [profileData, setProfileData] = useState({
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    healthFocus: "General Wellness",
    deliveryFrequency: "Monthly",
  });

  const [orderHistory, setOrderHistory] = useState<
    Array<{
      orderId: number;
      createdAt: string;
      orderStatus: "DELIVERED" | "PENDING" | "CANCELLED" | "SHIPPED";
      items: Array<{
        drugName: string;
        price: number;
        quantity: number;
        imagePath: string;
        dosage: string;
      }>;
    }>
  >([]);

  useEffect(() => {
    if (user) {
      setProfileData({
        username: user.username || "",
        email: user.email || "",
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        healthFocus: user.healthFocus || "General Wellness",
        deliveryFrequency: user.deliveryFrequency || "Monthly",
      });

      const fetchOrders = async () => {
        try {
          const orders = await orderService.getMyOrders();
          setOrderHistory(orders);
        } catch (err) {
          console.error("Failed to load orders:", err);
          setOrderHistory([]);
        }
      };

      fetchOrders();
    }
  }, [user]);

  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const [viewHistory, setViewHistory] = useState<
    Array<{
      drug: Drug;
      viewedAt: Date;
    }>
  >([]);

  const [checkoutStatus, setCheckoutStatus] = useState<{
    loading: boolean;
    success: boolean;
    error: string | null;
  }>({
    loading: false,
    success: false,
    error: null,
  });

  const filteredDrugs = drugs.filter(
    (drug: Drug) =>
      drug.brandName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      drug.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      drug.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToViewHistory = (drug: Drug) => {
    setViewHistory((prev) => {
      const existing = prev.find((item) => item.drug.id === drug.id);
      if (existing) {
        return prev
          .map((item) =>
            item.drug.id === drug.id ? { ...item, viewedAt: new Date() } : item
          )
          .sort((a, b) => b.viewedAt.getTime() - a.viewedAt.getTime());
      }
      return [...prev, { drug, viewedAt: new Date() }]
        .sort((a, b) => b.viewedAt.getTime() - a.viewedAt.getTime())
        .slice(0, 10);
    });
  };

  const handleProfileUpdate = async (data: any) => {
    setLoading(true);
    setErrorMessage(null);
    try {
      await updateUser(data);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error("Update failed:", err);
      setErrorMessage(
        err instanceof Error ? err.message : "Update failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() !== "" && activeTab !== "shop") {
      setActiveTab("shop");
    }
  };

  const addToCart = (drug: Drug) => {
    setCart((prev: Array<{ drug: Drug; quantity: number }>) => {
      const existing = prev.find((item) => item.drug.id === drug.id);
      const newCart = existing
        ? prev.map((item) =>
            item.drug.id === drug.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prev, { drug, quantity: 1 }];

      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);

      return newCart;
    });
  };

  const removeFromCart = (drugId: number) => {
    setCart((prev) => prev.filter((item) => item.drug.id !== drugId));
  };

  const updateQuantity = (drugId: number, quantity: number) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item.drug.id === drugId ? { ...item, quantity } : item
      )
    );
  };

  const handleCheckout = async () => {
    setCheckoutStatus({ loading: true, success: false, error: null });

    try {
      await orderService.createOrder(cart);
      const freshOrders = await orderService.getMyOrders();
      setOrderHistory(freshOrders);

      setCheckoutStatus({ loading: false, success: true, error: null });
      setCart([]);

      setTimeout(() => {
        setCheckoutStatus((prev) => ({ ...prev, success: false }));
      }, 3000);
    } catch (err) {
      console.error("Checkout failed:", err);
      setCheckoutStatus({
        loading: false,
        success: false,
        error:
          err instanceof Error
            ? err.message
            : "Checkout failed. Please try again.",
      });
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "shop":
        return (
          <DrugGrid
            drugs={filteredDrugs}
            addToCart={addToCart}
            addToViewHistory={addToViewHistory}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case "profile":
        return (
          <ProfilePanel
            user={user}
            viewHistory={viewHistory}
            orderHistory={orderHistory}
            handleProfileUpdate={handleProfileUpdate}
            loading={loading}
            setActiveTab={setActiveTab}
          />
        );
      case "cart":
        return (
          <CartPanel
            cart={cart}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
            handleCheckout={handleCheckout}
            loading={loading}
            setActiveTab={setActiveTab}
          />
        );
      case "favorites":
        return (
          <FavoritesScreen
            drugs={drugs}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            addToCart={addToCart}
          />
        );
      case "home":
      default:
        return (
          <WelcomeScreen user={user} cart={cart} setActiveTab={setActiveTab} />
        );
    }
  };

  return (
    <div className="elixir-app">
      {/* Success Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className={"elixir-notification"}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
            layout
          >
            <div className="notification-icon">
              {MdCheckCircle({ size: 24 })}
            </div>
            <p>
              {activeTab !== "profile"
                ? "Item added to your regimen"
                : "Profile updated successfully"}
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="close-notification"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Notification */}
      <AnimatePresence>
        {errorMessage && (
          <motion.div
            className="elixir-notification error"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
            layout
          >
            <div className="notification-icon error">
              {MdError({ size: 24 })}
            </div>
            <p>{errorMessage}</p>
            <button
              onClick={() => setErrorMessage(null)}
              className="close-notification"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="elixir-loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="loading-content"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              <motion.div
                className="loading-spinner"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <p>Processing your request</p>
              <p className="loading-subtext">
                Elixir members receive priority service
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout Status Notifications */}
      <AnimatePresence>
        {/* Loading Dialog */}
        {checkoutStatus.loading && (
          <motion.div
            className="elixir-loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="loading-content"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              <motion.div
                className="loading-spinner"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <p>Processing your order</p>
              <p className="loading-subtext">
                Please wait while we confirm your purchase
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* Success Notification */}
        {checkoutStatus.success && (
          <motion.div
            className="elixir-notification success"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="notification-icon">
              {MdCheckCircle({ size: 24 })}
            </div>
            <p>Order placed successfully!</p>
            <button
              onClick={() =>
                setCheckoutStatus((prev) => ({ ...prev, success: false }))
              }
              className="close-notification"
            >
              ×
            </button>
          </motion.div>
        )}

        {/* Error Notification */}
        {checkoutStatus.error && (
          <motion.div
            className="elixir-notification error"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="notification-icon error">
              {MdError({ size: 24 })}
            </div>
            <p>{checkoutStatus.error}</p>
            <button
              onClick={() =>
                setCheckoutStatus((prev) => ({ ...prev, error: null }))
              }
              className="close-notification"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <motion.nav
        className="elixir-nav"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="nav-brand">
          <span className="nav-brand-logo">✧ ELIXIR ✧</span>
          {/* <span className="nav-brand-subtitle">APOTHECARY</span> */}
        </div>

        <ul className="nav-menu">
          {["home", "shop", "cart", "profile", "favorites"].map((tab) => (
            <motion.li
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab as any)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab === "home" && RiHome4Line({ className: "nav-icon" })}
              {tab === "shop" && GiMedicinePills({ className: "nav-icon" })}
              {tab === "cart" && BsCart3({ className: "nav-icon" })}
              {tab === "profile" && BsPersonCircle({ className: "nav-icon" })}
              {tab === "favorites" &&
                FaHeart({
                  className: "nav-icon",
                  color: favorites.length > 0 ? "#ff4081" : undefined,
                })}
              {/* <span>{tab.charAt(0).toUpperCase() + tab.slice(1)}</span> */}
              <div className="nav-indicator"></div>
              {tab === "cart" && cart.length > 0 && (
                <div className="cart-badge">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </div>
              )}
            </motion.li>
          ))}
        </ul>

        <div className="nav-search">
          <Input
            type="search"
            placeholder="Search formulations..."
            value={searchTerm}
            onChange={handleSearchChange}
            icon={MdSearch({})}
            className="elixir-search"
          />
        </div>

        <motion.div
          className="nav-actions"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <button onClick={handleLogout} className="logout-btn">
            {MdOutlineLogout({})}
            <span>Sign Out</span>
          </button>
        </motion.div>
      </motion.nav>

      {/* Main Content */}
      <main className="elixir-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default HomePage;
