import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import userService from "../../services/userService";
import drugService from "../../services/drugService";
import orderService from "../../services/orderService";
import adminService from "../../services/adminService";
import {
  MdReceipt,
  MdAdd,
  MdEdit,
  MdDelete,
  MdRefresh,
  MdExpandMore,
  MdExpandLess,
  MdPersonAdd,
} from "react-icons/md";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/Button/Button";
import Modal from "../../components/Modal/Modal";
import "./AdminDashboard.css";
import { User } from "../../types/User";
import { DrugAdmin } from "../../types/DrugAdmin";
import { Order, OrderItem } from "../../types/Order";
import AdminNavBar from "../../components/NavBar/AdminNavBar";

const AdminInput = ({
  type = "text",
  value,
  onChange,
  placeholder = "",
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`admin-input ${className}`}
      {...props}
    />
  );
};

const AdminTextarea = ({
  value,
  onChange,
  placeholder = "",
  className = "",
  rows = 3,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`admin-textarea ${className}`}
      rows={rows}
      {...props}
    />
  );
};

const AdminSelect = ({
  value,
  onChange,
  children,
  className = "",
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) => {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`admin-select ${className}`}
      {...props}
    >
      {children}
    </select>
  );
};

const AdminCheckbox = ({
  checked,
  onChange,
  label,
  className = "",
  ...props
}: {
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label: string;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <label className={`admin-checkbox-label ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="admin-checkbox"
        {...props}
      />
      <span className="admin-checkbox-custom"></span>
      {label}
    </label>
  );
};

const AdminDashboard: React.FC = () => {
  const { logout, isAdmin, isLoading, user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "users" | "drugs" | "orders"
  >("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [drugs, setDrugs] = useState<DrugAdmin[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<"user" | "drug" | "order">(
    "user"
  );
  const [currentEditItem, setCurrentEditItem] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    basicInfo: true,
    classification: true,
    details: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const recentActivity = [
    ...orders.slice(0, 5).map((order) => ({
      type: "order",
      id: order.orderId,
      title: `Order #${order.orderId}`,
      description: `by ${order.username}`,
      date: order.createdAt,
      icon: MdReceipt({}),
    })),
    ...users
      .sort(
        (a, b) =>
          new Date(b.joinedAt ?? "").getTime() -
          new Date(a.joinedAt ?? "").getTime()
      )
      .slice(0, 5)
      .map((user) => ({
        type: "user",
        id: user.id,
        title: `New ${(user.role ?? "User").toLowerCase()}`,
        description: user.username,
        date: user.joinedAt,
        icon: MdPersonAdd({}),
      })),
  ]
    .sort(
      (a, b) =>
        new Date(b.date ?? "").getTime() - new Date(a.date ?? "").getTime()
    )
    .slice(0, 5);

  const fetchData = async () => {
    try {
      const [usersData, drugsData, ordersData] = await Promise.all([
        userService.getAllUsers(),
        adminService.getAllAdminDrugs(),
        orderService.getAllOrders(),
      ]);
      setUsers(usersData.content);
      setDrugs(drugsData);
      setOrders(ordersData);
    } catch (error) {
      console.error("Failed to fetch admin data:", error);
    }
  };

  useEffect(() => {
    if (isLoading) return;
    if (!user) return;
    if (!isAdmin()) {
      navigate("/home");
    } else {
      fetchData();
    }
  }, [isLoading, user, isAdmin, navigate]);

  const [userForm, setUserForm] = useState({
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    role: "USER",
    deliveryFrequency: "",
    healthFocus: "",
  });

  const [drugForm, setDrugForm] = useState({
    brandName: "",
    ma: "",
    price: "",
    manufacturer: "",
    activeIngredient: "",
    drugForm: "",
    routeOfAdministration: "",
    prescriptionStatus: "",
    description: "",
    category: "",
    benefits: [""],
    ingredients: [""],
    origin: "",
    controlledSubstanceStatus: "",
    contraindications: "",
    sideEffects: "",
    dosage: "",
    expirationDate: "",
    storageConditions: "",
    availableCopies: "",
    imagePath: "",
    strength: "",
    quantity: "",
    natural: false,
    premium: false,
  });

  const handleAddBenefit = () => {
    setDrugForm((prev) => ({
      ...prev,
      benefits: [...prev.benefits, ""],
    }));
  };

  const handleRemoveBenefit = (index: number) => {
    setDrugForm((prev) => ({
      ...prev,
      benefits: prev.benefits.filter((_, i) => i !== index),
    }));
  };

  const handleBenefitChange = (index: number, value: string) => {
    setDrugForm((prev) => ({
      ...prev,
      benefits: prev.benefits.map((b, i) => (i === index ? value : b)),
    }));
  };

  const handleAddIngredient = () => {
    setDrugForm((prev) => ({
      ...prev,
      ingredients: [...prev.ingredients, ""],
    }));
  };

  const handleRemoveIngredient = (index: number) => {
    setDrugForm((prev) => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index),
    }));
  };

  const handleIngredientChange = (index: number, value: string) => {
    setDrugForm((prev) => ({
      ...prev,
      ingredients: prev.ingredients.map((ing, i) =>
        i === index ? value : ing
      ),
    }));
  };

  const filteredUsers = (users ?? []).filter(
    (user) =>
      (user.username ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.email ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      `${user.firstName ?? ""} ${user.lastName ?? ""}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const filteredDrugs = (drugs ?? []).filter(
    (drug) =>
      (drug.brandName ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (drug.category ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (drug.manufacturer ?? "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (drug.activeIngredient ?? "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const filteredOrders = (orders ?? []).filter(
    (order) =>
      String(order.orderId ?? "").includes(searchTerm) ||
      (order.orderStatus ?? "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (order.username ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      `${user.firstName ?? ""} ${user.lastName ?? ""}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (type: "user" | "drug" | "order", item?: any) => {
    setModalContent(type);
    if (item) {
      setCurrentEditItem(item);
      if (type === "user") {
        setUserForm({
          username: item.username,
          email: item.email || "",
          firstName: item.firstName || "",
          lastName: item.lastName || "",
          role: item.role || "user",
          deliveryFrequency: item.deliveryFrequency || "",
          healthFocus: item.healthFocus || "",
        });
      } else if (type === "drug") {
        setDrugForm({
          brandName: item.brandName,
          ma: item.ma || "",
          price: item.price.toString(),
          manufacturer: item.manufacturer || "",
          activeIngredient: item.activeIngredient || "",
          drugForm: item.drugForm || "",
          routeOfAdministration: item.routeOfAdministration || "",
          prescriptionStatus: item.prescriptionStatus || "",
          description: item.description || "",
          category: item.category || "",
          benefits: item.benefits?.length ? item.benefits : [""],
          ingredients: item.ingredients?.length ? item.ingredients : [""],
          origin: item.origin || "",
          controlledSubstanceStatus: item.controlledSubstanceStatus || "",
          contraindications: item.contraindications || "",
          sideEffects: item.sideEffects || "",
          dosage: item.dosage || "",
          expirationDate: item.expirationDate || "",
          storageConditions: item.storageConditions || "",
          availableCopies: item.availableCopies?.toString() || "0",
          imagePath: item.imagePath || "",
          strength: item.strength || "",
          quantity: item.quantity || "",
          natural: item.natural || false,
          premium: item.premium || false,
        });
      }
    } else {
      setCurrentEditItem(null);
      if (type === "user") {
        setUserForm({
          username: "",
          email: "",
          firstName: "",
          lastName: "",
          role: "user",
          deliveryFrequency: "",
          healthFocus: "",
        });
      } else if (type === "drug") {
        setDrugForm({
          brandName: "",
          ma: "",
          price: "",
          manufacturer: "",
          activeIngredient: "",
          drugForm: "",
          routeOfAdministration: "",
          prescriptionStatus: "",
          description: "",
          category: "",
          benefits: [""],
          ingredients: [""],
          origin: "",
          controlledSubstanceStatus: "",
          contraindications: "",
          sideEffects: "",
          dosage: "",
          expirationDate: "",
          storageConditions: "",
          availableCopies: "",
          imagePath: "",
          strength: "",
          quantity: "",
          natural: false,
          premium: false,
        });
      }
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentEditItem(null);
  };

  const handleUserFormChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setUserForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDrugFormChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setDrugForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmitUser = async () => {
    setLoading(true);
    console.log("handleSubmitUser triggered with:", {
      currentEditItem,
      userForm,
    });

    try {
      if (currentEditItem) {
        console.log("Updating user with:", currentEditItem.id, userForm);

        const updated = await userService.adminUpdateUser(
          currentEditItem.id,
          userForm
        );

        const updatedUsers = await userService.getAllUsers();
        setUsers(updatedUsers.content);
      } else {
        const created = await userService.registerUserAsAdmin(userForm);
        setUsers((prev) => [...prev, created]);
        fetchData();
      }
      handleCloseModal();
    } catch (err) {
      console.error("User update failed", err);
      alert("Something went wrong while saving user.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitDrug = async () => {
    setLoading(true);
    try {
      const drugData = {
        ...drugForm,
        price: parseFloat(drugForm.price),
        availableCopies: parseInt(drugForm.availableCopies),
        benefits: drugForm.benefits.filter((b) => b.trim() !== ""),
        ingredients: drugForm.ingredients.filter((i) => i.trim() !== ""),
      };

      if (currentEditItem) {
        await drugService.updateDrug(currentEditItem.id, drugData);
        const updatedDrugs = await adminService.getAllAdminDrugs();
        setDrugs(updatedDrugs);
      } else {
        const created = await drugService.createDrug(drugData);
        setDrugs((prev) => [...prev, created]);
      }
      handleCloseModal();
    } catch (err) {
      console.error("Drug update failed", err);
      alert("Failed to save drug.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (
    type: "user" | "drug" | "order",
    id: number | string
  ) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}?`))
      return;

    setLoading(true);
    try {
      if (type === "user") {
        await userService.deleteUser(id);
        setUsers((prev) => prev.filter((user) => user.id !== id));
      } else if (type === "drug") {
        await drugService.deleteDrug(id);
        setDrugs((prev) => prev.filter((drug) => drug.id !== id));
      } else if (type === "order") {
        await orderService.deleteOrder(Number(id));
        setOrders((prev) => prev.filter((order) => order.orderId !== id));
      }
    } catch (err) {
      console.error(`Failed to delete ${type} ${id}`, err);
      alert(`Failed to delete ${type}.`);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "users":
        return (
          <div className="admin-content-container">
            <div className="admin-content-header">
              <h2>User Management</h2>
              <Button variant="primary" onClick={() => handleOpenModal("user")}>
                {MdAdd({})}Add User
              </Button>
            </div>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Delivery Frequency</th>
                    <th>Health Focus</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.username}</td>
                      <td>
                        {user.firstName} {user.lastName}
                      </td>
                      <td>{user.email || "-"}</td>
                      <td>{user.deliveryFrequency || "-"}</td>
                      <td>{user.healthFocus || "-"}</td>
                      <td>
                        <span className={`role-badge ${user.role}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="actions">
                        <Button
                          variant="secondary"
                          onClick={() => handleOpenModal("user", user)}
                          size="sm"
                          ariaLabel="Edit user"
                        >
                          {MdEdit({})}
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() => handleDelete("user", user.id)}
                          size="sm"
                          ariaLabel="Delete user"
                        >
                          {MdDelete({})}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case "drugs":
        return (
          <div className="admin-content-container">
            <div className="admin-content-header">
              <h2>Drug Formulations</h2>
              <Button
                variant="primary"
                onClick={() => handleOpenModal("drug")}
                size="sm"
              >
                {MdAdd({})} Add Drug
              </Button>
            </div>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Brand Name</th>
                    <th>Active Ingredient</th>
                    <th>Manufacturer</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Form</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDrugs.map((drug) => (
                    <tr key={drug.id}>
                      <td>{drug.id}</td>
                      <td>{drug.brandName}</td>
                      <td>{drug.activeIngredient || "-"}</td>
                      <td>{drug.manufacturer || "-"}</td>
                      <td>{drug.category || "-"}</td>
                      <td>${(drug.price ?? 0).toFixed(2)}</td>
                      <td>{drug.drugForm || "-"}</td>
                      <td>
                        <div className="drug-status">
                          {drug.premium && (
                            <span className="premium-badge">Premium</span>
                          )}
                          {drug.natural && (
                            <span className="natural-badge">Natural</span>
                          )}
                          {drug.prescriptionStatus && (
                            <span
                              className={`prescription-badge ${(drug.prescriptionStatus ?? "").toLowerCase()}`}
                            >
                              {drug.prescriptionStatus}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="actions">
                        <Button
                          variant="secondary"
                          onClick={() => handleOpenModal("drug", drug)}
                          size="sm"
                          ariaLabel="Edit drug"
                        >
                          {MdEdit({})}
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() => handleDelete("drug", drug.id)}
                          size="sm"
                          ariaLabel="Delete drug"
                        >
                          {MdDelete({})}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case "orders":
        return (
          <div className="admin-content-container">
            <div className="admin-content-header">
              <h2>Order Management</h2>
              <Button variant="secondary" onClick={() => fetchData()} size="md">
                {MdRefresh({})} Refresh
              </Button>
            </div>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Customer</th>
                    <th>User Id</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.orderId}>
                      <td>{order.orderId}</td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>
                        {order.firstName} {order.lastName}
                      </td>
                      <td>{order.userId}</td>
                      <td>${(order.totalPrice ?? 0).toFixed(2)}</td>
                      <td>
                        <span
                          className={`status-badge ${(order.orderStatus ?? "").toLowerCase()}`}
                        >
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="actions">
                        <Button
                          variant="secondary"
                          onClick={() => handleOpenModal("order", order)}
                          size="sm"
                          ariaLabel="Edit order"
                        >
                          {MdEdit({})}
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() => handleDelete("order", order.orderId)}
                          size="sm"
                          ariaLabel="Delete order"
                        >
                          {MdDelete({})}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case "dashboard":
      default:
        return (
          <div className="admin-dashboard">
            <h2>Admin Dashboard</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Users</h3>
                <p>{users.length}</p>
                <small>Registered members</small>
              </div>
              <div className="stat-card">
                <h3>Drug Formulations</h3>
                <p>{drugs.length}</p>
                <small>Available products</small>
              </div>
              <div className="stat-card">
                <h3>Total Orders</h3>
                <p>{orders.length}</p>
                <small>Completed transactions</small>
              </div>
              <div className="stat-card">
                <h3>Revenue</h3>
                <p>
                  $
                  {orders
                    .reduce((sum, order) => sum + order.totalPrice, 0)
                    .toFixed(2)}
                </p>
                <small>Total sales</small>
              </div>
            </div>
            <div className="recent-activity">
              <h3>Recent Activity</h3>
              <div className="activity-list">
                {recentActivity.map((activity, index) => (
                  <div
                    className="activity-item"
                    key={`${activity.type}-${activity.id}`}
                  >
                    <div className={`activity-icon ${activity.type}`}>
                      {activity.icon}
                    </div>
                    <div className="activity-content">
                      <p>
                        {activity.title} {activity.description}
                      </p>
                      <small>
                        {activity.date
                          ? new Date(activity.date).toLocaleString()
                          : new Date().toLocaleString()}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="elixir-app">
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

      <AdminNavBar
        activeTab={activeTab}
        onTabChange={(tabId: string) => {
          if (
            tabId === "dashboard" ||
            tabId === "users" ||
            tabId === "drugs" ||
            tabId === "orders"
          ) {
            setActiveTab(tabId);
          }
        }}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onLogout={handleLogout}
      />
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

      {/* Modal for Add/Edit */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={`${currentEditItem ? "Edit" : "Add"} ${modalContent}`}
      >
        {modalContent === "user" && (
          <div className="admin-form">
            <div className="form-row">
              <div className="form-group">
                <label>Username*</label>
                <AdminInput
                  type="text"
                  name="username"
                  value={userForm.username}
                  onChange={handleUserFormChange}
                  required
                  disabled={!!currentEditItem}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <AdminInput
                  type="email"
                  name="email"
                  value={userForm.email}
                  onChange={handleUserFormChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <AdminInput
                  type="text"
                  name="firstName"
                  value={userForm.firstName}
                  onChange={handleUserFormChange}
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <AdminInput
                  type="text"
                  name="lastName"
                  value={userForm.lastName}
                  onChange={handleUserFormChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Delivery Frequency</label>
                <AdminSelect
                  name="deliveryFrequency"
                  value={userForm.deliveryFrequency}
                  onChange={handleUserFormChange}
                >
                  <option value="">Select frequency</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Bi-weekly">Bi-weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Bi-Monthlys">Bi-Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                </AdminSelect>
              </div>
              <div className="form-group">
                <label>Health Focus</label>
                <AdminSelect
                  name="healthFocus"
                  value={userForm.healthFocus}
                  onChange={handleUserFormChange}
                >
                  <option value="">Select focus</option>
                  <option value="General Wellness">General Wellness</option>
                  <option value="Immune Support">Immune Support</option>
                  <option value="Cognitive Health">Cognitive Health</option>
                  <option value="Cardiovascular">Cardiovascular</option>
                  <option value="Anti-Aging">Anti-Aging</option>
                  <option value="Digestive Health">Digestive Health</option>
                </AdminSelect>
              </div>
            </div>

            <div className="form-group">
              <label>Role</label>
              <AdminSelect
                name="role"
                value={userForm.role}
                onChange={handleUserFormChange}
              >
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </AdminSelect>
            </div>

            <div className="form-actions">
              <Button variant="secondary" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSubmitUser}>
                {currentEditItem ? "Update" : "Add"} User
              </Button>
            </div>
          </div>
        )}

        {modalContent === "drug" && (
          <div className="admin-form drug-form">
            <div className="form-section">
              <div
                className="section-header"
                onClick={() => toggleSection("basicInfo")}
              >
                <h3>Basic Information</h3>
                {expandedSections.basicInfo
                  ? MdExpandLess({})
                  : MdExpandMore({})}
              </div>
              {expandedSections.basicInfo && (
                <div className="section-content">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Brand Name*</label>
                      <AdminInput
                        type="text"
                        name="brandName"
                        value={drugForm.brandName}
                        onChange={handleDrugFormChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Marketing Authorization (MA)</label>
                      <AdminInput
                        type="text"
                        name="ma"
                        value={drugForm.ma}
                        onChange={handleDrugFormChange}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Active Ingredient*</label>
                      <AdminInput
                        type="text"
                        name="activeIngredient"
                        value={drugForm.activeIngredient}
                        onChange={handleDrugFormChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Manufacturer</label>
                      <AdminInput
                        type="text"
                        name="manufacturer"
                        value={drugForm.manufacturer}
                        onChange={handleDrugFormChange}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Price*</label>
                      <AdminInput
                        type="number"
                        name="price"
                        value={drugForm.price}
                        onChange={handleDrugFormChange}
                        required
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <div className="form-group">
                      <label>Available Copies*</label>
                      <AdminInput
                        type="number"
                        name="availableCopies"
                        value={drugForm.availableCopies}
                        onChange={handleDrugFormChange}
                        required
                        min="0"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Description</label>
                    <AdminTextarea
                      name="description"
                      value={drugForm.description}
                      onChange={handleDrugFormChange}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="form-section">
              <div
                className="section-header"
                onClick={() => toggleSection("classification")}
              >
                <h3>Classification & Properties</h3>
                {expandedSections.classification
                  ? MdExpandLess({})
                  : MdExpandMore({})}
              </div>
              {expandedSections.classification && (
                <div className="section-content">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Drug Form</label>
                      <AdminSelect
                        name="drugForm"
                        value={drugForm.drugForm}
                        onChange={handleDrugFormChange}
                      >
                        <option value="">Select form</option>
                        <option value="Tablet">Tablet</option>
                        <option value="Capsule">Capsule</option>
                        <option value="Syrup">Syrup</option>
                        <option value="Injection">Injection</option>
                        <option value="Cream">Cream</option>
                        <option value="Ointment">Ointment</option>
                      </AdminSelect>
                    </div>
                    <div className="form-group">
                      <label>Route of Administration</label>
                      <AdminSelect
                        name="routeOfAdministration"
                        value={drugForm.routeOfAdministration}
                        onChange={handleDrugFormChange}
                      >
                        <option value="">Select route</option>
                        <option value="Oral">Oral</option>
                        <option value="Intravenous">Intravenous</option>
                        <option value="Topical">Topical</option>
                        <option value="Subcutaneous">Subcutaneous</option>
                      </AdminSelect>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Prescription Status</label>
                      <AdminSelect
                        name="prescriptionStatus"
                        value={drugForm.prescriptionStatus}
                        onChange={handleDrugFormChange}
                      >
                        <option value="">Select status</option>
                        <option value="OTC">Over-the-Counter</option>
                        <option value="Rx-only">Prescription Required</option>
                      </AdminSelect>
                    </div>
                    <div className="form-group">
                      <label>Controlled Substance Status</label>
                      <AdminSelect
                        name="controlledSubstanceStatus"
                        value={drugForm.controlledSubstanceStatus}
                        onChange={handleDrugFormChange}
                      >
                        <option value="">Select status</option>
                        <option value="C-I">C-I</option>
                        <option value="C-II">C-II</option>
                        <option value="C-III">C-III</option>
                        <option value="C-IV">C-IV</option>
                        <option value="C-V">C-V</option>
                        <option value="Non-controlled">Non-controlled</option>
                      </AdminSelect>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Category</label>
                      <AdminInput
                        type="text"
                        name="category"
                        value={drugForm.category}
                        onChange={handleDrugFormChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Origin</label>
                      <AdminInput
                        type="text"
                        name="origin"
                        value={drugForm.origin}
                        onChange={handleDrugFormChange}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <AdminCheckbox
                        name="isNatural"
                        checked={drugForm.natural}
                        onChange={handleDrugFormChange}
                        label="Natural Ingredients"
                      />
                    </div>
                    <div className="form-group">
                      <AdminCheckbox
                        name="isPremium"
                        checked={drugForm.premium}
                        onChange={handleDrugFormChange}
                        label="Premium Formulation"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="form-section">
              <div
                className="section-header"
                onClick={() => toggleSection("details")}
              >
                <h3>Additional Details</h3>
                {expandedSections.details ? MdExpandLess({}) : MdExpandMore({})}
              </div>
              {expandedSections.details && (
                <div className="section-content">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Dosage</label>
                      <AdminInput
                        type="text"
                        name="dosage"
                        value={drugForm.dosage}
                        onChange={handleDrugFormChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Strength</label>
                      <AdminInput
                        type="text"
                        name="strength"
                        value={drugForm.strength}
                        onChange={handleDrugFormChange}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Quantity</label>
                      <AdminInput
                        type="text"
                        name="quantity"
                        value={drugForm.quantity}
                        onChange={handleDrugFormChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Expiration Date</label>
                      <AdminInput
                        type="date"
                        name="expirationDate"
                        value={drugForm.expirationDate}
                        onChange={handleDrugFormChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Storage Conditions</label>
                    <AdminInput
                      type="text"
                      name="storageConditions"
                      value={drugForm.storageConditions}
                      onChange={handleDrugFormChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Contraindications</label>
                    <AdminTextarea
                      name="contraindications"
                      value={drugForm.contraindications}
                      onChange={handleDrugFormChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Side Effects</label>
                    <AdminTextarea
                      name="sideEffects"
                      value={drugForm.sideEffects}
                      onChange={handleDrugFormChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Image Path/URL</label>
                    <AdminInput
                      type="text"
                      name="imagePath"
                      value={drugForm.imagePath}
                      onChange={handleDrugFormChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Benefits</label>
                    {drugForm.benefits.map((benefit, index) => (
                      <div key={index} className="multi-input-row">
                        <AdminInput
                          type="text"
                          value={benefit}
                          onChange={(e) =>
                            handleBenefitChange(index, e.target.value)
                          }
                          placeholder="Enter benefit"
                        />
                        <Button
                          variant="secondary"
                          onClick={() => handleRemoveBenefit(index)}
                          size="sm"
                          ariaLabel="Remove benefit"
                        >
                          {MdDelete({})}
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="secondary"
                      onClick={handleAddBenefit}
                      size="sm"
                      ariaLabel="Add benefit"
                    >
                      {MdAdd({})} Add Benefit
                    </Button>
                  </div>

                  <div className="form-group">
                    <label>Ingredients</label>
                    {drugForm.ingredients.map((ingredient, index) => (
                      <div key={index} className="multi-input-row">
                        <AdminInput
                          type="text"
                          value={ingredient}
                          onChange={(e) =>
                            handleIngredientChange(index, e.target.value)
                          }
                          placeholder="Enter ingredient"
                        />
                        <Button
                          variant="secondary"
                          onClick={() => handleRemoveIngredient(index)}
                          size="sm"
                          ariaLabel="Remove ingredient"
                        >
                          {MdDelete({})}
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="secondary"
                      onClick={handleAddIngredient}
                      size="sm"
                      ariaLabel="Add ingredient"
                    >
                      {MdAdd({})} Add Ingredient
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <div className="form-actions">
              <Button variant="secondary" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSubmitDrug}>
                {currentEditItem ? "Update" : "Add"} Drug
              </Button>
            </div>
          </div>
        )}

        {modalContent === "order" && currentEditItem && (
          <div className="admin-form">
            <div className="form-row">
              <div className="form-group">
                <label>Order ID</label>
                <AdminInput
                  type="text"
                  value={currentEditItem.orderId}
                  disabled
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <AdminInput
                  type="text"
                  value={new Date(currentEditItem.createdAt).toLocaleString()}
                  disabled
                />
              </div>
            </div>

            <div className="form-group">
              <label>Username</label>
              <AdminInput
                type="text"
                value={currentEditItem.username}
                disabled
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <AdminSelect
                value={currentEditItem.status}
                onChange={(e) =>
                  setCurrentEditItem({
                    ...currentEditItem,
                    status: e.target.value,
                  })
                }
              >
                <option value="Pending">Pending</option>
                <option value="Shipped">Shipped</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </AdminSelect>
            </div>

            <div className="form-group">
              <label>Items</label>
              <div className="order-items-list">
                {currentEditItem.items.map((item: OrderItem, index: number) => (
                  <div key={index} className="order-item">
                    <div className="order-item-image">
                      <img src={item.imagePath} alt={item.drugName} />
                    </div>
                    <div className="order-item-details">
                      <h4>{item.drugName}</h4>
                      <p>Dosage: {item.dosage}</p>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: ${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-actions">
              <Button variant="secondary" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={async () => {
                  setLoading(true);
                  try {
                    const formatStatus = (s: string) => s?.toUpperCase();
                    await orderService.updateOrder(currentEditItem.orderId, {
                      orderId: currentEditItem.orderId,
                      status: formatStatus(currentEditItem.status),
                      username: currentEditItem.username,
                      createdAt: currentEditItem.createdAt,
                      items: currentEditItem.items.map((item: OrderItem) => ({
                        drugId: item.drugId,
                        quantity: item.quantity,
                      })),
                    });

                    const updatedOrders = await orderService.getAllOrders();
                    setOrders(updatedOrders);
                    handleCloseModal();
                  } catch (err) {
                    console.error("Order update failed:", err);
                    alert("Failed to update order.");
                  } finally {
                    setLoading(false);
                  }
                }}
              >
                Update Order
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminDashboard;
