import React from "react";
import "./App.css";

export default function LandingScreen({ onCreateAccount, onLogin }) {
  return (
    <div className="landingPageWrapper">
      <div className="landingPageContent">
        <h1 className="landingPageTitle">Welcome to PopX</h1>
        <p className="landingPageSubtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <div className="landingPageActions">
          <button className="landingPrimaryButton" onClick={onCreateAccount}>Create Account</button>
          <button className="landingSecondaryButton" onClick={onLogin}>Already Registered? Login</button>
        </div>
      </div>
    </div>
  );
}
