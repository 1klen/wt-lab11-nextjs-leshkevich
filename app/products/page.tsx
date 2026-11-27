import Link from "next/link";
import { headers } from "next/headers";
import ProductCard from "../components/ProductCard";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  isAvailable: boolean;
};

async function getProducts(): Promise<Product[]> {
  const h = await headers();
  const host = h.get("host") || "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";

  const response = await fetch(`${protocol}://${host}/api/products`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Не удалось загрузить данные с /api/products");
  }

  return response.json();
}

export default async function Products() {
  const products = await getProducts();

  return (
    <main className="page-shell">
      <div className="page-header">
        <div>
          <Link href="/" className="back-link">
            ← На главную
          </Link>
          <h1 className="page-title">Автомобили / Каталог</h1>
        </div>
      </div>

      <div className="cars-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            category={product.category}
            price={product.price}
            description={product.description}
            isAvailable={product.isAvailable}
          />
        ))}
      </div>
    </main>
  );
}