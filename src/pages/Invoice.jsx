import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";
import { auth } from "../firebase";

export default function Invoice() {
  const navigate = useNavigate();
  const [invoiceData, setInvoiceData] = useState(null);

  useEffect(() => {
    const savedInvoice = localStorage.getItem("latestInvoice");

    if (savedInvoice) {
      setInvoiceData(JSON.parse(savedInvoice));
    }
  }, []);

  const invoiceInfo = useMemo(() => {
    const now = new Date();

    const invoiceDate = now.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    const invoiceTime = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit"
    });

    const validUntil = new Date(now);
    validUntil.setDate(validUntil.getDate() + 1);

    const validUntilDate = validUntil.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    const invoiceNumber = `INV-${now.getFullYear()}${String(
      now.getMonth() + 1
    ).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${String(
      now.getHours()
    ).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;

    return {
      invoiceDate,
      invoiceTime,
      validUntilDate,
      invoiceNumber
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (!invoiceData) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundImage:
            "linear-gradient(to bottom, rgba(15, 23, 42, 0.55), rgba(15, 23, 42, 0.8)), url(https://images.unsplash.com/photo-1753298208570-a8df5e6dac99?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "36px",
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "620px",
            padding: "34px",
            borderRadius: "28px",
            background: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(20px)",
            textAlign: "center",
            boxShadow: "0 30px 90px rgba(0,0,0,0.35)"
          }}
        >
          <h2
            style={{
              margin: "0 0 14px",
              fontSize: "30px",
              fontWeight: "950",
              color: "#1f2937"
            }}
          >
            No Invoice Found
          </h2>

          <p
            style={{
              margin: "0 0 24px",
              fontSize: "16px",
              color: "#64748b",
              lineHeight: "1.7",
              fontWeight: "700"
            }}
          >
            Please calculate an event estimate first, then generate the invoice.
          </p>

          <button onClick={() => navigate("/home")} style={primaryButton}>
            Back to Calculator
          </button>
        </div>
      </div>
    );
  }

  const locationAdjustment = Number(invoiceData.locationAdjustment || 0);

  return (
    <div
      className="invoice-page"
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
        className="invoice-wrapper"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          maxWidth: "980px",
          margin: "0 auto",
          borderRadius: "34px",
          padding: "24px",
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",
          border: "1px solid rgba(255,255,255,0.6)",
          boxShadow: "0 30px 90px rgba(0,0,0,0.35)"
        }}
      >
        <div
          className="invoice-actions"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "22px",
            gap: "14px",
            flexWrap: "wrap"
          }}
        >
          <button onClick={() => navigate("/home")} style={secondaryButton}>
            Back to Calculator
          </button>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap"
            }}
          >
            <button onClick={() => navigate("/dashboard")} style={secondaryButton}>
              Dashboard
            </button>

            <button onClick={handlePrint} style={primaryButton}>
              Print Invoice
            </button>
          </div>
        </div>

        <div
          id="invoice-content"
          style={{
            background: "white",
            borderRadius: "30px",
            overflow: "hidden",
            border: "1px solid #e5e7eb",
            boxShadow: "0 18px 50px rgba(15,23,42,0.08)"
          }}
        >
          <div
            className="invoice-header"
            style={{
              padding: "34px",
              background:
                "linear-gradient(135deg, rgba(102,126,234,0.12), rgba(118,75,162,0.12))",
              borderBottom: "1px solid #e5e7eb",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "18px"
              }}
            >
              <img
                className="invoice-logo"
                src={logo}
                alt="Munaasaba Logo"
                style={{
                  width: "86px",
                  height: "86px",
                  objectFit: "contain",
                  borderRadius: "18px",
                  background: "white",
                  padding: "8px",
                  border: "1px solid #e5e7eb"
                }}
              />

              <div>
                <p style={smallTitle}>Munaasaba Platform</p>

                <h1
                  style={{
                    margin: 0,
                    fontSize: "34px",
                    fontWeight: "950",
                    color: "#1f2937",
                    letterSpacing: "-1px"
                  }}
                >
                  Event Budget Invoice
                </h1>
              </div>
            </div>

            <div
              style={{
                textAlign: "right"
              }}
            >
              <p
                style={{
                  margin: "0 0 8px",
                  fontSize: "14px",
                  fontWeight: "900",
                  color: "#64748b"
                }}
              >
                Invoice No.
              </p>

              <h3
                style={{
                  margin: 0,
                  fontSize: "20px",
                  fontWeight: "950",
                  color: "#4f46e5"
                }}
              >
                {invoiceInfo.invoiceNumber}
              </h3>
            </div>
          </div>

          <div
            className="invoice-body"
            style={{
              padding: "34px"
            }}
          >
            <div
              className="invoice-info-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                gap: "16px",
                marginBottom: "30px"
              }}
            >
              <InfoBox title="Invoice Date" value={invoiceInfo.invoiceDate} />
              <InfoBox title="Invoice Time" value={invoiceInfo.invoiceTime} />
              <InfoBox title="Valid Until" value={invoiceInfo.validUntilDate} />
              <InfoBox title="Currency" value="OMR" />
            </div>

            <div
              className="invoice-details-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                marginBottom: "30px"
              }}
            >
              <div style={sectionBox}>
                <p style={smallTitle}>Customer Details</p>

                <h3 style={boxTitle}>
                  {auth.currentUser?.displayName || "Customer"}
                </h3>

                <p style={mutedText}>
                  {auth.currentUser?.email || "No email available"}
                </p>
              </div>

              <div style={sectionBox}>
                <p style={smallTitle}>Event Details</p>

                <h3 style={boxTitle}>
                  {capitalize(invoiceData.eventType)} Event
                </h3>

                <p style={mutedText}>
                  {capitalize(invoiceData.budgetLevel)} Package ·{" "}
                  {capitalize(invoiceData.location)} · {invoiceData.guests} Guests
                </p>
              </div>
            </div>

            <div
              className="invoice-table"
              style={{
                borderRadius: "24px",
                overflow: "hidden",
                border: "1px solid #e5e7eb",
                marginBottom: "30px"
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr",
                  background: "#f8fafc",
                  padding: "16px 20px",
                  borderBottom: "1px solid #e5e7eb",
                  fontSize: "14px",
                  fontWeight: "950",
                  color: "#334155",
                  textTransform: "uppercase",
                  letterSpacing: "0.8px"
                }}
              >
                <span>Description</span>
                <span style={{ textAlign: "right" }}>Details</span>
                <span style={{ textAlign: "right" }}>Amount</span>
              </div>

              <InvoiceRow
                description="Venue / Base Cost"
                detail={`${capitalize(invoiceData.eventType)} ${capitalize(
                  invoiceData.budgetLevel
                )}`}
                amount={invoiceData.baseCost}
              />

              <InvoiceRow
                description="Catering"
                detail={`${invoiceData.guests} guests × ${Number(
                  invoiceData.catering
                ).toFixed(2)} OMR`}
                amount={invoiceData.cateringTotal}
              />

              <InvoiceRow
                description="Photography"
                detail="Selected package"
                amount={invoiceData.photography}
              />

              <InvoiceRow
                description="Decoration"
                detail="Selected package"
                amount={invoiceData.decoration}
              />

              <InvoiceRow
                description="Subtotal"
                detail="Before location adjustment"
                amount={invoiceData.subtotal}
                bold
              />

              {locationAdjustment !== 0 && (
                <InvoiceRow
                  description={`Location Adjustment (${invoiceData.locationMultiplier}x)`}
                  detail={capitalize(invoiceData.location)}
                  amount={locationAdjustment}
                />
              )}
            </div>

            <div
              className="invoice-total"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
                padding: "28px",
                borderRadius: "26px",
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                color: "white",
                marginBottom: "28px"
              }}
            >
              <div>
                <p
                  style={{
                    margin: "0 0 8px",
                    fontSize: "14px",
                    fontWeight: "900",
                    color: "rgba(255,255,255,0.78)",
                    textTransform: "uppercase",
                    letterSpacing: "1.2px"
                  }}
                >
                  Estimated Total
                </p>

                <h2
                  style={{
                    margin: 0,
                    fontSize: "42px",
                    fontWeight: "950",
                    letterSpacing: "-1px"
                  }}
                >
                  {Number(invoiceData.totalCost || 0).toFixed(2)} OMR
                </h2>
              </div>

              <div
                style={{
                  textAlign: "right",
                  maxWidth: "260px",
                  fontSize: "14px",
                  lineHeight: "1.7",
                  color: "rgba(255,255,255,0.86)",
                  fontWeight: "700"
                }}
              >
                This is an estimated event budget invoice generated by Munaasaba.
              </div>
            </div>

            <div
              className="invoice-suggestions"
              style={{
                padding: "22px",
                borderRadius: "22px",
                background: "#f8fafc",
                border: "1px solid #e5e7eb"
              }}
            >
              <p style={smallTitle}>Smart Saving Suggestions</p>

              {invoiceData.savingTips?.map((tip, index) => (
                <p
                  key={index}
                  style={{
                    margin: "8px 0",
                    fontSize: "15px",
                    lineHeight: "1.7",
                    color: "#475569",
                    fontWeight: "700"
                  }}
                >
                  {tip}
                </p>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <style>
        {`
          @media print {
            @page {
              size: A4 portrait;
              margin: 12mm;
            }

            html,
            body {
              margin: 0 !important;
              padding: 0 !important;
              background: white !important;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }

            .invoice-page {
              min-height: auto !important;
              background: white !important;
              padding: 0 !important;
            }

            .invoice-wrapper {
              max-width: none !important;
              margin: 0 !important;
              padding: 0 !important;
              background: white !important;
              border: none !important;
              border-radius: 0 !important;
              box-shadow: none !important;
              backdrop-filter: none !important;
              -webkit-backdrop-filter: none !important;
            }

            .invoice-actions {
              display: none !important;
            }

            #invoice-content {
              width: 100% !important;
              border: none !important;
              border-radius: 0 !important;
              box-shadow: none !important;
              overflow: visible !important;
              background: white !important;
            }

            .invoice-header {
              padding: 0 0 16px 0 !important;
              background: white !important;
              border-bottom: 2px solid #111827 !important;
              border-radius: 0 !important;
            }

            .invoice-logo {
              width: 110px !important;
              height: 110px !important;
              border: none !important;
              border-radius: 0 !important;
              padding: 0 !important;
              background: transparent !important;
            }

            .invoice-body {
              padding: 18px 0 0 0 !important;
            }

            .invoice-info-grid {
              grid-template-columns: repeat(4, 1fr) !important;
              gap: 10px !important;
              margin-bottom: 18px !important;
            }

            .invoice-details-grid {
              grid-template-columns: 1fr 1fr !important;
              gap: 12px !important;
              margin-bottom: 18px !important;
            }

            .invoice-table {
              border-radius: 0 !important;
              margin-bottom: 18px !important;
            }

            .invoice-total {
              border-radius: 0 !important;
              margin-bottom: 16px !important;
              padding: 18px !important;
              background: #111827 !important;
              color: white !important;
            }

            .invoice-suggestions {
              border-radius: 0 !important;
              padding: 14px !important;
              background: #f8fafc !important;
            }

            h1 {
              font-size: 28px !important;
            }

            h2 {
              font-size: 30px !important;
            }

            h3 {
              font-size: 18px !important;
            }

            p,
            span {
              font-size: 12px !important;
            }
          }
        `}
      </style>
    </div>
  );
}

function InvoiceRow({ description, detail, amount, bold }) {
  const numericAmount = Number(amount || 0);
  const displayAmount =
    numericAmount < 0
      ? `-${Math.abs(numericAmount).toFixed(2)} OMR`
      : `${numericAmount.toFixed(2)} OMR`;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr",
        padding: "16px 20px",
        borderBottom: "1px solid #e5e7eb",
        fontSize: "15px",
        color: "#1f2937",
        fontWeight: bold ? "950" : "750"
      }}
    >
      <span>{description}</span>
      <span
        style={{
          textAlign: "right",
          color: "#64748b"
        }}
      >
        {detail}
      </span>
      <span
        style={{
          textAlign: "right",
          fontWeight: "950",
          color: numericAmount < 0 ? "#dc2626" : "#16a34a"
        }}
      >
        {displayAmount}
      </span>
    </div>
  );
}

function InfoBox({ title, value }) {
  return (
    <div
      style={{
        padding: "16px",
        borderRadius: "18px",
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        boxShadow: "0 10px 24px rgba(15,23,42,0.04)"
      }}
    >
      <p
        style={{
          margin: "0 0 8px",
          fontSize: "12px",
          fontWeight: "950",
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
          fontSize: "15px",
          fontWeight: "950",
          color: "#1f2937"
        }}
      >
        {value}
      </p>
    </div>
  );
}

function capitalize(value) {
  if (!value) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}

const smallTitle = {
  margin: "0 0 10px",
  fontSize: "14px",
  fontWeight: "900",
  letterSpacing: "1.6px",
  textTransform: "uppercase",
  color: "#764ba2"
};

const sectionBox = {
  padding: "22px",
  borderRadius: "22px",
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  boxShadow: "0 10px 24px rgba(15,23,42,0.04)"
};

const boxTitle = {
  margin: "0 0 8px",
  fontSize: "22px",
  fontWeight: "950",
  color: "#1f2937"
};

const mutedText = {
  margin: 0,
  fontSize: "15px",
  color: "#64748b",
  lineHeight: "1.6",
  fontWeight: "700"
};

const primaryButton = {
  padding: "13px 26px",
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

const secondaryButton = {
  padding: "13px 26px",
  borderRadius: "14px",
  border: "1px solid rgba(102,126,234,0.25)",
  background: "rgba(255,255,255,0.78)",
  color: "#4f46e5",
  fontSize: "15px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 14px 28px rgba(15,23,42,0.08)",
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
};