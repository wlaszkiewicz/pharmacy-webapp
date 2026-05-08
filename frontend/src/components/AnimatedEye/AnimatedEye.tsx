import React from "react";
import { motion, Variants } from "framer-motion";

interface AnimatedEyeProps {
  isOpen: boolean;
  onClick: () => void;
}

const AnimatedEye: React.FC<AnimatedEyeProps> = ({ isOpen, onClick }) => {
  const topLidVariants: Variants = {
    open: {
      d: "M 2 12 C 6 4, 18 4, 22 12",
      opacity: 1,
    },
    closed: {
      d: "M 2 12 C 6 20, 18 20, 22 12",
      opacity: 0,
    },
  };

  const bottomLidVariants: Variants = {
    open: {
      d: "M 2 12 C 6 20, 18 20, 22 12",
      opacity: 1,
    },
    closed: {
      d: "M 2 12 C 6 16, 18 16, 22 12",
      opacity: 1,
    },
  };

  const bottomEyelashesVariants: Variants = {
    open: {
      opacity: 0,
      y: 0,
    },
    closed: {
      opacity: 1,
      y: 2,
    },
  };

  const pupilVariants: Variants = {
    open: {
      cy: 12,
      scale: 1,
      opacity: 1,
    },
    closed: {
      cy: 12.5,
      scale: 0,
      opacity: 0,
    },
  };

  const eyeTransition = {
    type: "spring" as const,
    stiffness: 400,
    damping: 30,
  };

  return (
    <div
      onClick={onClick}
      style={{
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="24"
        height="24"
        animate={isOpen ? "open" : "closed"}
      >
        <motion.path variants={topLidVariants} transition={eyeTransition} />

        <motion.path variants={bottomLidVariants} transition={eyeTransition} />

        <motion.g variants={bottomEyelashesVariants} transition={eyeTransition}>
          <path d="M 4 12 L 2 15" />
          <path d="M 8 13 L 6 16.5" />
          <path d="M 12 13.5 L 12 17.5" />
          <path d="M 16 13 L 18 16.5" />
          <path d="M 20 12 L 22 15" />
        </motion.g>

        <motion.circle
          cx="12"
          r="3"
          fill="currentColor"
          variants={pupilVariants}
          transition={eyeTransition}
        />
      </motion.svg>
    </div>
  );
};

export default AnimatedEye;
