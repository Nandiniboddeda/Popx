import { useState } from "react";
import { styles, INPUT_BORDER, PURPLE } from "./styles";

export default function LoginScreen({ onLogin, onCreateAccount }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focused, setFocused] = useState(null);

  const inputStyle = (field) => ({
    ...styles.fieldInput,
    borderColor: focused === field ? PURPLE : INPUT_BORDER,
  });

  return (
    <div style={styles.formScreen}>
      <h2 style={styles.formTitle}>Signin to your{`\n`}PopX account</h2>
      <p style={styles.formSubtitle}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div style={styles.fieldGroup}>
        <label style={styles.fieldLabel}>Email Address</label>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onFocus={() => setFocused("email")}
          onBlur={() => setFocused(null)}
          style={inputStyle("email")}
        />
      </div>

      <div style={styles.fieldGroup}>
        <label style={styles.fieldLabel}>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          onFocus={() => setFocused("password")}
          onBlur={() => setFocused(null)}
          style={inputStyle("password")}
        />
      </div>

      <div style={styles.btnBlock}>
        <button
          style={{
            ...styles.btnPrimary,
            opacity: email && password ? 1 : 0.65,
          }}
          onClick={() => email && password && onLogin({ email, password })}
        >
          Login
        </button>
        <div style={styles.linkRow}>
          Don't have an account?{' '}
          <span style={styles.link} onClick={onCreateAccount}>
            Create one
          </span>
        </div>
      </div>
    </div>
  );
}
