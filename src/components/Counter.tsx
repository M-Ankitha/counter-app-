import { useToast } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";

import { useCounter } from "../hooks/useCounter";
import CounterToast from "./CounterToast";

export default function Counter() {
  const { count, increment } = useCounter();

  const toast = useToast();

  const handleIncrement = () => {
    increment();
    toast.closeAll();

    toast({
      duration: 5000,
      position: "top",
      render: () => (
        <CounterToast count={count + 1} />),
    });
  };

  return (
    <div style={styles.wrapper}>
        <div>
      <div style={styles.counterRow}>
        <span style={styles.label}>
          Current count : {count}
        </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.span key={count}
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -10,
            }}
            transition={{
              duration: 0.2,
            }}
            style={styles.count}
          >
            {count}
          </motion.span>
        </AnimatePresence>
      </div>

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleIncrement}
        style={styles.button}
      >
        +1
      </motion.button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    padding: "28px 48px",
    borderRadius: "28px",
    backdropFilter: "blur(12px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
    display: "flex",
    flexDirection: "column",
    gap: "1px",
    alignItems: "center",
  },

  counterRow: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },

  label: {
    fontSize: "23px",
    color: "rgba(255,255,255,0.8)"
  },

  count: {
    fontSize: "48px",
    fontWeight: 700,
    minWidth: "48px",
    textAlign: "center",
  },

  button: {
    background: "#74C898",
    color: "#000",
    padding: "16px 36px",
    borderRadius: "14px",
    fontSize: "16px",
    fontWeight: 700,
    transition: "0.2s",
    boxShadow: "0 10px 30px rgba(116,200,152,0.3)",
  },
};