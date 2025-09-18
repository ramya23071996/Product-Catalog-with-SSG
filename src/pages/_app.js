import '../styles/globals.css';

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <header style={{ padding: '1rem', background: '#eee', textAlign: 'center' }}>
        <h1>My Product Catalog</h1>
        <nav>
          <a href="/" style={{ marginRight: '1rem' }}>Home</a>
        </nav>
      </header>
      <main style={{ padding: '1rem' }}>
        <Component {...pageProps} />
      </main>
      <footer style={{ padding: '1rem', background: '#eee', textAlign: 'center' }}>
        &copy; 2025 My Product Catalog
      </footer>
    </>
  );
}
