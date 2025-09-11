"use client";
import { motion } from "framer-motion";
import React from "react";

type AnimatedIconProps = {
  icon: React.ReactNode;
  delay?: number;
  size?: number;
};

const AnimatedIcon: React.FC<AnimatedIconProps> = ({ icon, delay = 0, size = 28 }) => {
  return (
    <motion.div
      style={{ width: size, height: size }}
      initial={{ opacity: 0.8, y: 0 }}
      animate={{ opacity: 1, y: [0, -3, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, delay: delay / 1000, ease: "easeInOut" }}
      whileHover={{ scale: 1.05 }}
    >
      {icon}
    </motion.div>
  );
};

export default AnimatedIcon;


