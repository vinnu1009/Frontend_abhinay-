import React, { useState } from "react";
import { transfer } from "../../api/bankingApi";
import { getAccountId } from "../../utils/auth";

function Transfer({ onSuccess, onCancel }) {
  const [toAccountId, setToAccountId] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTransfer = async () => {
    if (!toAccountId) {
      setMessage("Please enter a destination account ID.");
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      setMessage("Please enter a valid transfer amount.");
      return;
    }
    setLoading(true);
    try {
      await transfer({
        fromAccountId: parseInt(getAccountId(), 10),
        toAccountId: parseInt(toAccountId, 10),
        amount: parseFloat(amount),
      });
      localStorage.setItem("refreshDashboard", "true");
      setAmount("");
      setToAccountId("");
      setMessage("");
      onSuccess("Transfer successful!");
    } catch (error) {
      console.error("Transfer error:", error);
      setMessage("Transfer failed. Please try again.");
    }
    setLoading(false);
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: 10,
    border: "1.5px solid #e2e8f0", fontSize: 14, color: "#0f172a",
    fontFamily: "Inter, sans-serif", outline: "none",
    transition: "border-color 0.15s",
  };

  return (
    <div>
      {message && (
        <div className="usr-alert usr-alert-danger" style={{ marginBottom: 16 }}>
          {message}
        </div>
      )}
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", display: "block", marginBottom: 6 }}>
          Destination Account ID
        </label>
        <input
          type="text"
          placeholder="e.g. 12345"
          value={toAccountId}
          onChange={(e) => setToAccountId(e.target.value)}
          style={inputStyle}
          onFocus={(e) => e.target.style.borderColor = "#2563eb"}
          onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
        />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", display: "block", marginBottom: 6 }}>
          Amount (₹)
        </label>
        <input
          type="number"
          min="0.01"
          step="0.01"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleTransfer()}
          style={inputStyle}
          onFocus={(e) => e.target.style.borderColor = "#2563eb"}
          onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
        />
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
        <button
          onClick={handleTransfer}
          disabled={!toAccountId || !amount || loading}
          style={{
            flex: 1, padding: "11px", borderRadius: 10, border: "none",
            background: loading ? "#93c5fd" : "#2563eb", color: "#fff",
            fontSize: 14, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer",
            fontFamily: "Inter, sans-serif", transition: "background 0.15s",
          }}
        >
          {loading ? "Processing…" : "Confirm Transfer"}
        </button>
        <button
          onClick={onCancel}
          style={{
            padding: "11px 18px", borderRadius: 10, border: "1.5px solid #e2e8f0",
            background: "transparent", color: "#64748b", fontSize: 14,
            fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Transfer;