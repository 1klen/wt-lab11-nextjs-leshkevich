import Link from "next/link";

export default function About() {
  return (
    <main className="page-shell">
      <Link href="/" className="back-link">
        ← На главную
      </Link>

      <section className="hero-card" style={{ marginTop: 14 }}>
        <span className="hero-badge">О проекте</span>
        <h1 className="hero-title">О приложении</h1>
        <p className="hero-subtitle">
          Это учебное приложение по дисциплине «Web-технологии», адаптированное под каталог автомобилей.
        </p>
        <p className="hero-subtitle" style={{ marginBottom: 0 }}>
          Приложение разработано с использованием Next.js (App Router, серверные компоненты и Route Handlers).
        </p>
      </section>
    </main>
  );
}