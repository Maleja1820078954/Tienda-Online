import React from "react";
import "./Nosotros.css";

function Nosotros() {
  const cards = [
    {
      title: "Significado del Nombre",
      description:
        "NovaShop representa innovación y calidad en productos de moda, joyería y tecnología, buscando siempre ofrecer lo mejor a nuestros clientes.",
      icon: "🌟",
    },
    {
      title: "Misión",
      description:
        "Brindar productos seleccionados cuidadosamente, combinando estilo, funcionalidad y calidad, para mejorar la experiencia de compra de nuestros clientes.",
      icon: "🎯",
    },
    {
      title: "Visión",
      description:
        "Ser una tienda reconocida por su excelencia, innovación y confianza, consolidándonos como referente en moda, joyería y tecnología a nivel nacional.",
      icon: "🚀",
    },
  ];

  return (
    <section className="nosotros-section" id="nosotros">
      <h2>Nosotros</h2>
      <div className="nosotros-cards">
        {cards.map((card, index) => (
          <div className="nosotros-card" key={index}>
            <div className="icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Nosotros;
