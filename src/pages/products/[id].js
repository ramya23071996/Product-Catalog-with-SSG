import { useRouter } from 'next/router';
import products from '../../data/products';

export async function getStaticPaths() {
  const paths = products.map((product) => ({
    params: { id: product.id },
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const product = products.find((p) => p.id === params.id);

  return { props: { product } };
}

export default function Product({ product }) {
  const router = useRouter();

  if (router.isFallback) {
    return <div>Loading...</div>;
  }

  if (!product) {
    return <div>Product not found.</div>;
  }

  return (
    <>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} width={300} />
      <p>{product.description}</p>
      <p>Price: ${product.price.toFixed(2)}</p>
      <a href="/">Back to Catalog</a>
    </>
  );
}
