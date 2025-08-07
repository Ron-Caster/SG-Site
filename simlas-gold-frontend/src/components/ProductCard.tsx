
import React from 'react';

interface Product {
  name: string;
  description: string;
  price: string;
  image: string;
}

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  disableHover?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick, disableHover }) => {
  const handleBuyClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click event from firing
    const message = `I'm interested in buying the ${product.name}.`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div 
      style={{
        border: '1px solid #444',
        borderRadius: '10px',
        padding: '1rem',
        textAlign: 'center',
        cursor: 'pointer',
        background: '#2a2a2a',
        color: 'white',
        transition: disableHover ? 'none' : 'transform 0.3s ease, box-shadow 0.3s ease'
      }}
      onClick={() => onProductClick(product)}
      onMouseEnter={(e) => {
        if (!disableHover) {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.5)';
        }
      }}
      onMouseLeave={(e) => {
        if (!disableHover) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }
      }}
    >
      <div style={{ width: '100%', height: '250px', backgroundColor: '#3a3a3a', borderRadius: '5px', overflow: 'hidden' }}>
        <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <h3 style={{ marginTop: '1rem', fontSize: '1.5rem' }}>{product.name}</h3>
      <p style={{ color: '#ffd700', fontSize: '1.2rem', margin: '0.5rem 0' }}>{product.price}</p>
      <button 
        onClick={handleBuyClick}
        style={{
          background: '#ffd700',
          color: '#2a2a2a',
          border: 'none',
          padding: '0.75rem 1.5rem',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '1rem',
          fontWeight: 'bold',
          transition: 'background 0.3s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = '#e6c300'}
        onMouseLeave={(e) => e.currentTarget.style.background = '#ffd700'}
      >
        Buy Now
      </button>
    </div>
  );
};

export default ProductCard;
