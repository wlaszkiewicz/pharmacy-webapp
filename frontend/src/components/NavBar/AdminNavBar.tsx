import React from "react";
import {
  MdDashboard,
  MdPeople,
  MdLocalPharmacy,
  MdReceipt,
} from "react-icons/md";
import NavBar from "../NavBar/NavBar";

interface AdminNavBarProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onLogout: () => void;
}

const AdminNavBar: React.FC<AdminNavBarProps> = ({
  activeTab,
  onTabChange,
  searchTerm,
  onSearchChange,
  onLogout,
}) => {
  const tabs = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: MdDashboard({ className: "nav-icon" }),
    },
    {
      id: "users",
      label: "Users",
      icon: MdPeople({ className: "nav-icon" }),
    },
    {
      id: "drugs",
      label: "Drugs",
      icon: MdLocalPharmacy({ className: "nav-icon" }),
    },
    {
      id: "orders",
      label: "Orders",
      icon: MdReceipt({ className: "nav-icon" }),
    },
  ];

  return (
    <NavBar
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={onTabChange}
      searchTerm={searchTerm}
      onSearchChange={onSearchChange}
      onLogout={onLogout}
      logo="✧ ELIXIR ADMIN ✧"
    />
  );
};

export default AdminNavBar;
