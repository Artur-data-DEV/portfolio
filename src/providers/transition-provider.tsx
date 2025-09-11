"use client";
import HireMe from "@/components/animated/hire-me";
import Loading from "@/app/loading";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const TransitionProvider = ({ children }: { children: React.ReactNode }) => {
  const pathName = usePathname();
  const [isReady, setIsReady] = useState(true);

  useEffect(() => {
    if (pathName === "/about") {
      window.scrollTo(0, 0);
    }
  }, [pathName]);

  return (
    <AnimatePresence data-testid="animate-presence">
      {isReady ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.5, delay: 0.5, ease: "easeInOut" },
            }}
          >
            {children}
          </motion.div>
          <HireMe />
        </>
      ) : (
        <Loading />
      )}
    </AnimatePresence>
  );
};

export default TransitionProvider;
