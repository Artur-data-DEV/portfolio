"use client"
import { motion } from "framer-motion";
import { BeatLoader } from "react-spinners";

const LoadingText = () => (
  <motion.span
    className="text-lg font-semibold"
    animate={{
      scale: [1, 1.1, 1],
      opacity: [0.5, 1, 0.5],
    }}
    transition={{
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    Carregando
  </motion.span>
);

const LoadingVortex = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center">
      <LoadingText />
      <BeatLoader color="#5531A7" size={15} margin={2} />
    </div>
  );
};

export default LoadingVortex;


