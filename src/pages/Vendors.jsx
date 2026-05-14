import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Vendors() {
  const navigate = useNavigate();

  const [selectedService, setSelectedService] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [budget, setBudget] = useState("standard");

  const vendors = [
    {
      name: "Royal Taste Catering",
      service: "Catering",
      location: "Muscat",
      price: 6.5,
      unit: "per person",
      rating: 4.8,
      package: "Premium Buffet",
      description: "High-quality catering service suitable for weddings and large events."
    },
    {
      name: "Golden Plate Events",
      service: "Catering",
      location: "Sohar",
      price: 4.8,
      unit: "per person",
      rating: 4.4,
      package: "Standard Menu",
      description: "Affordable catering package with balanced menu options."
    },
    {
      name: "Elegant Decor Oman",
      service: "Decoration",
      location: "Muscat",
      price: 320,
      unit: "package",
      rating: 4.7,
      package: "Luxury Decoration",
      description: "Elegant floral and table decoration for weddings and celebrations."
    },
    {
      name: "Simple Touch Decor",
      service: "Decoration",
      location: "Nizwa",
      price: 180,
      unit: "package",
      rating: 4.2,
      package: "Basic Decoration",
      description: "Budget-friendly decoration for small and medium events."
    },
    {
      name: "Capture Moments Studio",
      service: "Photography",
      location: "Muscat",
      price: 350,
      unit: "package",
      rating: 4.9,
      package: "Full Event Coverage",
      description: "Professional event photography with edited digital photos."
    },
    {
      name: "Bright Lens Media",
      service: "Photography",
      location: "Salalah",
      price: 240,
      unit: "package",
      rating: 4.5,
      package: "Standard Coverage",
      description: "Good photography package for graduation parties and private events."
    },
    {
      name: "Majestic Hall",
      service: "Venue",
      location: "Muscat",
      price: 900,
      unit: "booking",
      rating: 4.6,
      package: "Wedding Hall",
      description: "Large venue suitable for weddings and formal celebrations."
    },
    {
      name: "Al Noor Event Space",
      service: "Venue",
      location: "Sohar",
      price: 520,
      unit: "booking",
      rating: 4.3,
      package: "Medium Event Hall",
      description: "Affordable venue for graduations, parties, and family gatherings."
    }
  ];

  const filteredVendors = useMemo(() => {
    return vendors
      .filter((vendor) => {
        const serviceMatch =
          selectedService === "all" || vendor.service === selectedService;

        const locationMatch =
          selectedLocation === "all" || vendor.location === selectedLocation;

        return serviceMatch && locationMatch;
      })
      .sort((a, b) => {
        if (budget === "basic") {
          return a.price - b.price;
        }

        if (budget === "premium") {
          return b.rating - a.rating;
        }

        const scoreA = a.rating / a.price;
        const scoreB = b.rating / b.price;
        return scoreB - scoreA;
      });
  }, [selectedService, selectedLocation, budget]);

  const bestVendor = filteredVendors[0];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(to bottom, rgba(15, 23, 42, 0.5), rgba(15, 23, 42, 0.78)), url(https://images.unsplash.com/photo-1769230361493-f1f365a99878?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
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
              Vendors Comparison
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap"
            }}
          >
            <button onClick={() => navigate("/dashboard")} style={secondaryButtonStyle}>
              Back to Dashboard
            </button>

            <button onClick={() => navigate("/home")} style={primaryButtonStyle}>
              Calculator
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
            <p style={smallTitle}>Compare Better Options</p>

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
              Find the Best Vendors for Your Event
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
              Compare catering, decoration, photography, and venue providers by
              price, rating, location, and package type to choose the best value.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "18px",
              marginBottom: "24px"
            }}
          >
            <div style={filterCardStyle}>
              <label style={labelStyle}>Service Type</label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                style={inputStyle}
              >
                <option value="all">All Services</option>
                <option value="Catering">Catering</option>
                <option value="Decoration">Decoration</option>
                <option value="Photography">Photography</option>
                <option value="Venue">Venue</option>
              </select>
            </div>

            <div style={filterCardStyle}>
              <label style={labelStyle}>Location</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                style={inputStyle}
              >
                <option value="all">All Locations</option>
                <option value="Muscat">Muscat</option>
                <option value="Sohar">Sohar</option>
                <option value="Salalah">Salalah</option>
                <option value="Nizwa">Nizwa</option>
              </select>
            </div>

            <div style={filterCardStyle}>
              <label style={labelStyle}>Recommendation Mode</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                style={inputStyle}
              >
                <option value="standard">Best Value</option>
                <option value="basic">Lowest Price</option>
                <option value="premium">Highest Rating</option>
              </select>
            </div>
          </div>

          {bestVendor && (
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{
                padding: "28px",
                borderRadius: "30px",
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                color: "white",
                boxShadow: "0 18px 42px rgba(102,126,234,0.3)",
                marginBottom: "24px"
              }}
            >
              <p
                style={{
                  margin: "0 0 10px",
                  fontSize: "14px",
                  fontWeight: "900",
                  letterSpacing: "1.6px",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.78)"
                }}
              >
                Recommended Vendor
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "22px",
                  flexWrap: "wrap"
                }}
              >
                <div>
                  <h2
                    style={{
                      margin: "0 0 10px",
                      fontSize: "34px",
                      fontWeight: "950",
                      letterSpacing: "-1px"
                    }}
                  >
                    {bestVendor.name}
                  </h2>

                  <p
                    style={{
                      margin: 0,
                      fontSize: "16px",
                      lineHeight: "1.7",
                      color: "rgba(255,255,255,0.88)",
                      maxWidth: "680px"
                    }}
                  >
                    {bestVendor.description}
                  </p>
                </div>

                <div
                  style={{
                    padding: "18px 22px",
                    borderRadius: "22px",
                    background: "rgba(255,255,255,0.14)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    textAlign: "right"
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 6px",
                      fontSize: "14px",
                      fontWeight: "800",
                      color: "rgba(255,255,255,0.75)"
                    }}
                  >
                    Starting Price
                  </p>

                  <h3
                    style={{
                      margin: 0,
                      fontSize: "28px",
                      fontWeight: "950"
                    }}
                  >
                    {bestVendor.price} OMR
                  </h3>

                  <p
                    style={{
                      margin: "6px 0 0",
                      fontSize: "13px",
                      fontWeight: "700",
                      color: "rgba(255,255,255,0.75)"
                    }}
                  >
                    {bestVendor.unit}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "20px"
            }}
          >
            {filteredVendors.map((vendor, index) => (
              <motion.div
                key={`${vendor.name}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                style={vendorCardStyle}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "16px",
                    marginBottom: "18px"
                  }}
                >
                  <div>
                    <p
                      style={{
                        margin: "0 0 8px",
                        fontSize: "13px",
                        fontWeight: "900",
                        letterSpacing: "1.4px",
                        textTransform: "uppercase",
                        color: "#764ba2"
                      }}
                    >
                      {vendor.service}
                    </p>

                    <h3
                      style={{
                        margin: 0,
                        fontSize: "24px",
                        fontWeight: "950",
                        color: "#1f2937",
                        letterSpacing: "-0.5px"
                      }}
                    >
                      {vendor.name}
                    </h3>
                  </div>

                  <div
                    style={{
                      padding: "10px 14px",
                      borderRadius: "16px",
                      background: "#f8fafc",
                      border: "1px solid #e5e7eb",
                      textAlign: "center"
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
                      {vendor.rating}
                    </p>

                    <p
                      style={{
                        margin: "2px 0 0",
                        fontSize: "12px",
                        fontWeight: "800",
                        color: "#64748b"
                      }}
                    >
                      rating
                    </p>
                  </div>
                </div>

                <p
                  style={{
                    margin: "0 0 18px",
                    fontSize: "15px",
                    lineHeight: "1.7",
                    color: "#64748b",
                    fontWeight: "650"
                  }}
                >
                  {vendor.description}
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: "12px"
                  }}
                >
                  <InfoBox title="Price" value={`${vendor.price} OMR`} />
                  <InfoBox title="Location" value={vendor.location} />
                  <InfoBox title="Package" value={vendor.package} />
                </div>

                <div
                  style={{
                    marginTop: "18px",
                    padding: "14px",
                    borderRadius: "18px",
                    background:
                      vendor.name === bestVendor?.name
                        ? "rgba(102,126,234,0.12)"
                        : "#f8fafc",
                    border:
                      vendor.name === bestVendor?.name
                        ? "1px solid rgba(102,126,234,0.35)"
                        : "1px solid #e5e7eb"
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color:
                        vendor.name === bestVendor?.name
                          ? "#4f46e5"
                          : "#64748b",
                      fontWeight: "850"
                    }}
                  >
                    {vendor.name === bestVendor?.name
                      ? "Best recommendation based on your selected comparison mode."
                      : "Compare this vendor with other options before booking."}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredVendors.length === 0 && (
            <div style={emptyCardStyle}>
              <h3 style={emptyTitleStyle}>No vendors found.</h3>
              <p style={mutedTextStyle}>
                Try changing the service type or location filter.
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function InfoBox({ title, value }) {
  return (
    <div
      style={{
        padding: "14px",
        borderRadius: "16px",
        background: "#f8fafc",
        border: "1px solid #e5e7eb"
      }}
    >
      <p
        style={{
          margin: "0 0 6px",
          fontSize: "12px",
          fontWeight: "900",
          color: "#64748b",
          textTransform: "uppercase",
          letterSpacing: "0.8px"
        }}
      >
        {title}
      </p>

      <p
        style={{
          margin: 0,
          fontSize: "14px",
          fontWeight: "950",
          color: "#1f2937"
        }}
      >
        {value}
      </p>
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

const filterCardStyle = {
  padding: "20px",
  borderRadius: "24px",
  background:
    "linear-gradient(145deg, rgba(255,255,255,0.98), rgba(248,250,252,0.92))",
  border: "1px solid rgba(226,232,240,0.9)",
  boxShadow: "0 12px 30px rgba(15,23,42,0.06)"
};

const labelStyle = {
  display: "block",
  marginBottom: "9px",
  fontSize: "14px",
  fontWeight: "900",
  color: "#334155"
};

const inputStyle = {
  width: "100%",
  padding: "15px",
  borderRadius: "16px",
  border: "1px solid #dbe3ef",
  fontSize: "15px",
  outline: "none",
  boxSizing: "border-box",
  background: "#ffffff",
  color: "#111827",
  boxShadow: "0 8px 20px rgba(15,23,42,0.04)",
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
};

const vendorCardStyle = {
  padding: "26px",
  borderRadius: "30px",
  background:
    "linear-gradient(145deg, rgba(255,255,255,0.98), rgba(248,250,252,0.92))",
  border: "1px solid rgba(226,232,240,0.9)",
  boxShadow: "0 18px 50px rgba(15,23,42,0.08)"
};

const primaryButtonStyle = {
  padding: "13px 28px",
  borderRadius: "14px",
  border: "none",
  background: "linear-gradient(135deg, #667eea, #764ba2)",
  color: "white",
  fontSize: "16px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 14px 28px rgba(102,126,234,0.28)",
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
};

const secondaryButtonStyle = {
  padding: "13px 28px",
  borderRadius: "14px",
  border: "1px solid rgba(102,126,234,0.25)",
  background: "rgba(255,255,255,0.72)",
  color: "#4f46e5",
  fontSize: "16px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 14px 28px rgba(15,23,42,0.08)",
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
};

const emptyCardStyle = {
  padding: "34px",
  borderRadius: "28px",
  background: "rgba(255,255,255,0.88)",
  border: "1px solid rgba(226,232,240,0.9)",
  boxShadow: "0 18px 50px rgba(15,23,42,0.08)",
  marginTop: "24px"
};

const emptyTitleStyle = {
  margin: 0,
  fontSize: "22px",
  fontWeight: "900",
  color: "#1f2937"
};

const mutedTextStyle = {
  marginTop: "12px",
  fontSize: "16px",
  lineHeight: "1.7",
  color: "#64748b",
  fontWeight: "700"
};