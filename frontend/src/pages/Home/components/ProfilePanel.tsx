import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { GiGoldBar } from "react-icons/gi";
import { BsPersonCircle, BsClockHistory } from "react-icons/bs";
import { MdEdit, MdReceipt } from "react-icons/md";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userProfileSchema } from "../../../validation/userProfileSchema";
import Button from "../../../components/Button/Button";
import Input from "../../../components/Input/Input";
import { User } from "../../../types/User";
import "./ProfilePanel.css";

interface ProfilePanelProps {
  user: User;
  viewHistory: any[];
  orderHistory: Array<{
    orderId: number;
    createdAt: string;
    orderStatus:
      | "DELIVERED"
      | "PENDING"
      | "CANCELLED"
      | "SHIPPED"
      | "COMPLETED";
    items: Array<{
      drugName: string;
      price: number;
      quantity: number;
      imagePath: string;
      dosage: string;
    }>;
  }>;
  handleProfileUpdate: (data: any) => void;
  loading: boolean;
  setActiveTab: (tab: "home" | "shop" | "cart" | "profile") => void;
}

const ProfilePanel: React.FC<ProfilePanelProps> = ({
  user,
  viewHistory,
  orderHistory,
  handleProfileUpdate,
  loading,
  setActiveTab,
}) => {
  type ProfileFormData = {
    email: string;
    firstName: string;
    lastName: string;
    healthFocus: string;
    deliveryFrequency: string;
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid },
    reset,
  } = useForm<ProfileFormData>({
    resolver: yupResolver(userProfileSchema),
    mode: "onChange",
  });

  useEffect(() => {
    if (user) {
      reset({
        email: user.email || "",
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        healthFocus: user.healthFocus || "General Wellness",
        deliveryFrequency: user.deliveryFrequency || "Monthly",
      });
    }
  }, [user, reset]);

  const calculateOrderTotal = (items: any[]) => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <motion.div
      className="member-portal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="portal-content">
        <motion.div
          className="member-card"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <div className="member-avatar">
            <div className="avatar-circle">{BsPersonCircle({ size: 48 })}</div>
            <div className="member-tier">
              {GiGoldBar({})}
              <span>Platinum Member</span>
            </div>
          </div>
          <div className="member-details">
            <h3>
              Welcome Back, {user.firstName} {user.lastName}
            </h3>
            <p className="member-since">
              Member since {new Date().getFullYear()}
            </p>
            <div className="member-stats">
              <div className="stat-item">
                <span>Orders</span>
                <strong>{orderHistory.length}</strong>
              </div>
              <div className="stat-item">
                <span>Loyalty Points</span>
                <strong>{user.loyaltyPoints ?? 1000}</strong>
              </div>
              <div className="stat-item">
                <span>Joined</span>
                <strong>
                  {user.joinedAt && !isNaN(new Date(user.joinedAt).getTime())
                    ? new Date(user.joinedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "2-digit",
                      })
                    : new Date().toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "2-digit",
                      })}
                </strong>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="portal-sections">
          <motion.div
            className="portal-section profile-form-section"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4>Wellness Preferences</h4>
            <form
              onSubmit={handleSubmit(handleProfileUpdate)}
              className="profile-form"
            >
              <div className="preference-item">
                <label>Email</label>
                <Input
                  {...register("email")}
                  type="email"
                  className="luxury-input"
                  disabled={loading}
                />
                {errors.email && (
                  <p className="error-message">{errors.email.message}</p>
                )}
              </div>
              <div className="preference-item">
                <label>First Name</label>
                <Input
                  {...register("firstName")}
                  className="luxury-input"
                  disabled={loading}
                />
                {errors.firstName && (
                  <p className="error-message">{errors.firstName.message}</p>
                )}
              </div>
              <div className="preference-item">
                <label>Last Name</label>
                <Input
                  {...register("lastName")}
                  className="luxury-input"
                  disabled={loading}
                />
                {errors.lastName && (
                  <p className="error-message">{errors.lastName.message}</p>
                )}
              </div>
              <div className="preference-item">
                <label>Health Focus</label>
                <select
                  {...register("healthFocus")}
                  className="luxury-select"
                  disabled={loading}
                >
                  <option
                    value="General Wellness"
                    style={{ backgroundColor: "#3a3a3a", color: "#3a3a3a" }}
                  >
                    General Wellness
                  </option>
                  <option
                    value="Immune Support"
                    style={{ backgroundColor: "#f8f9fa", color: "#3a3a3a" }}
                  >
                    Immune Support
                  </option>
                  <option
                    value="Cognitive Health"
                    style={{ backgroundColor: "#f8f9fa", color: "#3a3a3a" }}
                  >
                    Cognitive Health
                  </option>
                  <option
                    value="Cardiovascular"
                    style={{ backgroundColor: "#f8f9fa", color: "#3a3a3a" }}
                  >
                    Cardiovascular
                  </option>
                  <option
                    value="Anti-Aging"
                    style={{ backgroundColor: "#f8f9fa", color: "#3a3a3a" }}
                  >
                    Anti-Aging
                  </option>
                </select>
              </div>
              <div className="preference-item">
                <label>Delivery Frequency</label>
                <select
                  {...register("deliveryFrequency")}
                  className="luxury-select"
                  disabled={loading}
                >
                  <option
                    value="Monthly"
                    style={{ backgroundColor: "#f8f9fa", color: "#3a3a3a" }}
                  >
                    Monthly
                  </option>
                  <option
                    value="Bi-Monthly"
                    style={{ backgroundColor: "#f8f9fa", color: "#3a3a3a" }}
                  >
                    Bi-Monthly
                  </option>
                  <option
                    value="Quarterly"
                    style={{ backgroundColor: "#f8f9fa", color: "#3a3a3a" }}
                  >
                    Quarterly
                  </option>
                  <option
                    value="Weekly"
                    style={{ backgroundColor: "#f8f9fa", color: "#3a3a3a" }}
                  >
                    Weekly
                  </option>
                  <option
                    value="Bi-Weekly"
                    style={{ backgroundColor: "#f8f9fa", color: "#3a3a3a" }}
                  >
                    Bi-Weekly
                  </option>
                </select>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="update-btn"
                disabled={loading || !isDirty || !isValid}
              >
                {MdEdit({})} Update Profile
              </Button>
            </form>
          </motion.div>

          <div className="portal-section-group">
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
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        setActiveTab("shop");
                        // // Navigate to drug details page
                        // if (item.drug.id) {
                        //   window.location.href = `/drug/${item.drug.id}`;
                        // }
                      }}
                    >
                      <div className="history-image">
                        <img
                          src={item.drug.imagePath}
                          alt={item.drug.brandName}
                        />
                      </div>
                      <div className="history-details">
                        <h5>{item.drug.brandName}</h5>
                        <p>{item.drug.category}</p>
                        <small>
                          {new Date(item.viewedAt).toLocaleString()}
                        </small>
                      </div>
                      <div className="history-price">
                        ${item.drug.price?.toFixed(2) || "0.00"}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>

            <motion.div
              className="portal-section"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h4>{MdReceipt({})} Order History</h4>
              {orderHistory.length === 0 ? (
                <div className="empty-history">
                  <p>Your order history will appear here</p>
                </div>
              ) : (
                <div className="order-history">
                  {orderHistory.map((order, index) => (
                    <motion.div
                      key={order.orderId}
                      className="order-item"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="order-header">
                        <div className="order-id">Order #{order.orderId}</div>
                        <div
                          className={`order-status ${
                            order.orderStatus === "DELIVERED"
                              ? "delivered"
                              : order.orderStatus === "PENDING"
                                ? "pending"
                                : order.orderStatus === "CANCELLED"
                                  ? "cancelled"
                                  : order.orderStatus === "SHIPPED"
                                    ? "shipped"
                                    : order.orderStatus === "COMPLETED"
                                      ? "completed"
                                      : ""
                          }`}
                        >
                          {order.orderStatus}
                        </div>
                      </div>
                      <div className="order-date">
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                      <div className="order-items">
                        {order.items.map((item, idx) => (
                          <div
                            key={`${order.orderId}-${idx}`}
                            className="order-product"
                          >
                            <div className="product-image">
                              <img src={item.imagePath} alt={item.drugName} />
                            </div>
                            <div className="product-details">
                              <h5>{item.drugName}</h5>
                              <p>Dosage: {item.dosage}</p>
                              <p>Qty: {item.quantity}</p>
                            </div>
                            <div className="product-price">
                              ${(item.price * item.quantity).toFixed(2)}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="order-total">
                        <span>Total:</span>
                        <strong>
                          ${calculateOrderTotal(order.items).toFixed(2)}
                        </strong>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilePanel;
