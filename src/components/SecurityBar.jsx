import { useAuth } from "../context/AuthContext";

export default function SecurityBar() {
  const { trustScore, deviceId } = useAuth();

  let color = "#ef4444";
  let label = "LOW";

  if (trustScore > 80) {
    color = "#22c55e";
    label = "HIGH";
  } else if (trustScore > 50) {
    color = "#facc15";
    label = "MEDIUM";
  }

  return (
    <div className="security-bar">
      <div className="security-left">
        <span style={{ color }} className="trust-indicator">
          ● {label} TRUST ({trustScore})
        </span>
      </div>

      <div className="security-right">
        Device ID: <span className="device-id">{deviceId}</span>
      </div>
    </div>
  );
}
