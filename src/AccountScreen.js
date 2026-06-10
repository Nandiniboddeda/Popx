import { styles, PURPLE } from "./styles";

export default function AccountScreen({ user }) {
  const initials = (user.fullName || user.email || "M D")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div style={styles.accountScreen}>
      <div style={styles.accountHeader}>
        <div style={styles.accountHeaderTitle}>Account Settings</div>
        <div style={styles.accountHeaderSub}>Settings</div>
      </div>

      <div style={styles.accountBody}>
        <div style={styles.avatarRow}>
          <div style={styles.avatarWrap}>
            <div style={styles.avatar}>{initials}</div>
            <div style={styles.avatarBadge}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <circle cx="5" cy="5" r="4.5" fill={PURPLE} />
                <path
                  d="M3 5.5L4.5 7L7 3.5"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <div>
            <div style={styles.avatarName}>{user.fullName || "Mary Doe"}</div>
            <div style={styles.avatarEmail}>{user.email || "Marrydo@gmail.com"}</div>
          </div>
        </div>

        <div style={styles.accountBio}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Ut labore et dolore
          magni aliquam erat, sed diam voluptuam.
        </div>
      </div>
    </div>
  );
}
