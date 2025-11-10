const steps = [
  {
    icon: "🧾",
    title: "Vyberte služby",
    description: "V kalkulačke si zvolíte, čo potrebujete vyčistiť.",
  },
  {
    icon: "🗓️",
    title: "Rezervujte termín",
    description: "Zobrazíme dostupné časy a okamžite potvrdíme objednávku.",
  },
  {
    icon: "✨",
    title: "Profesionálne čistenie",
    description: "Náš technik príde načas, prinesie vybavenie a zanechá čisto.",
  },
] as const;

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <h2>Ako to funguje</h2>
        <div className="steps-grid">
          {steps.map((step) => (
            <div key={step.title} className="step-card">
              <div className="step-icon" aria-hidden="true">
                {step.icon}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
