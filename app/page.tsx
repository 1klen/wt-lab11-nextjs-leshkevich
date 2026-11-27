import Link from "next/link";

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero-card">
        <span className="hero-badge">WT-11 • Next.js</span>
        <h1 className="hero-title">Web-технологии</h1>
        <p className="hero-subtitle">
          Обзорная работа по Next.js — каталог автомобилей и серверные маршруты.
        </p>

        <nav className="nav-cards" aria-label="Основная навигация">
          <Link href="/about" className="nav-card">
            <span className="nav-card__title">О приложении →</span>
            <span className="nav-card__desc">
              Сведения о лабораторной работе и архитектуре Next.js
            </span>
          </Link>

          <Link href="/products" className="nav-card nav-card--primary">
            <span className="nav-card__title">Автомобили / Каталог →</span>
            <span className="nav-card__desc">
              Список моделей, цены в BYN, статус наличия и выбор авто
            </span>
          </Link>
        </nav>
      </section>
    </main>
  );
}