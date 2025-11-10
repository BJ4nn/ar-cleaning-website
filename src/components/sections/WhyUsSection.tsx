const benefits = [
  {
    icon: "🛡️",
    title: "Zdravé prostredie",
    description: "Profesionálne odstránenie alergénov a baktérií",
  },
  {
    icon: "⚡",
    title: "Moderné objednávanie",
    description: "Online rezervácia bez telefonovania a čakania",
  },
  {
    icon: "🏆",
    title: "Maximálna kvalita",
    description: "Profesionálne vybavenie a overené postupy",
  },
] as const;

export default function WhyUsSection() {
  return (
    <section id="why-us" className="why-us">
      <div className="container">
        <h2>Prečo si vybrať AR Cleaning?</h2>
        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="benefit-card">
              <div className="benefit-icon" aria-hidden="true">
                {benefit.icon}
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
