import React from "react";
import { Link, useLocation } from "react-router-dom";
import { getRole } from "../utils/auth";

function NavItem({ to, icon, label }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`d-flex align-items-center gap-3 px-4 py-2 text-decoration-none fw-semibold ${
        isActive
          ? "text-white bg-primary bg-opacity-100"
          : "text-white-50"
      }`}
      style={{
        fontSize: "14px",
        transition: "background 0.15s, color 0.15s",
        borderLeft: isActive ? "3px solid #facc15" : "3px solid transparent",
      }}
      onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "#fff"; } }}
      onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = ""; } }}
    >
      <i className={`bi ${icon} fs-6`}></i>
      <span>{label}</span>
    </Link>
  );
}

function SectionLabel({ label }) {
  return (
    <div className="px-4 pt-4 pb-1 text-uppercase fw-bold text-white-50" style={{ fontSize: "10px", letterSpacing: "1.2px" }}>
      {label}
    </div>
  );
}

function ActionItem({ icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="d-flex align-items-center gap-3 px-4 py-2 text-decoration-none fw-semibold text-white-50"
      style={{
        fontSize: "14px", background: "none", border: "none", width: "100%",
        textAlign: "left", cursor: "pointer", fontFamily: "inherit",
        transition: "background 0.15s, color 0.15s",
        borderLeft: "3px solid transparent",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "#fff"; }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = ""; }}
    >
      <i className={`bi ${icon} fs-6`}></i>
      <span>{label}</span>
    </button>
  );
}

function Sidebar({ onBankingAction }) {
  const role = getRole();

  return (
    <div
      className="d-flex flex-column flex-shrink-0 py-3"
      style={{
        minHeight: "calc(100vh - 56px)",
        width: "230px",
        backgroundColor: "#0f2c59",
        position: "sticky",
        top: "56px",
        overflowY: "auto",
      }}
    >
      {role === "USER" && (
        <>
          <SectionLabel label="Main" />
          <NavItem to="/dashboard"    icon="bi-speedometer2"        label="Dashboard"    />
          <NavItem to="/transactions" icon="bi-clock-history"       label="Transactions" />
          <NavItem to="/investments"  icon="bi-graph-up-arrow"      label="Investments"  />
          <NavItem to="/loans"        icon="bi-credit-card-2-front" label="Loans"        />
          <NavItem to="/qr-payment"   icon="bi-qr-code-scan"        label="QR Payment"   />

          <SectionLabel label="Banking Services" />
          {onBankingAction ? (
            <>
              <ActionItem icon="bi-arrow-down-circle" label="Deposit"      onClick={() => onBankingAction("deposit")}  />
              <ActionItem icon="bi-arrow-up-circle"   label="Withdraw"     onClick={() => onBankingAction("withdraw")} />
              <ActionItem icon="bi-arrow-left-right"  label="Transfer"     onClick={() => onBankingAction("transfer")} />
              <NavItem    to="/transactions"           icon="bi-list-ul"    label="Transactions" />
            </>
          ) : (
            <>
              <NavItem to="/deposit"      icon="bi-arrow-down-circle"  label="Deposit"      />
              <NavItem to="/withdraw"     icon="bi-arrow-up-circle"    label="Withdraw"     />
              <NavItem to="/transfer"     icon="bi-arrow-left-right"   label="Transfer"     />
              <NavItem to="/transactions" icon="bi-list-ul"            label="Transactions" />
            </>
          )}

          <SectionLabel label="Financial Services" />
          <NavItem to="/loan-application"      icon="bi-file-earmark-text"   label="Apply for Loan"  />
          <NavItem to="/loans"                 icon="bi-layout-text-sidebar" label="Loan Dashboard"  />
          <NavItem to="/investments"           icon="bi-graph-up"            label="Investments"     />
          <NavItem to="/investment-calculator" icon="bi-calculator"          label="Calculator"      />
        </>
      )}

      {role === "ADMIN" && (
        <>
          <SectionLabel label="Overview" />
          <NavItem to="/admin"     icon="bi-speedometer2"       label="Admin Dashboard"  />
          <NavItem to="/analytics" icon="bi-bar-chart-line"     label="Analytics"        />
          <NavItem to="/users"     icon="bi-people-fill"        label="User Management"  />
          <NavItem to="/fraud"     icon="bi-shield-exclamation" label="Fraud Monitoring" />

          <SectionLabel label="Admin Access" />
          <NavItem to="/admin/credit-profiles" icon="bi-person-vcard" label="Credit Profile Management" />
          <NavItem to="/admin/banking-ops"     icon="bi-bank"         label="Banking Operations"        />

          <SectionLabel label="Loans" />
          <NavItem to="/loans"          icon="bi-credit-card-2-front" label="Loan Dashboard" />
          <NavItem to="/emi-calculator" icon="bi-calculator"          label="EMI Calculator" />

          <SectionLabel label="Investments" />
          <NavItem to="/investments"           icon="bi-graph-up-arrow" label="Investment Products"   />
          <NavItem to="/investment-calculator" icon="bi-calculator"     label="Investment Calculator" />
        </>
      )}
    </div>
  );
}

export default Sidebar;