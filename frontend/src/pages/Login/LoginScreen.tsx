import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./LoginScreen.css";
import AnimatedEye from "../../components/AnimatedEye/AnimatedEye";
import { MdAlternateEmail } from "react-icons/md";
import { BsShieldLock } from "react-icons/bs";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import { useAuth } from "../../context/AuthContext";
import { AiOutlineIdcard } from "react-icons/ai";

const Login: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const { login, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    if (isAuthenticated && isAdmin()) {
      navigate("/admin-dashboard");
    } else if (isAuthenticated) {
      navigate("/home");
    }
  }, [isAuthenticated, navigate, isAdmin]);

  const handleRememberChange = (e: ChangeEvent<HTMLInputElement>) => {
    setRememberMe(e.target.checked);
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setPassword(e.target.value);
  };

  const toggleShowPassword = (): void => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please provide both your credentials.");
      return;
    }
    console.log("REMEMBER ME CHECKED:", rememberMe);

    setLoading(true);
    try {
      await login(email, password, rememberMe);
      if (isAdmin()) {
        navigate("/admin-dashboard");
      } else {
        navigate("/home");
      }
    } catch (err: any) {
      setError(`${err.message || "Login failed. Please try again."}`);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigateToRegister = () => {
    navigate("/register");
  };

  const handleForgotPassword = () => {
    alert("Password recovery feature coming soon.");
  };

  return (
    <div className="login-container">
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

      {/* Right Form Section */}
      <div className="login-form-wrapper">
        <motion.div
          className="login-form"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="logo-container">
            <h3>MEMBER SIGN IN</h3>
            <p>Enter your credentials to access your account.</p>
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
                <p>Authenticating...</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <Input
              type="email"
              placeholder="Username"
              value={email}
              onChange={handleEmailChange}
              icon={MdAlternateEmail({})}
              ariaLabel="Email Address"
              autoComplete="username"
              required
              className="input"
            />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
              icon={BsShieldLock({})}
              ariaLabel="Password"
              autoComplete="current-password"
              required
              rightIcon={
                <AnimatedEye
                  isOpen={showPassword}
                  onClick={toggleShowPassword}
                />
              }
              onRightIconClick={toggleShowPassword}
              className="input"
            />

            <div className="options">
              <label htmlFor="remember-me-checkbox">
                <input
                  id="remember-me-checkbox"
                  type="checkbox"
                  name="remember"
                  checked={rememberMe}
                  onChange={handleRememberChange}
                />
                Stay Signed In
              </label>
              <Button
                type="button"
                onClick={handleForgotPassword}
                variant="link"
              >
                Retrieve Password
              </Button>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="login-submit-button"
              disabled={loading}
            >
              {loading ? "Processing..." : "Login"}
            </Button>
          </form>

          <div className="create-account-link">
            <p>
              Not yet a member?{" "}
              <button
                type="button"
                onClick={handleNavigateToRegister}
                className="register-link"
              >
                Request an Invitation
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
