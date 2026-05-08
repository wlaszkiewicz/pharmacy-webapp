import React, { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./LoginScreen.css";
import { MdAlternateEmail, MdOutlinePersonOutline } from "react-icons/md";
import { BsShieldLock } from "react-icons/bs";
import AnimatedEye from "../../components/AnimatedEye/AnimatedEye";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import userService from "../../services/userService";
import { AiOutlineIdcard } from "react-icons/ai";
import { IoMdPerson } from "react-icons/io";

const Register: React.FC = () => {
  const [name, setFullName] = useState<string>("");
  const [surname, setSurname] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name || !surname || !username || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    if (!passwordRegex.test(password)) {
      setError(
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
      );
      return;
    }

    if (!agreedToTerms) {
      setError("You must agree to the Terms & Conditions.");
      return;
    }

    setLoading(true);

    try {
      const userData = {
        firstName: name,
        lastName: surname,
        username,
        email,
        password,
      };

      await userService.registerUser(userData);
      alert(
        "Registration successful! Please check your email to verify your account."
      );
      navigate("/login");
    } catch (err: any) {
      const backendMessage =
        err?.response?.data?.message ||
        Object.values(err?.response?.data?.errors || {}).join(" ") ||
        "Registration failed. Please try again.";

      setLoading(false);

      console.error("Registration failed:", err);
      setError(backendMessage);
    }
  };

  const handleNavigateToLogin = () => {
    navigate("/login");
  };

  const handleViewTerms = () => {
    alert("Terms & Conditions will be displayed here.");
  };

  return (
    <div className="login-container">
      {/* Left Artwork Section */}
      <motion.div
        className="login-artwork"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="brand-text-container"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            className="brand-name"
            whileHover={{ letterSpacing: "1px" }}
            transition={{ duration: 0.3 }}
          >
            ELIXIR
          </motion.h1>
          <motion.h2
            className="brand-subtitle"
            whileHover={{ letterSpacing: "0.5px" }}
            transition={{ duration: 0.3 }}
          >
            APOTHECARY
          </motion.h2>
        </motion.div>
      </motion.div>

      <div className="register-form-wrapper">
        <motion.div
          className="login-form"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="logo-container">
            <h3>REQUEST INVITATION</h3>
            <p>Complete the form to join our exclusive network</p>
          </div>

          {error && (
            <motion.div
              className="error-message"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {error}
            </motion.div>
          )}

          {loading && (
            <div className="loading-overlay">
              <div className="loading-content">
                <div className="loading-spinner"></div>
                <p>Processing your request...</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: "flex", gap: "16px" }}>
              <Input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setFullName(e.target.value)}
                icon={MdOutlinePersonOutline({})}
                ariaLabel="Name"
                autoComplete="name"
                required
                className="input-register"
              />

              <Input
                type="text"
                placeholder="Surname"
                value={surname}
                onChange={(e) => setSurname(e.target.value)}
                icon={IoMdPerson({})}
                ariaLabel="Surname"
                autoComplete="family-name"
                required
                className="input-register"
              />
            </div>

            <Input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              icon={AiOutlineIdcard({})}
              ariaLabel="Username"
              autoComplete="username"
              required
              className="input-register"
            />

            <Input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={MdAlternateEmail({})}
              ariaLabel="Email Address"
              autoComplete="email"
              required
              className="input-register"
            />

            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={BsShieldLock({})}
              ariaLabel="Password"
              autoComplete="new-password"
              required
              rightIcon={
                <AnimatedEye
                  isOpen={showPassword}
                  onClick={() => setShowPassword(!showPassword)}
                />
              }
              className="input-register"
            />

            <Input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              icon={BsShieldLock({})}
              ariaLabel="Confirm Password"
              autoComplete="new-password"
              required
              rightIcon={
                <AnimatedEye
                  isOpen={showConfirmPassword}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                />
              }
              className="input-register"
            />

            <div className="options" style={{ marginBottom: "25px" }}>
              <label
                htmlFor="terms-checkbox"
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <input
                  id="terms-checkbox"
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                />
                <span>I agree to the</span>
                <Button
                  type="button"
                  onClick={handleViewTerms}
                  variant="link"
                  size="sm"
                  className="terms-link"
                >
                  Terms & Conditions
                </Button>
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="login-submit-button"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Request Invitation"}
            </Button>
          </form>

          <div className="create-account-link">
            <p>
              Already have an account?{" "}
              <button
                type="button"
                onClick={handleNavigateToLogin}
                className="register-link"
              >
                Sign In Here
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
