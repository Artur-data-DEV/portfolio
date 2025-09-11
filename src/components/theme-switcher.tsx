"use client";
import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { VscColorMode } from "react-icons/vsc";

const ThemeSwitcher = ({ className }: { className?: string }) => {
  const themeMapping: Record<string, string> = {
    light: "Light",
    dark: "Dark",
    blue: "Blue",
    red: "Red",
    orange: "Orange",
    green: "Green",
    purple: "Purple",
    teal: "Teal",
    rose: "Rose",
    amber: "Amber",
  };
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const changeTheme = (selectedTheme: string) => {
    setTheme(selectedTheme);
    setIsOpen(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      className={`relative inline-block ${className} h-full w-full`}
      ref={dropdownRef}
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleDropdown}
        aria-haspopup="true"
        aria-expanded={isOpen ? "true" : "false"}
        className="rounded-full"
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <VscColorMode size={18} />
        </motion.div>
      </Button>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="absolute right-1 top-12 z-[999] mt-3 w-40 origin-top-right rounded-md bg-popover shadow-lg ring-1 ring-border focus:outline-none"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="options-menu"
        >
          <div role="none">
            {Object.entries(themeMapping).map(([key, value]) => (
              <motion.button
                key={key}
                onClick={() => changeTheme(key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative block w-full px-3 py-2 text-left text-sm transition-colors duration-200 ${
                  theme === key
                    ? "bg-accent text-foreground"
                    : "bg-card text-muted-foreground"
                }`}
                role="menuitem"
              >
                <span className="text-current">{value}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ThemeSwitcher;
