const faqItems = [
  {
    question: "Ako si objednať naše služby?",
    answer:
      "Jednoducho online! Vyberte služby v kalkulačke, pridajte do košíka a rezervujte si termín v kalendári. Žiadne telefonovanie - všetko pohodlne z domu.",
  },
  {
    question: "Kedy môžem opäť používať nábytok?",
    answer:
      "Schnutie trvá priemerne 6-12 hodín. Závisí to od materiálu, druhu čisteného nábytku a taktiež od počasia.",
  },
  {
    question: "Je čistenie bezpečné pre deti?",
    answer:
      "Používame hypoalergénne prostriedky bezpečné pre celú rodinu. Všetky produkty sú certifikované a šetrné.",
  },
  {
    question: "Musím byť doma počas tepovanie?",
    answer:
      "Váš čas je drahocenný. Stačí nám umožniť vstup a môžete pokračovať vo svojich aktivitách.",
  },
] as const;

export default function FaqSection() {
  return (
    <section id="faq" className="faq">
      <div className="container">
        <h2>Často kladené otázky</h2>
        <div className="faq-grid">
          {faqItems.map((item) => (
            <div key={item.question} className="faq-item">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
