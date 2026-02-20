import { useState } from "react";

export default function SecurityCenter() {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [passwordMessage, setPasswordMessage] = useState("");

  const handlePasswordChange = (event) => {
    event.preventDefault();
    setPasswordMessage("Password updated successfully (demo frontend).");
  };

  return (
    <div className="container security-page">
      <header className="security-header">
        <h1>Security Center</h1>
        <p>Review your security settings and account access details.</p>
      </header>

      <section className="security-grid">
        <article className="security-card">
          <h2>Last Login</h2>
          <p>February 20, 2026 at 10:42 AM</p>
          <span>Mumbai, IN (IP: 103.44.xx.17)</span>
        </article>

        <article className="security-card">
          <h2>Device Info</h2>
          <p>Windows 11 - Chrome 146</p>
          <span>Trusted Device: DEVICE-784392</span>
        </article>
      </section>

      <section className="security-grid">
        <article className="security-card">
          <h2>Change Password</h2>
          <form className="security-form" onSubmit={handlePasswordChange}>
            <label htmlFor="current-password">Current Password</label>
            <input id="current-password" type="password" className="input-field" />

            <label htmlFor="new-password">New Password</label>
            <input id="new-password" type="password" className="input-field" />

            <button className="primary-btn security-btn" type="submit">Update Password</button>
          </form>
          {passwordMessage && <p className="security-message">{passwordMessage}</p>}
        </article>

        <article className="security-card">
          <h2>Enable 2FA</h2>
          <p>Add an extra security layer for logins and high-value transfers.</p>
          <label className="toggle-row" htmlFor="enable-2fa">
            <span>Two-Factor Authentication</span>
            <input
              id="enable-2fa"
              type="checkbox"
              checked={twoFactorEnabled}
              onChange={(event) => setTwoFactorEnabled(event.target.checked)}
            />
          </label>
          <span className="security-state">Status: {twoFactorEnabled ? "Enabled" : "Disabled"}</span>
        </article>
      </section>
    </div>
  );
}
