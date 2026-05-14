import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Landing() {
  const navigate = useNavigate();

  const slogans = [
    "Plan Your Event Budget Smarter",
    "Estimate Costs Before You Celebrate",
    "From Weddings to Graduations, Budget with Confidence",
    "Make Every Occasion Beautiful and Affordable"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slogans.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        color: "white"
      }}
    >
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(https://images.unsplash.com/photo-1683435844312-ac5324de7572?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.32), rgba(0,0,0,0.62))"
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "30px"
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          style={{
            textAlign: "center",
            width: "90%",
            maxWidth: "860px",
            padding: "48px 42px",
            borderRadius: "28px",
            background: "rgba(0, 0, 0, 0.28)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.24)",
            boxShadow: "0 25px 70px rgba(0, 0, 0, 0.35)"
          }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{
              fontSize: "74px",
              fontWeight: "800",
              marginBottom: "18px",
              letterSpacing: "1px",
              textShadow: "0 4px 18px rgba(0,0,0,0.85)"
            }}
          >
            Munaasaba
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{
              fontSize: "32px",
              fontWeight: "600",
              marginBottom: "18px",
              opacity: 0.98,
              textShadow: "0 3px 14px rgba(0,0,0,0.8)"
            }}
          >
            Smart Event Budget Planner
          </motion.h2>

          <motion.p
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              fontSize: "23px",
              fontWeight: "500",
              opacity: 0.96,
              minHeight: "32px",
              textShadow: "0 3px 12px rgba(0,0,0,0.8)"
            }}
          >
            {slogans[index]}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            style={{
              fontSize: "18px",
              lineHeight: "1.8",
              opacity: 0.95,
              marginTop: "22px",
              maxWidth: "720px",
              marginLeft: "auto",
              marginRight: "auto",
              textShadow: "0 2px 10px rgba(0,0,0,0.85)"
            }}
          >
            Estimate your wedding, graduation, or party costs in minutes.
            Compare your budget, track your expenses, and plan every occasion
            with confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{
              marginTop: "40px",
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap"
            }}
          >
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/login")}
              style={{
                padding: "15px 40px",
                borderRadius: "14px",
                border: "none",
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                color: "white",
                fontSize: "17px",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: "0 12px 28px rgba(0,0,0,0.35)"
              }}
            >
              Start Planning
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/register")}
              style={{
                padding: "15px 40px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.68)",
                background: "rgba(255,255,255,0.1)",
                color: "white",
                fontSize: "17px",
                fontWeight: "700",
                cursor: "pointer",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)"
              }}
            >
              Create Account
            </motion.button>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              marginTop: "44px",
              fontSize: "24px",
              opacity: 0.8,
              textShadow: "0 3px 12px rgba(0,0,0,0.8)"
            }}
          ></motion.div>
        </motion.div>
      </div>
    </div>
  );
}