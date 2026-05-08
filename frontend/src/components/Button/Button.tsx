import React, { ReactNode } from "react";
import { motion } from "framer-motion";
import "./Button.css";

interface ButtonProps {
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "tertiary" | "link" | "icon";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  size?: "sm" | "md" | "lg";
  isPasswordToggle?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  onClick,
  children,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
  ariaLabel,
  size = "md",
  isPasswordToggle = false,
}) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`button-reusable ${variant} ${size} ${className}`}
      aria-label={ariaLabel}
      whileHover={!disabled ? { y: -2 } : {}}
      whileTap={!disabled ? { y: 1 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      <span className="button-content">{children}</span>
      {variant === "primary" && <span className="button-glow"></span>}
    </motion.button>
  );
};

export default Button;
