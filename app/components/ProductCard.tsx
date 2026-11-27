"use client";

import { useState } from "react";

type ProductCardProps = {
  name: string;
  category: string;
  price: number;
  description: string;
  isAvailable: boolean;
};

export default function ProductCard({
  name,
  category,
  price,
  description,
  isAvailable,
}: ProductCardProps) {
  const [selected, setSelected] = useState(false);

  return (
    <article className="car-card">
      <div className="car-card__top">
        <span className="car-card__badge">{category}</span>
        <span
          className={`car-card__status ${
            isAvailable ? "car-card__status--ok" : "car-card__status--no"
          }`}
        >
          {isAvailable ? "В наличии" : "Недоступен"}
        </span>
      </div>

      <h2 className="car-card__title">{name}</h2>
      <p className="car-card__desc">{description}</p>

      <div className="car-card__footer">
        <strong className="car-card__price">{price.toLocaleString("ru-RU")} BYN</strong>
        <button
          type="button"
          className={`car-card__btn ${selected ? "car-card__btn--active" : ""}`}
          disabled={!isAvailable}
          onClick={() => setSelected((prev) => !prev)}
        >
          {!isAvailable
            ? "Недоступно"
            : selected
              ? "Выбрано ✓"
              : "Выбрать"}
        </button>
      </div>
    </article>
  );
}