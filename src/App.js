import { useState } from "react";
import WelcomeScreen from "./WelcomeScreen";
import LoginScreen from "./LoginScreen";
import RegisterScreen from "./RegisterScreen";
import AccountScreen from "./AccountScreen";
import { styles } from "./styles";

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [user, setUser] = useState({});

  const handleRegister = (data) => {
    setUser(data);
    setScreen("account");
  };

  const handleLogin = (data) => {
    setUser(data);
    setScreen("account");
  };

  return (
    <div style={styles.app}>
      <div style={styles.phone}>
        {screen === "welcome" && (
          <WelcomeScreen
            onCreateAccount={() => setScreen("register")}
            onLogin={() => setScreen("login")}
          />
        )}
        {screen === "login" && (
          <LoginScreen
            onLogin={handleLogin}
            onCreateAccount={() => setScreen("register")}
          />
        )}
        {screen === "register" && (
          <RegisterScreen
            onRegister={handleRegister}
            onLogin={() => setScreen("login")}
          />
        )}
        {screen === "account" && <AccountScreen user={user} />}
      </div>
    </div>
  );
}
