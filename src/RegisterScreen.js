import { useState } from "react";
import { styles, INPUT_BORDER, PURPLE } from "./styles";

export default function RegisterScreen({ onRegister, onLogin }) {
  const [form, setForm] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "yes",
  });
  const [focused, setFocused] = useState(null);

  const setField = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const inputStyle = (name) => ({
    ...styles.fieldInput,
    borderColor: focused === name ? PURPLE : INPUT_BORDER,
  });

  const fields = [
    { key: "fullName", label: "Full Name", placeholder: "Mary Doe", type: "text" },
    { key: "phoneNumber", label: "Phone number", placeholder: "Mary Doe", type: "tel" },
    { key: "email", label: "Email address", placeholder: "Mary Doe", type: "email" },
    { key: "password", label: "Password", placeholder: "Mary Doe", type: "password" },
    { key: "companyName", label: "Company name", placeholder: "Mary Doe", type: "text" },
  ];

  return (
    <div style={styles.formScreen}>
      <h2 style={styles.formTitle}>Create your{`\n`}PopX account</h2>

      {fields.map((field) => (
        <div key={field.key} style={{ ...styles.fieldGroup, marginBottom: "14px" }}>
          <label style={styles.fieldLabel}>
            {field.label}
            {(field.key === "fullName" || field.key === "email" || field.key === "password") && (
              <span style={{ color: "#E03C3C" }}> *</span>
            )}
          </label>
          <input
            type={field.type}
            placeholder={field.placeholder}
            value={form[field.key]}
            onChange={setField(field.key)}
            onFocus={() => setFocused(field.key)}
            onBlur={() => setFocused(null)}
            style={inputStyle(field.key)}
          />
        </div>
      ))}

      <div style={{ ...styles.fieldGroup, marginBottom: "14px" }}>
        <label style={styles.fieldLabel}>Are you an Agency?</label>
        <div style={styles.radioGroup}>
          {["Yes", "No"].map((option) => (
            <label key={option} style={styles.radioLabel}>
              <input
                type="radio"
                name="isAgency"
                value={option.toLowerCase()}
                checked={form.isAgency === option.toLowerCase()}
                onChange={setField("isAgency")}
                style={styles.radioInput}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <div style={{ ...styles.btnBlock, paddingTop: "16px" }}>
        <button style={styles.btnPrimary} onClick={() => onRegister(form)}>
          Create Account
        </button>
        <div style={styles.linkRow}>
          Already have an account?{' '}
          <span style={styles.link} onClick={onLogin}>
            Sign in
          </span>
        </div>
      </div>
    </div>
  );
}
