import { Product } from "./Product";

const products = [
  { id: 1, name: "Wireless Headphones", price: "1500" },
  { id: 2, name: "Wireless Earphones", price: "3500" },
  { id: 3, name: "Wireless Mouse", price: "500" },
  { id: 4, name: "Ultra-edge Laptop", price: "35000" },
];

export function Products() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "10px",
      }}
    >
      {products.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </div>
  );
}
