import React, {
  forwardRef,
  ChangeEvent,
  ReactNode,
  FocusEvent,
  Ref,
} from "react";
import { motion } from "framer-motion";
import "./Input.css";

interface InputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (e: FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
  name?: string;
  label?: string;
  id?: string;
  icon?: ReactNode;
  rightIcon?: ReactNode;
  onRightIconClick?: () => void;
  variant?: "default" | "dark";
  className?: string;
  autoComplete?: string;
  required?: boolean;
  ariaLabel?: string;
  disabled?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = "text",
      placeholder,
      value,
      onChange,
      onFocus,
      onBlur,
      name,
      label,
      id,
      icon,
      rightIcon,
      onRightIconClick,
      variant = "default",
      className = "",
      autoComplete,
      required,
      ariaLabel,
      disabled,
    },
    ref: Ref<HTMLInputElement>
  ) => {
    const inputId = id || name;

    return (
      <motion.div
        className={`input-component-wrapper ${className}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {label && (
          <label htmlFor={inputId} className="input-label">
            {label}
          </label>
        )}
        <div className={`input-group-reusable ${variant}`}>
          {icon && (
            <div className="input-icon-container left">
              <motion.span
                className="input-icon-reusable"
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {icon}
              </motion.span>
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            type={type}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onFocus={onFocus}
            onBlur={onBlur}
            autoComplete={autoComplete}
            required={required}
            aria-label={ariaLabel || placeholder}
            className={`${icon ? "input-with-icon" : ""} ${
              rightIcon ? "input-with-right-icon" : ""
            }`}
            disabled={disabled}
          />
          {rightIcon && (
            <div
              className="input-icon-container right"
              onClick={onRightIconClick}
              style={{ cursor: "pointer" }}
            >
              <span className="input-icon-reusable">{rightIcon}</span>
            </div>
          )}
          <div className="input-highlight"></div>
        </div>
      </motion.div>
    );
  }
);

export default Input;
