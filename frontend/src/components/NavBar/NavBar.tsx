import React from "react";
import { motion } from "framer-motion";
import { MdSearch, MdOutlineLogout } from "react-icons/md";
import Input from "../Input/Input";
import "./NavBar.css";

interface NavBarProps {
  tabs: {
    id: string;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onLogout: () => void;
  logo?: string;
}

const NavBar: React.FC<NavBarProps> = ({
  tabs,
  activeTab,
  onTabChange,
  searchTerm,
  onSearchChange,
  onLogout,
  logo = "✧ ELIXIR ✧",
}) => {
  return (
    <motion.nav
      className="elixir-nav"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-brand">
        <span className="nav-brand-logo">{logo}</span>
      </div>

      <ul className="nav-menu">
        {tabs.map((tab) => (
          <motion.li
            key={tab.id}
            className={activeTab === tab.id ? "active" : ""}
            onClick={() => onTabChange(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab.icon}
            {/* <span>{tab.label}</span> */}
            <div className="nav-indicator"></div>
            {tab.badge && tab.badge > 0 && (
              <div className="cart-badge">{tab.badge}</div>
            )}
          </motion.li>
        ))}
      </ul>

      <div className="nav-search">
        <Input
          type="search"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          icon={MdSearch({})}
          className="elixir-search"
        />
      </div>

      <motion.div
        className="nav-actions"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <button onClick={onLogout} className="logout-btn">
          {MdOutlineLogout({})}
          <span>Sign Out</span>
        </button>
      </motion.div>
    </motion.nav>
  );
};

export default NavBar;
