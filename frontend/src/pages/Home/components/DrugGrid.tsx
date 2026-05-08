import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GiGoldBar } from "react-icons/gi";
import { FaRegHeart, FaHeart, FaLeaf } from "react-icons/fa";
import { MdScience } from "react-icons/md";
import Button from "../../../components/Button/Button";
import { Drug } from "../../../types/Drug";

interface DrugGridProps {
  drugs: Drug[];
  addToCart: (drug: Drug) => void;
  addToViewHistory: (drug: Drug) => void;
  favorites: number[];
  toggleFavorite: (id: number, e: React.MouseEvent) => void;
}

const DrugGrid: React.FC<DrugGridProps> = ({
  drugs,
  addToCart,
  addToViewHistory,
  favorites,
  toggleFavorite,
}) => {
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);
  const [expandedDrugId, setExpandedDrugId] = useState<number | null>(null);

  const toggleExpand = (drug: Drug) => {
    if (expandedDrugId === drug.id) {
      setExpandedDrugId(null);
    } else {
      setExpandedDrugId(drug.id);
      addToViewHistory(drug);
    }
  };

  return (
    <div className="apothecary-shop">
      <div className="formulation-grid">
        {drugs
          .filter((drug) => drug.isAvailable !== false)
          .map((drug) => (
            <React.Fragment key={drug.id}>
              <motion.div
                className={`formulation-card ${expandedDrugId === drug.id ? "expanded" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{
                  y: expandedDrugId === drug.id ? 0 : -5,
                  boxShadow:
                    expandedDrugId === drug.id
                      ? "none"
                      : "0 10px 30px rgba(212, 175, 55, 0.2)",
                }}
                onClick={() => toggleExpand(drug)}
                layout
              >
                {/* Badges */}
                <div className="card-badges">
                  {drug.premium && (
                    <motion.div
                      className="premium-badge"
                      whileHover={{ scale: 1.1 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 10,
                      }}
                    >
                      {GiGoldBar({})}
                    </motion.div>
                  )}
                  {drug.natural && (
                    <motion.div
                      className="natural-badge"
                      whileHover={{ scale: 1.1 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 10,
                      }}
                    >
                      {FaLeaf({})}
                    </motion.div>
                  )}
                </div>

                {/* Favorite Button */}
                <motion.button
                  className={`favorite-btn ${favorites.includes(drug.id) ? "active" : ""}`}
                  onClick={(e) => toggleFavorite(drug.id, e)}
                  whileTap={{ scale: 0.9 }}
                >
                  {favorites.includes(drug.id)
                    ? FaHeart({ style: { color: "#ff4081" } })
                    : FaRegHeart({})}
                </motion.button>

                {/* Drug Image */}

                <div className="drug-image-container">
                  <motion.div
                    className="drug-image"
                    whileHover={{
                      scale: 1.05,
                      rotate: [0, -5, 5, -5, 5, 0], // wiggle effect
                      transition: { duration: 0.3, repeat: 0 },
                    }}
                  >
                    <img src={drug.imagePath} alt={drug.brandName} />
                  </motion.div>
                </div>

                {/* Drug Content */}
                <div className="drug-content">
                  <div className="drug-header">
                    <h3 className="drug-brand">{drug.brandName}</h3>
                    <div className="drug-manufacturer">
                      {MdScience({})}
                      <span>{drug.manufacturer || "Unknown manufacturer"}</span>
                    </div>
                  </div>

                  <div className="drug-description">
                    {drug.description?.substring(0, 100)}
                    {drug.description?.length > 100 ? "..." : ""}
                  </div>

                  <div className="drug-footer">
                    <div className="price-container">
                      <span className="price">
                        ${drug.price?.toFixed(2) || "0.00"}
                      </span>
                      {drug.availableCopies && (
                        <span className="stock">
                          {drug.availableCopies > 5
                            ? "In stock"
                            : `${drug.availableCopies} left`}
                        </span>
                      )}
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        variant="primary"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(drug);
                        }}
                        className="add-to-cart-btn"
                      >
                        Add to Cart
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Expanded Details - Now positioned to the right */}
              <AnimatePresence>
                {expandedDrugId === drug.id && (
                  <motion.div
                    className="expanded-details-side"
                    initial={{ opacity: 0, x: -20, width: 0 }}
                    animate={{ opacity: 1, x: 0, width: "auto" }}
                    exit={{ opacity: 0, x: -20, width: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="expanded-content">
                      <div className="detail-section">
                        <h3>Description</h3>
                        <p>{drug.description}</p>
                      </div>

                      <div className="detail-section">
                        <h3>Details</h3>
                        <div className="specs-grid">
                          <div className="spec-item">
                            <div className="spec-label">Category</div>
                            <div className="spec-value">{drug.category}</div>
                          </div>
                          <div className="spec-item">
                            <div className="spec-label">Strength</div>
                            <div className="spec-value">{drug.strength}</div>
                          </div>
                          <div className="spec-item">
                            <div className="spec-label">Dosage Form</div>
                            <div className="spec-value">{drug.dosageForm}</div>
                          </div>
                          <div className="spec-item">
                            <div className="spec-label">Quantity</div>
                            <div className="spec-value">{drug.quantity}</div>
                          </div>
                          <div className="spec-item">
                            <div className="spec-label">Active Ingredient</div>
                            <div className="spec-value">
                              {drug.activeIngredient || "Not specified"}
                            </div>
                          </div>
                          <div className="spec-item">
                            <div className="spec-label">Origin</div>
                            <div className="spec-value">
                              {drug.origin || "Unknown"}
                            </div>
                          </div>
                          <div className="spec-item">
                            <div className="spec-label">Prescription</div>
                            <div className="spec-value">
                              {drug.prescriptionStatus}
                            </div>
                          </div>
                          <div className="spec-item">
                            <div className="spec-label">In Stock</div>
                            <div className="spec-value">
                              {drug.availableCopies} units
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </React.Fragment>
          ))}
      </div>
    </div>
  );
};

export default DrugGrid;
