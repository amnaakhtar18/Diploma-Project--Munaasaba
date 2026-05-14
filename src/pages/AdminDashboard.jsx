import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { motion } from "framer-motion";
import { auth, db } from "../firebase";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [calculations, setCalculations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate("/login");
        return;
      }

      if (user.email !== "admin@admin.com") {
        navigate("/home");
        return;
      }

      await fetchAllCalculations();
    });

    return () => unsubscribe();
  }, [navigate]);

  const fetchAllCalculations = async () => {
    try {
      setLoading(true);
      setMessage("");

      const snapshot = await getDocs(collection(db, "calculations"));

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
      setMessage("Unable to load admin dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const registeredAccounts = useMemo(() => {
    const usersMap = new Map();

    calculations.forEach((item) => {
      const key = item.userEmail || item.userId;

      if (!key) return;

      if (!usersMap.has(key)) {
        usersMap.set(key, {
          name: item.userName || "Unnamed User",
          email: item.userEmail || "No email available",
          userId: item.userId || "",
          totalCalculations: 0,
          totalSpent: 0,
          lastActivity: item.createdAt
        });
      }

      const userData = usersMap.get(key);

      userData.totalCalculations += 1;
      userData.totalSpent += Number(item.totalCost || 0);

      const currentDate = userData.lastActivity?.toDate
        ? userData.lastActivity.toDate()
        : new Date(0);

      const itemDate = item.createdAt?.toDate
        ? item.createdAt.toDate()
        : new Date(0);

      if (itemDate > currentDate) {
        userData.lastActivity = item.createdAt;
      }
    });

    return Array.from(usersMap.values()).sort(
      (a, b) => b.totalSpent - a.totalSpent
    );
  }, [calculations]);

  const stats = useMemo(() => {
    const totalCalculations = calculations.length;

    const totalSpent = calculations.reduce(
      (sum, item) => sum + Number(item.totalCost || 0),
      0
    );

    const averageCost =
      totalCalculations > 0 ? totalSpent / totalCalculations : 0;

    const uniqueUsers = registeredAccounts.length;

    const weddingCount = calculations.filter(
      (item) => item.eventType === "wedding"
    ).length;

    const graduationCount = calculations.filter(
      (item) => item.eventType === "graduation"
    ).length;

    const partyCount = calculations.filter(
      (item) => item.eventType === "party"
    ).length;

    const muscatCount = calculations.filter(
      (item) => item.location === "muscat"
    ).length;

    const soharCount = calculations.filter(
      (item) => item.location === "sohar"
    ).length;

    const salalahCount = calculations.filter(
      (item) => item.location === "salalah"
    ).length;

    const nizwaCount = calculations.filter(
      (item) => item.location === "nizwa"
    ).length;

    return {
      totalCalculations,
      totalSpent,
      averageCost,
      uniqueUsers,
      weddingCount,
      graduationCount,
      partyCount,
      muscatCount,
      soharCount,
      salalahCount,
      nizwaCount
    };
  }, [calculations, registeredAccounts]);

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

  const formatUserDate = (date) => {
    if (!date?.toDate) {
      return "Recent";
    }

    return date.toDate().toLocaleDateString("en-GB", {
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
          "linear-gradient(to bottom, rgba(15, 23, 42, 0.5), rgba(15, 23, 42, 0.78)), url(https://images.unsplash.com/photo-1676734628558-624737d3e094?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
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
            <p style={smallTitle}>Munaasaba Admin</p>

            <h2
              style={{
                margin: 0,
                color: "#1f2937",
                fontSize: "26px",
                fontWeight: "950"
              }}
            >
              Admin Dashboard
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap"
            }}
          >
            <button onClick={handleLogout} style={logoutButton}>
              Logout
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
            <p style={smallTitle}>Platform Overview</p>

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
              Monitor All Event Budget Activity
            </h1>

            <p
              style={{
                fontSize: "18px",
                color: "#64748b",
                lineHeight: "1.7",
                margin: 0,
                maxWidth: "780px"
              }}
            >
              View overall platform activity, registered account activity, total
              calculations, total spending, popular event types, and the latest
              saved estimates from all users.
            </p>
          </motion.div>

          {loading && (
            <div style={emptyCardStyle}>
              <h3 style={emptyTitleStyle}>Loading admin dashboard data...</h3>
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
                  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                  gap: "18px",
                  marginBottom: "24px"
                }}
              >
                <StatCard
                  title="Total Users"
                  value={stats.uniqueUsers}
                  subtitle="Accounts with activity"
                />

                <StatCard
                  title="Calculations"
                  value={stats.totalCalculations}
                  subtitle="Total saved estimates"
                />

                <StatCard
                  title="Total Value"
                  value={`${stats.totalSpent.toFixed(2)} OMR`}
                  subtitle="All estimated budgets"
                />

                <StatCard
                  title="Average Cost"
                  value={`${stats.averageCost.toFixed(2)} OMR`}
                  subtitle="Average event estimate"
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "0.9fr 1.1fr",
                  gap: "24px",
                  marginBottom: "24px"
                }}
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  style={panelStyle}
                >
                  <p style={smallTitle}>Event Analytics</p>

                  <h2 style={sectionTitleStyle}>Popular Event Types</h2>

                  <div style={{ marginTop: "24px" }}>
                    <AdminBar
                      label="Wedding"
                      value={stats.weddingCount}
                      total={stats.totalCalculations}
                    />

                    <AdminBar
                      label="Graduation"
                      value={stats.graduationCount}
                      total={stats.totalCalculations}
                    />

                    <AdminBar
                      label="Party"
                      value={stats.partyCount}
                      total={stats.totalCalculations}
                    />
                  </div>

                  <h2
                    style={{
                      ...sectionTitleStyle,
                      marginTop: "34px"
                    }}
                  >
                    Popular Locations
                  </h2>

                  <div style={{ marginTop: "24px" }}>
                    <AdminBar
                      label="Muscat"
                      value={stats.muscatCount}
                      total={stats.totalCalculations}
                    />

                    <AdminBar
                      label="Sohar"
                      value={stats.soharCount}
                      total={stats.totalCalculations}
                    />

                    <AdminBar
                      label="Salalah"
                      value={stats.salalahCount}
                      total={stats.totalCalculations}
                    />

                    <AdminBar
                      label="Nizwa"
                      value={stats.nizwaCount}
                      total={stats.totalCalculations}
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.15 }}
                  style={panelStyle}
                >
                  <p style={smallTitle}>Registered Accounts</p>

                  <h2 style={sectionTitleStyle}>User Accounts Activity</h2>

                  {registeredAccounts.length === 0 ? (
                    <p style={mutedTextStyle}>
                      No registered account activity found yet.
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
                      {registeredAccounts.slice(0, 8).map((account, index) => (
                        <div
                          key={`${account.email}-${index}`}
                          style={accountCardStyle}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "14px"
                            }}
                          >
                            <div style={avatarStyle}>
                              {(account.name || account.email || "U")
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <div>
                              <p
                                style={{
                                  margin: "0 0 5px",
                                  fontSize: "16px",
                                  fontWeight: "950",
                                  color: "#1f2937"
                                }}
                              >
                                {account.name}
                              </p>

                              <p
                                style={{
                                  margin: 0,
                                  fontSize: "14px",
                                  fontWeight: "700",
                                  color: "#64748b"
                                }}
                              >
                                {account.email}
                              </p>
                            </div>
                          </div>

                          <div style={{ textAlign: "right" }}>
                            <p
                              style={{
                                margin: "0 0 5px",
                                fontSize: "16px",
                                fontWeight: "950",
                                color: "#16a34a"
                              }}
                            >
                              {account.totalSpent.toFixed(2)} OMR
                            </p>

                            <p
                              style={{
                                margin: 0,
                                fontSize: "13px",
                                fontWeight: "800",
                                color: "#64748b"
                              }}
                            >
                              {account.totalCalculations} estimates ·{" "}
                              {formatUserDate(account.lastActivity)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                style={panelStyle}
              >
                <p style={smallTitle}>All Users Activity</p>

                <h2 style={sectionTitleStyle}>Latest Platform Estimates</h2>

                {calculations.length === 0 ? (
                  <p style={mutedTextStyle}>No calculations saved yet.</p>
                ) : (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                      gap: "14px",
                      marginTop: "22px"
                    }}
                  >
                    {calculations.slice(0, 10).map((item) => (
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
                            {item.userName || item.userEmail || "Unknown User"} ·{" "}
                            {item.guests} guests · {formatDate(item)}
                          </p>
                        </div>

                        <div
                          style={{
                            textAlign: "right"
                          }}
                        >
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
        padding: "24px",
        borderRadius: "26px",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        color: "white",
        boxShadow: "0 18px 42px rgba(102,126,234,0.28)"
      }}
    >
      <p
        style={{
          margin: "0 0 14px",
          fontSize: "14px",
          fontWeight: "900",
          color: "rgba(255,255,255,0.82)"
        }}
      >
        {title}
      </p>

      <h3
        style={{
          margin: 0,
          fontSize: "30px",
          fontWeight: "950",
          letterSpacing: "-1px"
        }}
      >
        {value}
      </h3>

      <p
        style={{
          margin: "12px 0 0",
          fontSize: "13px",
          color: "rgba(255,255,255,0.78)",
          fontWeight: "700"
        }}
      >
        {subtitle}
      </p>
    </motion.div>
  );
}

function AdminBar({ label, value, total }) {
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
        <span>{value}</span>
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

const accountCardStyle = {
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

const avatarStyle = {
  width: "46px",
  height: "46px",
  borderRadius: "16px",
  background: "linear-gradient(135deg, #667eea, #764ba2)",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "18px",
  fontWeight: "950",
  boxShadow: "0 10px 22px rgba(102,126,234,0.25)"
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

const logoutButton = {
  padding: "13px 24px",
  borderRadius: "14px",
  border: "none",
  background: "linear-gradient(135deg, #ef4444, #be123c)",
  color: "white",
  fontSize: "15px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 14px 28px rgba(190,18,60,0.28)",
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
};