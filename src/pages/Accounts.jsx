const accounts = [
  {
    type: "Savings Account",
    number: "XXXXXX8942",
    balance: "₹2,48,500",
    status: "Active",
    statusType: "active",
  },
  {
    type: "Current Account",
    number: "XXXXXX3371",
    balance: "₹1,64,200",
    status: "Active",
    statusType: "active",
  },
  {
    type: "Fixed Deposit",
    number: "FD-XX-2049",
    balance: "₹8,50,000",
    status: "Maturing in 92 days",
    statusType: "warning",
  },
];

export default function Accounts() {
  return (
    <div className="container accounts-page">
      <header className="accounts-header">
        <h1>My Accounts</h1>
        <p>Overview of all linked bank accounts and deposit products.</p>
      </header>

      <section className="accounts-grid">
        {accounts.map((account) => (
          <article key={account.type} className="account-card">
            <div className="account-card-head">
              <h2>{account.type}</h2>
              <span className={`status-badge ${account.statusType}`}>{account.status}</span>
            </div>

            <div className="account-row">
              <p>Account Number</p>
              <strong>{account.number}</strong>
            </div>

            <div className="account-row">
              <p>Available Balance</p>
              <strong className="account-balance-value">{account.balance}</strong>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
