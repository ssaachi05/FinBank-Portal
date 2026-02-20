import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as loginRequest } from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login, token } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [otp, setOtp] = useState("");
  const [showTwoFactor, setShowTwoFactor] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("finbank_saved_email");
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  useEffect(() => {
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [token, navigate]);

  const handleCredentialsSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setShowTwoFactor(true);
  };

  const completeLogin = async () => {
    setIsLoading(true);

    try {
      if (rememberMe) {
        localStorage.setItem("finbank_saved_email", email.trim());
      } else {
        localStorage.removeItem("finbank_saved_email");
      }

      const response = await loginRequest();
      login(response);
      navigate("/dashboard");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    setError("");

    if (otp.trim().length !== 6) {
      setError("Enter the 6-digit verification code.");
      return;
    }

    await completeLogin();
  };

  return (
    <div className="login-wrapper">
      <section className="login-card">
        <div className="bank-logo-row">
          <div className="bank-logo-mark">FB</div>
          <div>
            <p className="eyebrow">FinBank Secure Access</p>
            <h1>Client Login</h1>
          </div>
        </div>

        <p className="login-subtext">Protected banking portal for authorized account holders.</p>

        {!showTwoFactor ? (
          <form className="login-form" onSubmit={handleCredentialsSubmit}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="input-field"
              placeholder="name@company.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="input-field"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            <label className="remember-row" htmlFor="remember">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              <span>Remember me on this device</span>
            </label>

            <button className="primary-btn login-submit-btn" type="submit">
              Continue to 2FA
            </button>
          </form>
        ) : (
          <form className="login-form" onSubmit={handleVerifyOtp}>
            <div className="lock-banner">
              <span className="lock-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" role="img">
                  <path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-7-3a2 2 0 1 1 4 0v3h-4V7Zm2 9.75a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5Z" />
                </svg>
              </span>
              <div>
                <p className="twofa-title">Two-Factor Authentication</p>
                <p className="twofa-copy">Enter the 6-digit code sent to your registered device.</p>
              </div>
            </div>

            <label htmlFor="otp">Verification Code</label>
            <input
              id="otp"
              inputMode="numeric"
              maxLength={6}
              className="input-field"
              placeholder="6-digit code"
              value={otp}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
            />

            <button className="primary-btn login-submit-btn" type="submit" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Verify & Sign In"}
            </button>
            <button
              className="secondary-btn login-submit-btn"
              type="button"
              onClick={completeLogin}
              disabled={isLoading}
            >
              Skip 2FA (Demo)
            </button>
          </form>
        )}

        {error && <p className="login-error">{error}</p>}

        <p className="login-back-link">
          <Link to="/">Back to Home</Link>
        </p>
      </section>
    </div>
  );
}
