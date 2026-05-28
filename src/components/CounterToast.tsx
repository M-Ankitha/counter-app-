import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
  count: number;
};

export default function CounterToast({
  count,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        border: "1px solid transparent",
        borderRadius: "12px",
        background: `
          linear-gradient(#46474F, #46474F) padding-box,
          radial-gradient(
            53.57% 282.15% at 2.14% 50%,
            rgba(116, 200, 152, 0.65) 0%,
            rgba(116, 200, 152, 0.1) 100%
          ) border-box
        `,
        boxShadow: `
          0px 0px 0px 1px rgba(40, 41, 50, 0.04),
          0px 2px 2px -1px rgba(40, 41, 50, 0.04),
          0px 4px 4px -2px rgba(40, 41, 50, 0.04),
          0px 8px 8px -4px rgba(40, 41, 50, 0.06),
          0px 16px 32px rgba(40, 41, 50, 0.06)
        `,
        minWidth: "320px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          padding: "16px",
        }}
      >
        <div
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "999px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(116, 200, 152, 0.1)",
            border: "1px solid rgba(116, 200, 152, 0.2)",
          }}
        >
          <CheckCircle2
            size={24}
            color="#74C898"
          />
        </div>

        <div>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 600,
              color: "#FFFFFF",
              marginBottom: "4px",
            }}
          >
            Incremented
          </div>

          <div
            style={{
              fontSize: "16px",
              color: "rgba(255,255,255,0.85)",
            }}
          >
            Counter is now {count}
          </div>
        </div>
      </div>
    </motion.div>
  );
}