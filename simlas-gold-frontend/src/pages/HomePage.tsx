
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import FeaturedCarousel from '../components/FeaturedCarousel';
import ProductModal from '../components/ProductModal';

interface Product {
  name: string;
  description: string;
  price: string;
  image: string;
}

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetch('/products.json')
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div>
      <Header />
      <main style={{ padding: '2rem' }}>
        <h1 style={{ textAlign: 'center' }}>Welcome to Simla's Gold</h1>

        <FeaturedCarousel onProductClick={handleProductClick} />

        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>All Products</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            {products.map((product, index) => (
              <ProductCard key={index} product={product} onProductClick={handleProductClick} />
            ))}
          </div>
        </section>

        <section>
          <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Shop by Category</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            <Link to="/category/necklaces" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ border: '1px solid #ccc', padding: '1rem', textAlign: 'center', cursor: 'pointer' }}>
                <h3>Necklaces</h3>
              </div>
            </Link>
            <Link to="/category/earrings" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ border: '1px solid #ccc', padding: '1rem', textAlign: 'center', cursor: 'pointer' }}>
                <h3>Earrings</h3>
              </div>
            </Link>
            <Link to="/category/rings" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ border: '1px solid #ccc', padding: '1rem', textAlign: 'center', cursor: 'pointer' }}>
                <h3>Rings</h3>
              </div>
            </Link>
            <Link to="/category/bracelets" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ border: '1px solid #ccc', padding: '1rem', textAlign: 'center', cursor: 'pointer' }}>
                <h3>Bracelets</h3>
              </div>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      {selectedProduct && <ProductModal product={selectedProduct} onClose={handleCloseModal} />}
    </div>
  );
};

export default HomePage;
