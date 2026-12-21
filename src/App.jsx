import React, { useState } from "react";
import Chatbot from "./components/chatbot.jsx";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [cart, setCart] = useState([]);

  const addMedicines = (medicines) => {
    setCart((previous) => {
      const updated = [...previous];

      medicines.forEach((medicine) => {
        const index = updated.findIndex(
          (item) =>
            item.name.toLowerCase().trim() ===
              medicine.name.toLowerCase().trim() &&
            item.strength.toLowerCase().trim() ===
              medicine.strength.toLowerCase().trim() &&
            item.demo === medicine.demo
        );

        if (index >= 0) {
          updated[index] = {
            ...updated[index],
            quantity: medicine.quantity
          };
        } else {
          updated.push(medicine);
        }
      });

      return updated;
    });

    setPage("cart");
  };

  const removeMedicine = (id) => {
    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const updateQuantity = (id, change) => {
    setCart((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(
                1,
                Number(item.quantity) + change
              )
            }
          : item
      )
    );
  };

  const total = cart.reduce(
    (sum, item) =>
      sum +
      (Number(item.price) || 0) *
        Number(item.quantity),
    0
  );

  const buttonStyle = {
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer"
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#ffffff",
        fontFamily: "Segoe UI, sans-serif"
      }}
    >
      {/* NAVIGATION */}

      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          padding: "20px 5%",
          background: "#17233b",
          borderBottom: "1px solid #334155"
        }}
      >
        <h2>Healix</h2>

        <div
          style={{
            display: "flex",
            gap: "12px"
          }}
        >
          <button
            style={buttonStyle}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>

          <button
            style={buttonStyle}
            onClick={() => setPage("cart")}
          >
            🛒 Medicine Cart ({cart.length})
          </button>
        </div>
      </header>

      {/* DASHBOARD */}

      {page === "dashboard" && (
        <main style={{ padding: "35px 5%" }}>
          <div
            style={{
              background:
                "linear-gradient(135deg, #172554, #1d4ed8)",
              padding: "35px",
              borderRadius: "20px"
            }}
          >
            <h1>Your Health, Our Priority</h1>

            <p>
              Welcome to Healix Healthcare
            </p>

            <p>
              Open the AI assistant to explore
              healthcare services and manage
              prescription requests.
            </p>
          </div>

          <h2 style={{ marginTop: "35px" }}>
            Healthcare Services
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "20px"
            }}
          >
            {[
              ["🩺", "Tele Consultation"],
              ["🧪", "Book Lab Test"],
              ["🚑", "Ambulance Services"],
              ["💊", "Medicine Services"]
            ].map(([icon, name]) => (
              <div
                key={name}
                style={{
                  background: "#1e293b",
                  padding: "25px",
                  borderRadius: "16px",
                  border: "1px solid #334155"
                }}
              >
                <div style={{ fontSize: "30px" }}>
                  {icon}
                </div>

                <h3>{name}</h3>

                <p style={{ color: "#94a3b8" }}>
                  Explore through Healix AI.
                </p>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* MEDICINE CART PAGE */}

      {page === "cart" && (
        <main
          style={{
            padding: "35px 5%",
            maxWidth: "1000px",
            margin: "auto"
          }}
        >
          <button
            style={buttonStyle}
            onClick={() => setPage("dashboard")}
          >
            ← Back to Dashboard
          </button>

          <h1>🛒 Medicine Cart</h1>

          <p style={{ color: "#94a3b8" }}>
            Review your medicine request before
            pharmacist verification.
          </p>

          {cart.length === 0 ? (
            <div
              style={{
                background: "#1e293b",
                padding: "40px",
                borderRadius: "15px",
                textAlign: "center"
              }}
            >
              <h3>Your cart is empty</h3>

              <p>
                Upload a prescription through
                Healix AI Assistant.
              </p>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    background: "#1e293b",
                    padding: "20px",
                    borderRadius: "15px",
                    marginBottom: "15px",
                    border: "1px solid #334155",
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "15px"
                  }}
                >
                  <span style={{ fontSize: "30px" }}>
                    💊
                  </span>

                  <div style={{ flex: 1 }}>
                    <h3>{item.name}</h3>

                    <p>{item.strength}</p>
                   <span
  style={{
    display: "inline-flex",
    gap: "5px",
    background: "rgba(245, 158, 11, 0.10)",
    border: "1px solid rgba(245, 158, 11, 0.25)",
    color: "#fbbf24",
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "11px",
    fontWeight: "500",
    marginTop: "6px"
  }}
>
  Awaiting Review
</span>
                  </div>

                  <button
                    style={buttonStyle}
                    onClick={() =>
                      updateQuantity(item.id, -1)
                    }
                  >
                    −
                  </button>

                  <strong>{item.quantity}</strong>

                  <button
                    style={buttonStyle}
                    onClick={() =>
                      updateQuantity(item.id, 1)
                    }
                  >
                    +
                  </button>

                  <strong>
                    {item.price == null
                      ? "Price pending"
                      : `₹${(
                          item.price * item.quantity
                        ).toFixed(2)}`}
                  </strong>

                  <button
                    style={{
                      ...buttonStyle,
                      background: "#b91c1c"
                    }}
                    onClick={() =>
                      removeMedicine(item.id)
                    }
                  >
                    Remove
                  </button>
                </div>
              ))}

              {/* ORDER SUMMARY */}

              <div
                style={{
                  background: "#1e293b",
                  borderRadius: "16px",
                  padding: "25px",
                  marginTop: "25px"
                }}
              >
                <h2>Order Summary</h2>

                <p>
                  Total Medicines: {cart.length}
                </p>

                <h2 style={{ color: "#4ade80" }}>
                  Estimated Subtotal: ₹
                  {total.toFixed(2)}
                </h2>

                <p style={{ color: "#fbbf24" }}>
                  Final pricing and dispensing
                  require pharmacy confirmation.
                </p>

                <button
                  style={{
                    ...buttonStyle,
                    width: "100%",
                    fontSize: "16px"
                  }}
                  onClick={() =>
                    alert(
                      "Demo request reviewed. No actual order has been placed. Backend integration and pharmacist verification are pending."
                    )
                  }
                >
                  Confirm your Request →
                </button>
              </div>
            </>
          )}
        </main>
      )}

      {/* FLOATING AI CHATBOT */}

      <Chatbot onAddMedicines={addMedicines} />
    </div>
  );
}

export default App;