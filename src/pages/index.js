import Link from 'next/link';
import products from '../data/products';

export default function Home() {
  return (
    <>
      <h2>Product Catalog</h2>
      <ul>
        {products.map((prod) => (
          <li key={prod.id}>
            <Link href={`/products/${prod.id}`}>{prod.name}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
