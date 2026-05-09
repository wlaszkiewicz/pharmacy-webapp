import React from "react";
import { motion } from "framer-motion";
import { GiGoldBar } from "react-icons/gi";
import { FaHeart, FaLeaf } from "react-icons/fa";
import Button from "../../../components/Button/Button";
import { Drug } from "../../../types/Drug";
import { BsCart3 } from "react-icons/bs";
import "./FavoritesScreen.css";

interface FavoritesScreenProps {
  drugs: Drug[];
  favorites: number[];
  toggleFavorite: (id: number, e: React.MouseEvent) => void;
  addToCart: (drug: Drug) => void;
}

const FavoritesScreen: React.FC<FavoritesScreenProps> = ({
  drugs,
  favorites,
  toggleFavorite,
  addToCart,
}) => {
  const favoriteDrugs = drugs.filter((drug) => favorites.includes(drug.id));

  if (favoriteDrugs.length === 0) {
    return (
      <div className="empty-favorites">
        <div className="empty-icon">{FaHeart({ size: 48 })}</div>
        <h3>No favorites yet</h3>
        <p>Tap the heart icon on any drug to add it to your favorites</p>
      </div>
    );
  }

  return (
    <div className="favorites-grid">
      {favoriteDrugs.map((drug) => (
        <motion.div
          key={drug.id}
          className="favorite-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          whileHover={{ y: -5 }}
        >
          {/* Badges */}
          <div className="card-badges">
            {drug.premium && (
              <div className="premium-badge">{GiGoldBar({})}</div>
            )}
            {drug.natural && <div className="natural-badge">{FaLeaf({})}</div>}
          </div>

          {/* Drug Image */}
          <div className="favorite-drug-image">
            <img src={drug.imagePath} alt={drug.brandName} />
          </div>

          {/* Drug Info */}
          <div className="favorite-drug-info">
            <h4>{drug.brandName}</h4>
            <p className="price">${drug.price?.toFixed(2)}</p>
          </div>

          {/* Actions */}
          <div className="favorite-actions">
            <Button
              variant="icon"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(drug);
              }}
              className="add-to-cart-btn"
              size="sm"
            >
              {BsCart3({})}
            </Button>
            {FaHeart({ style: { color: "#ff4081" } })}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default FavoritesScreen;
