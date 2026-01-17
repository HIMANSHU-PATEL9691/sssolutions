import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/use-theme";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative w-14 h-7 rounded-full
                 bg-secondary border border-border
                 flex items-center
                 px-1
                 transition-colors hover:bg-secondary/80"
      whileTap={{ scale: 0.95 }}
    >
      {/* Sliding knob */}
      <motion.div
        className="w-5 h-5 rounded-full
                   bg-gradient-to-br from-primary to-blue-500
                   flex items-center justify-center
                   shadow-md"
        animate={{
          x: isDark ? 0 : 28,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5 text-white" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-white" />
        )}
      </motion.div>
    </motion.button>
  );
};
