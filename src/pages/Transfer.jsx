import { useMemo, useState } from "react";
import PinModal from "../components/PinModal";
import { transfer as transferRequest, verifyPin } from "../api/api";
import { useAuth } from "../context/AuthContext";

const fromAccounts = [
  { id: "savings", label: "Savings Account • •••• 8942", balance: 50000 },
  { id: "current", label: "Current Account • •••• 3371", balance: 164200 },
];

const toAccounts = [
  { id: "vendor-1", label: "Atlas Supplies • •••• 1220" },
  { id: "vendor-2", label: "Nova Telecom • •••• 4481" },
  { id: "self-fd", label: "Self FD Account • •••• 2049" },
];

export default function Transfer() {
  const { trustScore, updateTrustScore } = useAuth();
  const [fromAccount, setFromAccount] = useState(fromAccounts[0].id);
  const [toAccount, setToAccount] = useState(toAccounts[0].id);
  const [amount, setAmount] = useState("");
  const [remarks, setRemarks] = useState("");
  const [usedToday, setUsedToday] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pendingAmount, setPendingAmount] = useState(0);
  const [message, setMessage] = useState("");

  const selectedFromAccount = useMemo(
    () => fromAccounts.find((account) => account.id === fromAccount) || fromAccounts[0],
    [fromAccount]
  );
  const balance = selectedFromAccount.balance;
  const amountValue = useMemo(() => Number(amount), [amount]);
  const dailyLimit = 100000;

  const validateForm = (value) => {
    if (!fromAccount || !toAccount) {
      setMessage("Please select source and destination accounts.");
      return false;
    }

    if (fromAccount === toAccount) {
      setMessage("From and To accounts must be different.");
      return false;
    }

    if (!value || value <= 0) {
      setMessage("Enter a valid transfer amount.");
      return false;
    }

    if (value > balance) {
      setMessage("Insufficient balance for this transfer.");
      return false;
    }

    if (usedToday + value > dailyLimit) {
      setMessage("Daily transfer limit exceeded.");
      return false;
    }

    return true;
  };

  const handleOpenConfirm = () => {
    if (!validateForm(amountValue)) {
      return;
    }

    setPendingAmount(amountValue);
    setMessage("");
    setShowConfirmModal(true);
  };

  const finalizeTransfer = (nextTrustScore, transferAmount, successMessage) => {
    updateTrustScore(nextTrustScore);
    setUsedToday((prev) => prev + transferAmount);
    setAmount("");
    setRemarks("");
    setPendingAmount(0);
    setMessage(successMessage);
  };

  const processTransfer = async () => {
    if (!validateForm(pendingAmount)) {
      setShowConfirmModal(false);
      return;
    }

    setIsSubmitting(true);
    setShowConfirmModal(false);

    try {
      const result = await transferRequest(trustScore, pendingAmount);

      if (result.status === "STEP_UP_REQUIRED") {
        setShowPinModal(true);
        setMessage("Additional verification required for this transfer.");
        return;
      }

      finalizeTransfer(result.trustScore, pendingAmount, "Transfer completed successfully.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePinVerify = async (pin) => {
    const verification = await verifyPin(pin);

    if (verification.status !== "VERIFIED") {
      return verification;
    }

    setShowPinModal(false);
    finalizeTransfer(verification.trustScore, pendingAmount, "PIN accepted. Transfer completed.");
    return verification;
  };

  const limitProgress = Math.min((usedToday / dailyLimit) * 100, 100);

  return (
    <div className="container transfer-layout">
      <section className="transfer-panel">
        <h1>Transfer Funds</h1>

        <div className="transfer-form-grid">
          <div>
            <label htmlFor="from-account">From Account</label>
            <select
              id="from-account"
              className="input-field"
              value={fromAccount}
              onChange={(event) => setFromAccount(event.target.value)}
            >
              {fromAccounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="to-account">To Account</label>
            <select
              id="to-account"
              className="input-field"
              value={toAccount}
              onChange={(event) => setToAccount(event.target.value)}
            >
              {toAccounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="transfer-amount">Amount</label>
            <input
              id="transfer-amount"
              type="number"
              min="1"
              step="1"
              placeholder="Enter transfer amount"
              className="input-field"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>

          <div>
            <label htmlFor="transfer-remarks">Remarks</label>
            <input
              id="transfer-remarks"
              type="text"
              placeholder="Add remarks (optional)"
              className="input-field"
              value={remarks}
              onChange={(event) => setRemarks(event.target.value)}
            />
          </div>
        </div>

        <button className="primary-btn" onClick={handleOpenConfirm} disabled={isSubmitting}>
          {isSubmitting ? "Processing..." : "Continue"}
        </button>

        <p className="transfer-detail">Available Balance: ₹{balance.toLocaleString("en-IN")}</p>
        <div className="limit-bar">
          <div className="limit-bar-fill" style={{ width: `${limitProgress}%` }}></div>
        </div>
        <p className="transfer-detail">Daily Limit Used: ₹{usedToday.toLocaleString("en-IN")} / ₹{dailyLimit.toLocaleString("en-IN")}</p>

        {message && <p className="status-message">{message}</p>}
      </section>

      {showConfirmModal && (
        <div className="confirm-overlay" onClick={() => setShowConfirmModal(false)}>
          <div className="confirm-modal" onClick={(event) => event.stopPropagation()}>
            <h2>Confirm Transfer</h2>
            <p>From: {selectedFromAccount.label}</p>
            <p>Amount: ₹{pendingAmount.toLocaleString("en-IN")}</p>
            <p>Remarks: {remarks.trim() ? remarks : "NA"}</p>
            <div className="confirm-actions">
              <button className="secondary-btn" onClick={() => setShowConfirmModal(false)}>
                Cancel
              </button>
              <button className="primary-btn" onClick={processTransfer}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <PinModal
        isOpen={showPinModal}
        onClose={() => setShowPinModal(false)}
        onVerify={handlePinVerify}
      />
    </div>
  );
}
