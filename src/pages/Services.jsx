import PublicNavbar from "../components/PublicNavbar";
import PublicFooter from "../components/PublicFooter";

const services = [
  {
    title: "Personal Banking",
    points: ["Savings and salary accounts", "Debit and credit cards", "Goal-based deposits"],
  },
  {
    title: "Business Banking",
    points: ["Current accounts and bulk payments", "Payroll and vendor disbursement", "Collection and reconciliation tools"],
  },
  {
    title: "Lending & Credit",
    points: ["Home and vehicle loans", "Business credit lines", "Pre-approved EMI options"],
  },
];

export default function Services() {
  return (
    <div className="home-page">
      <PublicNavbar />

      <main className="home-main">
        <section className="home-hero">
          <p className="home-tag">Our Services</p>
          <h1>Complete banking services for personal and business needs.</h1>
          <p>
            From daily banking to long-term credit and investment products, FinBank offers structured, reliable,
            and scalable financial services.
          </p>
        </section>

        <section className="home-section">
          <h2>Service Portfolio</h2>
          <div className="home-grid-3">
            {services.map((service) => (
              <article key={service.title} className="home-card">
                <h3>{service.title}</h3>
                <ul className="home-list">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
