import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { motion } from "framer-motion";
import { auth } from "../firebase";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Enter email and password");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const userEmail = userCredential.user.email;

      if (userEmail === "admin@admin.com") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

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
            "url(https://images.unsplash.com/photo-1769812343628-5a2d12f297f7?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0.68))"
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
            width: "90%",
            maxWidth: "440px",
            padding: "42px 38px",
            borderRadius: "28px",
            background: "rgba(0, 0, 0, 0.3)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.24)",
            boxShadow: "0 25px 70px rgba(0, 0, 0, 0.38)",
            textAlign: "center"
          }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              fontSize: "44px",
              fontWeight: "800",
              marginBottom: "10px",
              letterSpacing: "0.5px",
              textShadow: "0 4px 18px rgba(0,0,0,0.85)"
            }}
          >
            Munaasaba
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            style={{
              fontSize: "25px",
              fontWeight: "700",
              marginBottom: "10px",
              textShadow: "0 3px 14px rgba(0,0,0,0.8)"
            }}
          >
            Welcome Back
          </motion.h2>

          <p
            style={{
              fontSize: "15px",
              opacity: 0.9,
              marginBottom: "28px",
              lineHeight: "1.6",
              textShadow: "0 2px 10px rgba(0,0,0,0.8)"
            }}
          >
            Login to continue planning and managing your event budget.
          </p>

          {error && (
            <p
              style={{
                color: "#fecaca",
                background: "rgba(220, 38, 38, 0.22)",
                border: "1px solid rgba(248, 113, 113, 0.35)",
                padding: "11px 12px",
                borderRadius: "12px",
                fontSize: "14px",
                marginBottom: "16px"
              }}
            >
              {error}
            </p>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            style={{
              width: "100%",
              marginBottom: "14px",
              padding: "15px 16px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.26)",
              background: "rgba(255,255,255,0.13)",
              color: "white",
              outline: "none",
              fontSize: "16px",
              boxSizing: "border-box",
              backdropFilter: "blur(8px)"
            }}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            style={{
              width: "100%",
              marginBottom: "20px",
              padding: "15px 16px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.26)",
              background: "rgba(255,255,255,0.13)",
              color: "white",
              outline: "none",
              fontSize: "16px",
              boxSizing: "border-box",
              backdropFilter: "blur(8px)"
            }}
            onChange={(e) => setPassword(e.target.value)}
          />

          <motion.button
            whileHover={{ scale: loading ? 1 : 1.04 }}
            whileTap={{ scale: loading ? 1 : 0.96 }}
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: "100%",
              padding: "15px",
              borderRadius: "14px",
              border: "none",
              background: loading
                ? "linear-gradient(135deg, #64748b, #475569)"
                : "linear-gradient(135deg, #667eea, #764ba2)",
              color: "white",
              fontSize: "17px",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 12px 28px rgba(0,0,0,0.35)"
            }}
          >
            {loading ? "Loading..." : "Login"}
          </motion.button>

          <p
            style={{
              fontSize: "14px",
              marginTop: "22px",
              color: "rgba(255,255,255,0.82)"
            }}
          >
            No account?
            <span
              style={{
                marginLeft: "8px",
                color: "#c4b5fd",
                cursor: "pointer",
                fontWeight: "700"
              }}
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </p>

          <button
            onClick={() => navigate("/")}
            style={{
              marginTop: "18px",
              background: "transparent",
              border: "none",
              color: "rgba(255,255,255,0.75)",
              cursor: "pointer",
              fontSize: "14px"
            }}
          >
            Back to Landing
          </button>
        </motion.div>
      </div>
    </div>
  );
}