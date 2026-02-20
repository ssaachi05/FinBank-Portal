import { useEffect, useRef, useState } from "react";

export default function PinModal({ isOpen, onClose, onVerify }) {
  const [pin, setPin] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputsRef.current[0]?.focus();
      }, 150);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const nextPin = [...pin];
    nextPin[index] = value;
    setPin(nextPin);

    if (value && index < nextPin.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Backspace" && !pin[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }

    if (event.key === "Enter") {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    const finalPin = pin.join("");

    if (finalPin.length !== 6) {
      setError("Please enter complete 6-digit PIN");
      return;
    }

    setIsLoading(true);
    setError("");

    const result = await onVerify(finalPin);
    setIsLoading(false);

    if (result?.status !== "VERIFIED") {
      setError("Incorrect PIN. Please try again.");
      setPin(["", "", "", "", "", ""]);
      inputsRef.current[0]?.focus();
    }
  };

  const isComplete = pin.every((digit) => digit !== "");

  return (
    <div className="pin-overlay" onClick={onClose}>
      <div className="pin-modal" onClick={(event) => event.stopPropagation()}>
        <h2>Secure Transaction PIN</h2>
        <p className="pin-subtext">Enter your 6-digit banking PIN</p>

        <div className="pin-input-group">
          {pin.map((digit, index) => (
            <input
              key={index}
              type="password"
              inputMode="numeric"
              maxLength="1"
              value={digit}
              ref={(element) => {
                inputsRef.current[index] = element;
              }}
              onChange={(event) => handleChange(event.target.value, index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={error ? "pin-error" : ""}
            />
          ))}
        </div>

        {error && <p className="pin-error-text">{error}</p>}

        <div className="pin-actions">
          <button className="secondary-btn" onClick={onClose} disabled={isLoading}>
            Cancel
          </button>
          <button className="primary-btn" onClick={handleSubmit} disabled={!isComplete || isLoading}>
            {isLoading ? "Verifying..." : "Verify"}
          </button>
        </div>

        <p className="pin-info">Tip: Demo PIN is 123456</p>
      </div>
    </div>
  );
}
