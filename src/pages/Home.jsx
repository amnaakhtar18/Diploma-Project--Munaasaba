import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { motion } from "framer-motion";
import { auth, db } from "../firebase";

export default function Home() {
  const navigate = useNavigate();

  const [eventType, setEventType] = useState("wedding");
  const [budgetLevel, setBudgetLevel] = useState("standard");
  const [guests, setGuests] = useState(50);
  const [location, setLocation] = useState("muscat");
  const [catering, setCatering] = useState(9);
  const [photography, setPhotography] = useState(300);
  const [decoration, setDecoration] = useState(350);
  const [result, setResult] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const user = auth.currentUser;

  const marketPrices = {
    wedding: {
      basic: {
        venue: 500,
        cateringPerPerson: 5,
        decoration: 150,
        photography: 170
      },
      standard: {
        venue: 900,
        cateringPerPerson: 9,
        decoration: 350,
        photography: 300
      },
      premium: {
        venue: 2400,
        cateringPerPerson: 14,
        decoration: 800,
        photography: 600
      }
    },
    graduation: {
      basic: {
        venue: 250,
        cateringPerPerson: 4,
        decoration: 100,
        photography: 120
      },
      standard: {
        venue: 450,
        cateringPerPerson: 6,
        decoration: 180,
        photography: 240
      },
      premium: {
        venue: 800,
        cateringPerPerson: 9,
        decoration: 350,
        photography: 350
      }
    },
    party: {
      basic: {
        venue: 150,
        cateringPerPerson: 3.5,
        decoration: 80,
        photography: 80
      },
      standard: {
        venue: 300,
        cateringPerPerson: 5,
        decoration: 130,
        photography: 170
      },
      premium: {
        venue: 550,
        cateringPerPerson: 7,
        decoration: 250,
        photography: 270
      }
    }
  };

  const locationMultipliers = {
    muscat: 1,
    sohar: 0.9,
    salalah: 0.95,
    nizwa: 0.85
  };

  useEffect(() => {
    const selectedPrices = marketPrices[eventType][budgetLevel];

    setCatering(selectedPrices.cateringPerPerson);
    setPhotography(selectedPrices.photography);
    setDecoration(selectedPrices.decoration);
    setResult(null);
    setMessage("");
  }, [eventType, budgetLevel]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const calculateEstimate = async () => {
    setMessage("");

    const guestCount = Number(guests);
    const cateringCost = Number(catering);
    const photographyCost = Number(photography);
    const decorationCost = Number(decoration);

    if (
      !guestCount ||
      guestCount <= 0 ||
      cateringCost < 0 ||
      photographyCost < 0 ||
      decorationCost < 0
    ) {
      setMessage("Please enter valid numbers before calculating.");
      return;
    }

    const selectedPrices = marketPrices[eventType][budgetLevel];
    const baseCost = selectedPrices.venue;
    const locationMultiplier = locationMultipliers[location];

    const cateringTotal = guestCount * cateringCost;
    const subtotal = baseCost + cateringTotal + photographyCost + decorationCost;
    const totalCost = subtotal * locationMultiplier;
    const locationAdjustment = totalCost - subtotal;

    const savingTips = [];

    if (budgetLevel === "premium") {
      savingTips.push(
        "You selected a premium budget level. You can reduce the cost by switching to a standard package."
      );
    }

    if (cateringCost > selectedPrices.cateringPerPerson) {
      savingTips.push(
        "Your catering cost is above the selected market estimate. Compare catering vendors before booking."
      );
    }

    if (photographyCost > selectedPrices.photography) {
      savingTips.push(
        "Photography cost is higher than the selected package estimate. A standard photography package may reduce the budget."
      );
    }

    if (decorationCost > selectedPrices.decoration) {
      savingTips.push(
        "Decoration cost is above the selected market estimate. Choosing a simpler decoration setup may help you save money."
      );
    }

    if (savingTips.length === 0) {
      savingTips.push(
        "Your budget is aligned with the selected market-based price level. You can still compare vendors to find better offers."
      );
    }

    const finalResult = {
      eventType,
      budgetLevel,
      guests: guestCount,
      location,
      catering: cateringCost,
      photography: photographyCost,
      decoration: decorationCost,
      baseCost,
      cateringTotal,
      subtotal,
      locationMultiplier,
      locationAdjustment,
      totalCost,
      savingTips
    };

    setResult(finalResult);
    localStorage.setItem("latestInvoice", JSON.stringify(finalResult));

    try {
      setSaving(true);

      await addDoc(collection(db, "calculations"), {
        userId: user?.uid || "",
        userEmail: user?.email || "",
        userName: user?.displayName || "",
        eventType,
        budgetLevel,
        guests: guestCount,
        location,
        catering: cateringCost,
        photography: photographyCost,
        decoration: decorationCost,
        baseCost,
        cateringTotal,
        subtotal,
        locationMultiplier,
        locationAdjustment,
        totalCost,
        savingTips,
        createdAt: serverTimestamp()
      });

      setMessage("Calculation saved successfully.");
    } catch (err) {
      setMessage("The estimate was calculated, but saving failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(to bottom, rgba(15, 23, 42, 0.45), rgba(15, 23, 42, 0.72)), url(https://images.unsplash.com/photo-1753298208570-a8df5e6dac99?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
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
            <p
              style={{
                margin: "0 0 6px",
                fontSize: "14px",
                fontWeight: "900",
                letterSpacing: "1.6px",
                textTransform: "uppercase",
                color: "#764ba2"
              }}
            >
              Munaasaba
            </p>

            <h2
              style={{
                margin: 0,
                color: "#1f2937",
                fontSize: "26px",
                fontWeight: "950"
              }}
            >
              Welcome, {user?.displayName || "Customer"}
            </h2>
          </div>

          <button
            onClick={handleLogout}
            style={{
              padding: "13px 28px",
              borderRadius: "14px",
              border: "none",
              background: "linear-gradient(135deg, #ef4444, #be123c)",
              color: "white",
              fontSize: "16px",
              fontWeight: "900",
              cursor: "pointer",
              boxShadow: "0 14px 28px rgba(190,18,60,0.28)",
              fontFamily:
                "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
            }}
          >
            Logout
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: "24px",
            padding: "24px"
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{
              padding: "36px",
              borderRadius: "30px",
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.98), rgba(248,250,252,0.92))",
              border: "1px solid rgba(226,232,240,0.9)",
              boxShadow: "0 18px 50px rgba(15,23,42,0.08)"
            }}
          >
            <p
              style={{
                margin: "0 0 14px",
                fontSize: "14px",
                fontWeight: "900",
                letterSpacing: "1.6px",
                textTransform: "uppercase",
                color: "#764ba2"
              }}
            >
              Budget Calculator
            </p>

            <h1
              style={{
                fontSize: "48px",
                lineHeight: "1.08",
                fontWeight: "950",
                margin: "0 0 16px",
                color: "#1f2937",
                letterSpacing: "-1.5px"
              }}
            >
              Plan Your Event Budget Smarter
            </h1>

            <p
              style={{
                fontSize: "18px",
                color: "#64748b",
                lineHeight: "1.7",
                margin: "0 0 32px"
              }}
            >
              Enter your event details and get a market-based cost estimate with
              a clear budget breakdown and saving suggestions.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "20px"
              }}
            >
              <div>
                <label style={labelStyle}>Event Type</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  style={inputStyle}
                >
                  <option value="wedding">Wedding</option>
                  <option value="graduation">Graduation</option>
                  <option value="party">Party</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>Budget Level</label>
                <select
                  value={budgetLevel}
                  onChange={(e) => setBudgetLevel(e.target.value)}
                  style={inputStyle}
                >
                  <option value="basic">Basic</option>
                  <option value="standard">Standard</option>
                  <option value="premium">Premium</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>Number of Guests</label>
                <input
                  type="number"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  style={inputStyle}
                >
                  <option value="muscat">Muscat</option>
                  <option value="sohar">Sohar</option>
                  <option value="salalah">Salalah</option>
                  <option value="nizwa">Nizwa</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>Catering Per Person</label>
                <input
                  type="number"
                  value={catering}
                  onChange={(e) => setCatering(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Photography Cost</label>
                <input
                  type="number"
                  value={photography}
                  onChange={(e) => setPhotography(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Decoration Cost</label>
                <input
                  type="number"
                  value={decoration}
                  onChange={(e) => setDecoration(e.target.value)}
                  style={inputStyle}
                />
              </div>
            </div>

            <p
              style={{
                marginTop: "18px",
                fontSize: "14px",
                lineHeight: "1.7",
                color: "#64748b",
                fontWeight: "700"
              }}
            >
              Prices are pre-filled using estimated market-based event packages
              for Oman. You can still edit the service costs manually.
            </p>

            <motion.button
              whileHover={{ scale: saving ? 1 : 1.015 }}
              whileTap={{ scale: saving ? 1 : 0.98 }}
              onClick={calculateEstimate}
              disabled={saving}
              style={{
                width: "100%",
                padding: "18px",
                borderRadius: "18px",
                border: "none",
                background: saving
                  ? "linear-gradient(135deg, #64748b, #475569)"
                  : "linear-gradient(135deg, #667eea, #764ba2)",
                color: "white",
                fontSize: "20px",
                fontWeight: "950",
                cursor: saving ? "not-allowed" : "pointer",
                boxShadow: "0 16px 34px rgba(102,126,234,0.35)",
                marginTop: "22px",
                fontFamily:
                  "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
              }}
            >
              {saving ? "Saving Estimate..." : "Calculate Estimate"}
            </motion.button>

            {message && (
              <p
                style={{
                  marginTop: "18px",
                  textAlign: "center",
                  fontWeight: "900",
                  color: message.includes("successfully")
                    ? "#16a34a"
                    : "#dc2626"
                }}
              >
                {message}
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            style={{
              borderRadius: "30px",
              overflow: "hidden",
              minHeight: "100%",
              background: "#111827",
              position: "relative",
              boxShadow: "0 22px 60px rgba(15,23,42,0.22)"
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1753298208570-a8df5e6dac99?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            />

            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(15,23,42,0.18), rgba(15,23,42,0.82))"
              }}
            />

            <div
              style={{
                position: "relative",
                zIndex: 2,
                height: "100%",
                minHeight: "610px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: "34px",
                color: "white"
              }}
            >
              {!result && (
                <div
                  style={{
                    padding: "28px",
                    borderRadius: "26px",
                    background: "rgba(0,0,0,0.28)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    boxShadow: "0 25px 70px rgba(0,0,0,0.25)"
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 12px",
                      fontSize: "14px",
                      fontWeight: "900",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.75)"
                    }}
                  >
                    Estimate Preview
                  </p>

                  <h2
                    style={{
                      margin: "0 0 14px",
                      fontSize: "36px",
                      fontWeight: "950",
                      lineHeight: "1.15"
                    }}
                  >
                    Your smart budget result will appear here
                  </h2>

                  <p
                    style={{
                      margin: 0,
                      fontSize: "16px",
                      lineHeight: "1.8",
                      color: "rgba(255,255,255,0.86)"
                    }}
                  >
                    Select your event type, choose a budget level, calculate the
                    estimate, and review the total cost, budget split, and saving
                    tips.
                  </p>
                </div>
              )}

              {result && (
                <div
                  style={{
                    padding: "28px",
                    borderRadius: "26px",
                    background: "rgba(0,0,0,0.32)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    border: "1px solid rgba(255,255,255,0.24)",
                    boxShadow: "0 25px 70px rgba(0,0,0,0.3)"
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 8px",
                      fontSize: "14px",
                      fontWeight: "900",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.75)"
                    }}
                  >
                    Estimated Total Cost
                  </p>

                  <h2
                    style={{
                      margin: "0 0 10px",
                      fontSize: "46px",
                      fontWeight: "950",
                      letterSpacing: "-1px"
                    }}
                  >
                    {result.totalCost.toFixed(2)} OMR
                  </h2>

                  <p
                    style={{
                      margin: "0 0 24px",
                      fontSize: "14px",
                      fontWeight: "800",
                      color: "rgba(255,255,255,0.78)",
                      textTransform: "capitalize"
                    }}
                  >
                    {result.eventType} · {result.budgetLevel} package ·{" "}
                    {result.location}
                  </p>

                  <BreakdownBar
                    label="Venue / Base Cost"
                    value={result.baseCost}
                    total={result.subtotal}
                  />

                  <BreakdownBar
                    label="Catering"
                    value={result.cateringTotal}
                    total={result.subtotal}
                  />

                  <BreakdownBar
                    label="Photography"
                    value={result.photography}
                    total={result.subtotal}
                  />

                  <BreakdownBar
                    label="Decoration"
                    value={result.decoration}
                    total={result.subtotal}
                  />

                  {result.locationMultiplier !== 1 && (
                    <BreakdownBar
                      label={`Location Adjustment (${result.locationMultiplier}x)`}
                      value={result.locationAdjustment}
                      total={result.subtotal}
                    />
                  )}

                  <div
                    style={{
                      marginTop: "24px",
                      padding: "20px",
                      borderRadius: "20px",
                      background: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.18)"
                    }}
                  >
                    <h3
                      style={{
                        margin: "0 0 12px",
                        fontSize: "20px",
                        fontWeight: "950"
                      }}
                    >
                      Smart Saving Suggestions
                    </h3>

                    {result.savingTips.map((tip, i) => (
                      <p
                        key={i}
                        style={{
                          margin: "10px 0",
                          fontSize: "15px",
                          lineHeight: "1.7",
                          color: "rgba(255,255,255,0.88)"
                        }}
                      >
                        {tip}
                      </p>
                    ))}
                  </div>

                  <button
                    onClick={() => navigate("/invoice")}
                    style={{
                      marginTop: "24px",
                      width: "100%",
                      padding: "15px",
                      borderRadius: "16px",
                      border: "1px solid rgba(255,255,255,0.25)",
                      background: "linear-gradient(135deg, #667eea, #764ba2)",
                      color: "white",
                      fontSize: "17px",
                      fontWeight: "950",
                      cursor: "pointer",
                      backdropFilter: "blur(8px)",
                      fontFamily:
                        "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
                    }}
                  >
                    View Invoice
                  </button>

                  <button
                    onClick={() => navigate("/dashboard")}
                    style={{
                      marginTop: "14px",
                      width: "100%",
                      padding: "15px",
                      borderRadius: "16px",
                      border: "1px solid rgba(255,255,255,0.25)",
                      background: "rgba(255,255,255,0.16)",
                      color: "white",
                      fontSize: "17px",
                      fontWeight: "950",
                      cursor: "pointer",
                      backdropFilter: "blur(8px)",
                      fontFamily:
                        "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
                    }}
                  >
                    View Dashboard
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function BreakdownBar({ label, value, total }) {
  const numericValue = Number(value || 0);
  const absoluteValue = Math.abs(numericValue);
  const percentage = total > 0 ? Math.min((absoluteValue / total) * 100, 100) : 0;

  return (
    <div style={{ marginBottom: "17px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "8px",
          fontSize: "14px",
          fontWeight: "900",
          color: "rgba(255,255,255,0.88)",
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
        }}
      >
        <span>{label}</span>
        <span>
          {numericValue < 0 ? "-" : ""}
          {absoluteValue.toFixed(2)} OMR
        </span>
      </div>

      <div
        style={{
          height: "10px",
          borderRadius: "999px",
          background: "rgba(255,255,255,0.18)",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${percentage}%`,
            borderRadius: "999px",
            background: "linear-gradient(135deg, #a5b4fc, #c4b5fd)"
          }}
        />
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block",
  marginBottom: "9px",
  fontSize: "15px",
  fontWeight: "900",
  color: "#334155",
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
};

const inputStyle = {
  width: "100%",
  padding: "16px",
  borderRadius: "16px",
  border: "1px solid #dbe3ef",
  fontSize: "16px",
  outline: "none",
  boxSizing: "border-box",
  background: "#ffffff",
  color: "#111827",
  boxShadow: "0 8px 20px rgba(15,23,42,0.04)",
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
};