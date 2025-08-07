import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import ProductCard from './ProductCard';

interface Product {
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  featured?: boolean;
}

interface FeaturedCarouselProps {
  onProductClick: (product: Product) => void;
}

const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({ onProductClick }) => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('/products.json')
      .then((response) => response.json())
      .then((data) => {
        const featured = data.filter((product: Product) => product.featured);
        setFeaturedProducts(featured);
      });
  }, []);

  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "60px",
    slidesToShow: 3,
    speed: 500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1
        }
      }
    ]
  };

  return (
    <section style={{ marginBottom: '3rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Featured Products</h2>
      <Slider {...settings}>
        {featuredProducts.map((product, index) => (
          <div key={index}>
            <ProductCard product={product} onProductClick={onProductClick} disableHover />
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default FeaturedCarousel;