import { styles } from "./styles";

export default function WelcomeScreen({ onCreateAccount, onLogin }) {
  return (
    <div style={styles.welcomeScreen}>
      <div style={{ flex: 1 }} />
      <h1 style={styles.welcomeTitle}>Welcome to PopX</h1>
      <p style={styles.welcomeSubtitle}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <button style={styles.btnPrimary} onClick={onCreateAccount}>
        Create Account
      </button>
      <button style={styles.btnSecondary} onClick={onLogin}>
        Already Registered? Login
      </button>
    </div>
  );
}
