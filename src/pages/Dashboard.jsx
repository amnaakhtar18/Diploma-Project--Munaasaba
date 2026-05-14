import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { motion } from "framer-motion";
import { auth, db } from "../firebase";

export default function Dashboard() {
  const navigate = useNavigate();

  const [calculations, setCalculations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/login");
        return;
      }

      setCurrentUser(user);
    });

    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (!currentUser) return;

    const fetchCalculations = async () => {
      try {
        setLoading(true);
        setMessage("");

        const q = query(
          collection(db, "calculations"),
          where("userId", "==", currentUser.uid)
        );

        const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        const sortedData = data.sort((a, b) => {
          const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(0);
          const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(0);
          return dateB - dateA;
        });

        setCalculations(sortedData);
      } catch (err) {
        setMessage("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchCalculations();
  }, [currentUser]);

  const stats = useMemo(() => {
    const totalEvents = calculations.length;

    const totalSpent = calculations.reduce(
      (sum, item) => sum + Number(item.totalCost || 0),
      0
    );

    const averageCost = totalEvents > 0 ? totalSpent / totalEvents : 0;

    const totalCatering = calculations.reduce(
      (sum, item) => sum + Number(item.cateringTotal || 0),
      0
    );

    const totalPhotography = calculations.reduce(
      (sum, item) => sum + Number(item.photography || 0),
      0
    );

    const totalDecoration = calculations.reduce(
      (sum, item) => sum + Number(item.decoration || 0),
      0
    );

    const totalBase = calculations.reduce(
      (sum, item) => sum + Number(item.baseCost || 0),
      0
    );

    return {
      totalEvents,
      totalSpent,
      averageCost,
      totalCatering,
      totalPhotography,
      totalDecoration,
      totalBase
    };
  }, [calculations]);

  const formatDate = (item) => {
    if (!item.createdAt?.toDate) {
      return "Recent";
    }

    return item.createdAt.toDate().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(to bottom, rgba(15, 23, 42, 0.5), rgba(15, 23, 42, 0.78)), url(https://images.unsplash.com/photo-1753298208570-a8df5e6dac99?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        padding: "36px",
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
        color: "#111827"
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          borderRadius: "34px",
          padding: "24px",
          background: "rgba(255, 255, 255, 0.86)",
          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",
          border: "1px solid rgba(255,255,255,0.6)",
          boxShadow: "0 30px 90px rgba(0, 0, 0, 0.35)",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 24px",
            borderBottom: "1px solid rgba(148,163,184,0.35)",
            gap: "20px",
            flexWrap: "wrap"
          }}
        >
          <div>
            <p style={smallTitle}>Munaasaba</p>

            <h2
              style={{
                margin: 0,
                color: "#1f2937",
                fontSize: "26px",
                fontWeight: "950"
              }}
            >
              Budget Dashboard
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap"
            }}
          >
            <button onClick={() => navigate("/home")} style={backButtonStyle}>
              Back to Calculator
            </button>

            <button onClick={() => navigate("/vendors")} style={vendorsButtonStyle}>
              Compare Vendors
            </button>
          </div>
        </div>

        <div style={{ padding: "24px" }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            style={{
              marginBottom: "28px"
            }}
          >
            <p style={smallTitle}>Dashboard Overview</p>

            <h1
              style={{
                fontSize: "48px",
                lineHeight: "1.08",
                fontWeight: "950",
                margin: "0 0 14px",
                color: "#1f2937",
                letterSpacing: "-1.5px"
              }}
            >
              Track Your Event Budget History
            </h1>

            <p
              style={{
                fontSize: "18px",
                color: "#64748b",
                lineHeight: "1.7",
                margin: 0,
                maxWidth: "760px"
              }}
            >
              Review your previous calculations, total spending, average event
              cost, and how your budget is distributed across services.
            </p>
          </motion.div>

          {loading && (
            <div style={emptyCardStyle}>
              <h3 style={emptyTitleStyle}>Loading dashboard data...</h3>
            </div>
          )}

          {!loading && message && (
            <div style={emptyCardStyle}>
              <h3 style={emptyTitleStyle}>{message}</h3>
            </div>
          )}

          {!loading && !message && (
            <>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "20px",
                  marginBottom: "24px"
                }}
              >
                <StatCard
                  title="Total Events"
                  value={stats.totalEvents}
                  subtitle="Saved calculations"
                />

                <StatCard
                  title="Total Spent"
                  value={`${stats.totalSpent.toFixed(2)} OMR`}
                  subtitle="Across all events"
                />

                <StatCard
                  title="Average Cost"
                  value={`${stats.averageCost.toFixed(2)} OMR`}
                  subtitle="Per event estimate"
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "0.95fr 1.05fr",
                  gap: "24px"
                }}
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  style={panelStyle}
                >
                  <p style={smallTitle}>Budget Distribution</p>

                  <h2 style={sectionTitleStyle}>Spending Breakdown</h2>

                  {stats.totalSpent === 0 ? (
                    <p style={mutedTextStyle}>
                      No budget data yet. Create your first estimate from the
                      calculator.
                    </p>
                  ) : (
                    <div style={{ marginTop: "24px" }}>
                      <BudgetBar
                        label="Base Cost"
                        value={stats.totalBase}
                        total={stats.totalSpent}
                      />

                      <BudgetBar
                        label="Catering"
                        value={stats.totalCatering}
                        total={stats.totalSpent}
                      />

                      <BudgetBar
                        label="Photography"
                        value={stats.totalPhotography}
                        total={stats.totalSpent}
                      />

                      <BudgetBar
                        label="Decoration"
                        value={stats.totalDecoration}
                        total={stats.totalSpent}
                      />
                    </div>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.15 }}
                  style={panelStyle}
                >
                  <p style={smallTitle}>Recent Calculations</p>

                  <h2 style={sectionTitleStyle}>Latest Event Estimates</h2>

                  {calculations.length === 0 ? (
                    <p style={mutedTextStyle}>
                      No calculations saved yet. Go back to the calculator and
                      create your first estimate.
                    </p>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "14px",
                        marginTop: "22px"
                      }}
                    >
                      {calculations.slice(0, 6).map((item) => (
                        <div key={item.id} style={calculationCardStyle}>
                          <div>
                            <p
                              style={{
                                margin: "0 0 6px",
                                fontSize: "16px",
                                fontWeight: "950",
                                color: "#1f2937",
                                textTransform: "capitalize"
                              }}
                            >
                              {item.eventType} in {item.location}
                            </p>

                            <p
                              style={{
                                margin: 0,
                                fontSize: "14px",
                                fontWeight: "700",
                                color: "#64748b"
                              }}
                            >
                              {item.guests} guests · {formatDate(item)}
                            </p>
                          </div>

                          <div style={{ textAlign: "right" }}>
                            <p
                              style={{
                                margin: 0,
                                fontSize: "18px",
                                fontWeight: "950",
                                color: "#16a34a"
                              }}
                            >
                              {Number(item.totalCost || 0).toFixed(2)} OMR
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({ title, value, subtitle }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      style={{
        padding: "26px",
        borderRadius: "26px",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        color: "white",
        boxShadow: "0 18px 42px rgba(102,126,234,0.28)"
      }}
    >
      <p
        style={{
          margin: "0 0 14px",
          fontSize: "15px",
          fontWeight: "900",
          color: "rgba(255,255,255,0.82)"
        }}
      >
        {title}
      </p>

      <h3
        style={{
          margin: 0,
          fontSize: "34px",
          fontWeight: "950",
          letterSpacing: "-1px"
        }}
      >
        {value}
      </h3>

      <p
        style={{
          margin: "12px 0 0",
          fontSize: "14px",
          color: "rgba(255,255,255,0.78)",
          fontWeight: "700"
        }}
      >
        {subtitle}
      </p>
    </motion.div>
  );
}

function BudgetBar({ label, value, total }) {
  const percentage = total > 0 ? Math.min((value / total) * 100, 100) : 0;

  return (
    <div style={{ marginBottom: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "9px",
          fontSize: "14px",
          fontWeight: "900",
          color: "#334155"
        }}
      >
        <span>{label}</span>
        <span>{value.toFixed(2)} OMR</span>
      </div>

      <div
        style={{
          height: "12px",
          borderRadius: "999px",
          background: "#e5e7eb",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${percentage}%`,
            borderRadius: "999px",
            background: "linear-gradient(135deg, #667eea, #764ba2)"
          }}
        />
      </div>
    </div>
  );
}

const smallTitle = {
  margin: "0 0 10px",
  fontSize: "14px",
  fontWeight: "900",
  letterSpacing: "1.6px",
  textTransform: "uppercase",
  color: "#764ba2"
};

const panelStyle = {
  padding: "30px",
  borderRadius: "30px",
  background:
    "linear-gradient(145deg, rgba(255,255,255,0.98), rgba(248,250,252,0.92))",
  border: "1px solid rgba(226,232,240,0.9)",
  boxShadow: "0 18px 50px rgba(15,23,42,0.08)"
};

const sectionTitleStyle = {
  margin: 0,
  fontSize: "30px",
  fontWeight: "950",
  color: "#1f2937",
  letterSpacing: "-0.8px"
};

const mutedTextStyle = {
  marginTop: "18px",
  fontSize: "16px",
  lineHeight: "1.7",
  color: "#64748b",
  fontWeight: "700"
};

const calculationCardStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "16px",
  padding: "18px",
  borderRadius: "20px",
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  boxShadow: "0 10px 26px rgba(15,23,42,0.05)"
};

const emptyCardStyle = {
  padding: "34px",
  borderRadius: "28px",
  background: "rgba(255,255,255,0.88)",
  border: "1px solid rgba(226,232,240,0.9)",
  boxShadow: "0 18px 50px rgba(15,23,42,0.08)"
};

const emptyTitleStyle = {
  margin: 0,
  fontSize: "22px",
  fontWeight: "900",
  color: "#1f2937"
};

const backButtonStyle = {
  padding: "13px 24px",
  borderRadius: "14px",
  border: "none",
  background: "linear-gradient(135deg, #667eea, #764ba2)",
  color: "white",
  fontSize: "15px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 14px 28px rgba(102,126,234,0.28)",
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
};

const vendorsButtonStyle = {
  padding: "13px 24px",
  borderRadius: "14px",
  border: "none",
  background: "linear-gradient(135deg, #16a34a, #22c55e)",
  color: "white",
  fontSize: "15px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 14px 28px rgba(34,197,94,0.25)",
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
};