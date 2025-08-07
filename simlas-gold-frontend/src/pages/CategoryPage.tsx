import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

interface Product {
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}

const CategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('/products.json')
      .then((response) => response.json())
      .then((data) => {
        const filteredProducts = data.filter(
          (product: Product) => product.category === categoryName
        );
        setProducts(filteredProducts);
      });
  }, [categoryName]);

  return (
    <div>
      <Header />
      <main style={{ padding: '2rem' }}>
        <h1 style={{ textAlign: 'center' }}>{categoryName}</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          {products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;
