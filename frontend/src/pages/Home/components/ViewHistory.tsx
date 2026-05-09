import React from "react";
import { motion } from "framer-motion";
import { BsClockHistory } from "react-icons/bs";
import { Drug } from "../../../types/Drug";
import "./ProfilePanel.css";

interface ViewHistoryProps {
  viewHistory: { drug: Drug; viewedAt: Date }[];
  setActiveTab: (tab: "home" | "shop" | "cart" | "profile") => void;
}

const ViewHistory: React.FC<ViewHistoryProps> = ({
  viewHistory,
  setActiveTab,
}) => {
  return (
    <motion.div
      className="portal-section"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
    >
      <h4>{BsClockHistory({})} View History</h4>
      {viewHistory.length === 0 ? (
        <div className="empty-history">
          <p>Your recently viewed formulations will appear here</p>
        </div>
      ) : (
        <div className="history-items">
          {viewHistory.map((item, index) => (
            <motion.div
              key={`${item.drug.id}-${item.viewedAt.getTime()}`}
              className="history-item"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => {
                setActiveTab("shop");
              }}
            >
              <div className="history-image">
                <img src={item.drug.imagePath} alt={item.drug.brandName} />
              </div>
              <div className="history-details">
                <h5>{item.drug.brandName}</h5>
                <p>{new Date(item.viewedAt).toLocaleString()}</p>
              </div>
              <div className="history-price">${item.drug.price.toFixed(2)}</div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default ViewHistory;
