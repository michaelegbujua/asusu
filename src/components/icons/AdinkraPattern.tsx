import { motion } from "framer-motion";

export type AdinkraSymbol = "sankofa" | "dwennimmen" | "gye-nyame" | "adinkrahene" | "gyeNyame";

export interface AdinkraPatternProps {
  className?: string;
  symbol?: AdinkraSymbol;
  size?: number;
}

export const AdinkraPattern = ({ className = "", symbol = "sankofa", size = 48 }: AdinkraPatternProps) => {
  // Map aliases to actual symbol keys
  const symbolKey = symbol === "gyeNyame" ? "gye-nyame" : symbol;
  const symbols = {
    // Sankofa - "Go back and get it" - Learning from the past
    sankofa: (
      <path
        d="M20 12C20 16.4 16.4 20 12 20C7.6 20 4 16.4 4 12C4 7.6 7.6 4 12 4C16.4 4 20 7.6 20 12ZM12 8C10 8 8 10 8 12C8 14 10 16 12 16C14 16 16 14 16 12M14 10L18 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    // Dwennimmen - "Ram's horns" - Humility and strength
    dwennimmen: (
      <path
        d="M6 12C6 8 8 6 12 6C16 6 18 8 18 12M6 12C6 16 8 18 12 18M18 12C18 16 16 18 12 18M9 9C9 9 10 11 12 11C14 11 15 9 15 9M9 15C9 15 10 13 12 13C14 13 15 15 15 15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    // Gye Nyame - "Except for God" - Supremacy of God
    "gye-nyame": (
      <path
        d="M12 4C16.4 4 20 7.6 20 12C20 16.4 16.4 20 12 20C7.6 20 4 16.4 4 12C4 7.6 7.6 4 12 4ZM8 12H16M12 8V16M8 8L16 16M16 8L8 16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    // Adinkrahene - "Chief of Adinkra" - Leadership
    adinkrahene: (
      <path
        d="M12 4C16.4 4 20 7.6 20 12C20 16.4 16.4 20 12 20C7.6 20 4 16.4 4 12C4 7.6 7.6 4 12 4ZM12 8C14.2 8 16 9.8 16 12C16 14.2 14.2 16 12 16C9.8 16 8 14.2 8 12C8 9.8 9.8 8 12 8ZM12 10C11 10 10 11 10 12C10 13 11 14 12 14C13 14 14 13 14 12C14 11 13 10 12 10Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      initial={{ opacity: 0, rotate: -10 }}
      animate={{ opacity: 1, rotate: 0 }}
      transition={{ duration: 0.5 }}
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {symbols[symbolKey as keyof typeof symbols]}
    </motion.svg>
  );
};

export default AdinkraPattern;
