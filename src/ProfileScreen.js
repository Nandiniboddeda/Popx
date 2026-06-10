import React from "react";
import { C, phoneShell } from "./screenStyles";

export default function ProfileScreen({ onBack }) {
  return (
    <div style={{ ...phoneShell, background: C.white }}>
      <div style={{
        borderBottom: `1px solid #E8E8E8`,
        padding: "52px 24px 18px",
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}>
        <button
          type="button"
          onClick={onBack}
          style={{
            border: "none",
            background: "transparent",
            color: C.textDark,
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
            padding: 0,
          }}
        >
          ←
        </button>
        <span style={{
          fontSize: 15,
          fontWeight: 600,
          color: C.textDark,
          letterSpacing: 0.1,
        }}>
          Account Settings
        </span>
      </div>

      <div style={{
        padding: "22px 24px 22px",
        borderBottom: `1px solid #F0F0F0`,
        display: "flex",
        gap: 16,
        alignItems: "flex-start",
      }}>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            overflow: "hidden",
            border: `3px solid ${C.purple}`,
          }}>
            <img
              src="https://i.pravatar.cc/64?img=47"
              alt="Mary Doe"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: C.purple,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `2px solid ${C.white}`,
          }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
              <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="13" r="4" stroke="white" strokeWidth="2.2"/>
            </svg>
          </div>
        </div>

        <div style={{ paddingTop: 4 }}>
          <div style={{
            fontSize: 16,
            fontWeight: 700,
            color: C.textDark,
            marginBottom: 3,
          }}>
            Mary Doe
          </div>
          <div style={{
            fontSize: 13,
            color: C.textLight,
            fontWeight: 400,
          }}>
            Marydoe@Gmail.Com
          </div>
        </div>
      </div>

      <div style={{ padding: "22px 24px" }}>
        <p style={{
          fontSize: 14,
          color: C.textMid,
          lineHeight: 1.65,
          margin: 0,
        }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam{' '}
          <span style={{ color: C.textLight }}>
            Voluptua. At Vero Eos Et Accusam Et Justo Duo Dolores Et Ea Rebum. Stet Clita Kasd
          </span>
        </p>
      </div>
    </div>
  );
}
