const products = [
  {
    id: 1,
    name: "Mercedes-Benz E 320 Avantgarde",
    category: "Бизнес-седан",
    price: 38000,
    description: "Седан в комплектации Avantgarde с ровной тягой и комфортной подвеской.",
    isAvailable: true,
  },
  {
    id: 2,
    name: "BMW 530i Touring",
    category: "Универсал",
    price: 32500,
    description: "Динамичный универсал с вместительным багажником и хорошей управляемостью.",
    isAvailable: true,
  },
  {
    id: 3,
    name: "Audi A6 3.0 TDI",
    category: "Бизнес-седан",
    price: 35000,
    description: "Уверенный авто на каждый день с тяговитым двигателем и спокойным характером.",
    isAvailable: false,
  },
];

export async function GET() {
  return Response.json(products);
}