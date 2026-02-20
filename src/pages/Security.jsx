import PublicNavbar from "../components/PublicNavbar";
import PublicFooter from "../components/PublicFooter";

const controls = [
  {
    title: "Adaptive Authentication",
    description: "High-risk actions trigger additional checks including OTP and device validation.",
  },
  {
    title: "24x7 Fraud Monitoring",
    description: "Live risk engines monitor unusual behavior and stop suspicious transactions quickly.",
  },
  {
    title: "Data Protection Standards",
    description: "End-to-end encryption and secure storage practices protect customer identity and account data.",
  },
];

export default function Security() {
  return (
    <div className="home-page">
      <PublicNavbar />

      <main className="home-main">
        <section className="home-hero">
          <p className="home-tag">Security</p>
          <h1>Enterprise-grade security controls across every banking interaction.</h1>
          <p>
            FinBank follows a zero-trust approach with layered controls to protect accounts, transactions,
            and personal information.
          </p>
        </section>

        <section className="home-section">
          <h2>Protection Framework</h2>
          <div className="home-grid-3">
            {controls.map((control) => (
              <article key={control.title} className="home-card">
                <h3>{control.title}</h3>
                <p>{control.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
