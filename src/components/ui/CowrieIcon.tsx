import { motion } from "framer-motion";

interface CowrieIconProps {
  filled?: boolean;
  size?: number;
  className?: string;
}

export const CowrieIcon = ({ filled = true, size = 24, className = "" }: CowrieIconProps) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`cowrie-icon ${className}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Cowrie shell shape - African symbol of wealth and knowledge */}
      <ellipse
        cx="12"
        cy="12"
        rx="8"
        ry="10"
        fill={filled ? "hsl(38, 92%, 50%)" : "transparent"}
        stroke={filled ? "hsl(38, 92%, 40%)" : "hsl(35, 20%, 70%)"}
        strokeWidth="1.5"
      />
      {/* Center line detail */}
      <path
        d="M12 4C12 4 9 8 9 12C9 16 12 20 12 20"
        stroke={filled ? "hsl(38, 92%, 35%)" : "hsl(35, 20%, 60%)"}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M12 4C12 4 15 8 15 12C15 16 12 20 12 20"
        stroke={filled ? "hsl(38, 92%, 35%)" : "hsl(35, 20%, 60%)"}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Decorative dots */}
      {filled && (
        <>
          <circle cx="10" cy="10" r="1" fill="hsl(40, 30%, 99%)" opacity="0.6" />
          <circle cx="14" cy="14" r="0.8" fill="hsl(40, 30%, 99%)" opacity="0.4" />
        </>
      )}
    </motion.svg>
  );
};

export default CowrieIcon;
