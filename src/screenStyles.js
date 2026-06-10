export const C = {
  purple:      "#6C25FF",
  purpleLight: "#EDE8FF",
  bg:          "#F7F8F9",
  white:       "#FFFFFF",
  textDark:    "#1A1A1A",
  textMid:     "#4A4A4A",
  textLight:   "#8C8C8C",
  border:      "#CBCBCB",
  inputBg:     "#F7F8F9",
  labelPurple: "#8A60FF",
};

export const phoneShell = {
  width: 390,
  minHeight: 844,
  background: C.white,
  position: "relative",
  overflow: "hidden",
  fontFamily: "'Inter', 'Segoe UI', sans-serif",
};

export const inputWrap = { marginBottom: 20 };

export const labelStyle = {
  display: "block",
  fontSize: 11,
  fontWeight: 600,
  color: C.labelPurple,
  marginBottom: 6,
  letterSpacing: 0.2,
};

export const inputStyle = {
  width: "100%",
  height: 44,
  border: `1px solid ${C.border}`,
  borderRadius: 6,
  padding: "0 12px",
  fontSize: 14,
  color: C.textDark,
  background: C.white,
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

export const btnPrimary = {
  width: "100%",
  height: 46,
  background: C.purple,
  color: C.white,
  border: "none",
  borderRadius: 6,
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
  letterSpacing: 0.2,
  fontFamily: "inherit",
};

export const btnOutline = {
  width: "100%",
  height: 46,
  background: "transparent",
  color: C.textMid,
  border: "none",
  borderRadius: 6,
  fontSize: 14,
  fontWeight: 500,
  cursor: "pointer",
  fontFamily: "inherit",
};
