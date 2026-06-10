import React, { useState } from "react";
import { C, phoneShell, inputWrap, labelStyle, inputStyle, btnPrimary } from "./screenStyles";

export default function SignupScreen({ onCreateAccount, onBack }) {
  const [form, setForm] = useState({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    password: "",
    companyName: "",
    isAgency: "yes",
  });

  const set = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const fields = [
    { key: "fullName",      label: "Full Name",      placeholder: "Mary Doe",       type: "text" },
    { key: "phoneNumber",   label: "Phone number",   placeholder: "Mary Doe",       type: "tel" },
    { key: "emailAddress",  label: "Email address",  placeholder: "Mary Doe",       type: "email" },
    { key: "password",      label: "Password",       placeholder: "Mary Doe",       type: "password" },
    { key: "companyName",   label: "Company name",   placeholder: "Mary Doe",       type: "text" },
  ];

  return (
    <div style={{ ...phoneShell, overflowY: "auto", padding: "52px 35px 50px" }}>
      <button
        type="button"
        onClick={onBack}
        style={{
          marginBottom: 24,
          padding: "8px 12px",
          border: "1px solid rgba(28, 23, 79, 0.08)",
          borderRadius: 8,
          background: C.white,
          color: C.textDark,
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        ← Back
      </button>

      <h1 style={{
        fontSize: 26,
        fontWeight: 700,
        color: C.textDark,
        margin: "0 0 10px",
        lineHeight: 1.25,
        letterSpacing: -0.3,
      }}>
        Create your<br />PopX account
      </h1>

      <div style={{ marginTop: 28 }}>
        {fields.map(({ key, label, placeholder, type }) => (
          <div key={key} style={inputWrap}>
            <label style={labelStyle}>{label}*</label>
            <input
              style={inputStyle}
              type={type}
              placeholder={placeholder}
              value={form[key]}
              onChange={set(key)}
            />
          </div>
        ))}

        <div style={{ marginBottom: 36 }}>
          <label style={{ ...labelStyle, marginBottom: 12 }}>
            Are you an Agency?*
          </label>
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <label style={{
              display: "flex", alignItems: "center", gap: 8,
              fontSize: 14, color: C.textDark, cursor: "pointer", fontWeight: 500,
            }}>
              <span style={{
                width: 18, height: 18, borderRadius: "50%",
                border: `2px solid ${form.isAgency === "yes" ? C.purple : C.border}`,
                background: form.isAgency === "yes" ? C.purple : C.white,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, transition: "all 0.15s",
              }}>
                {form.isAgency === "yes" && (
                  <span style={{
                    width: 7, height: 7, borderRadius: "50%", background: C.white,
                  }} />
                )}
              </span>
              <span onClick={() => setForm(p => ({ ...p, isAgency: "yes" }))}>Yes</span>
            </label>

            <label style={{
              display: "flex", alignItems: "center", gap: 8,
              fontSize: 14, color: C.textDark, cursor: "pointer", fontWeight: 500,
            }}>
              <span style={{
                width: 18, height: 18, borderRadius: "50%",
                border: `2px solid ${form.isAgency === "no" ? C.purple : C.border}`,
                background: form.isAgency === "no" ? C.purple : C.white,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, transition: "all 0.15s",
              }}>
                {form.isAgency === "no" && (
                  <span style={{
                    width: 7, height: 7, borderRadius: "50%", background: C.white,
                  }} />
                )}
              </span>
              <span onClick={() => setForm(p => ({ ...p, isAgency: "no" }))}>No</span>
            </label>
          </div>
        </div>

        <button style={btnPrimary} onClick={onCreateAccount}>
          Create Account
        </button>
      </div>
    </div>
  );
}
