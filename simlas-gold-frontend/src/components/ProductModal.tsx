import React, { useEffect } from 'react';

interface ProductModalProps {
  product: {
    name: string;
    description: string;
    price: string;
    image: string;
  };
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const handleBuyClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click event from firing
    const message = `I'm interested in buying the ${product.name}.`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        backgroundColor: 'rgba(0, 0, 0, 0.7)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        zIndex: 1000,
        overflow: 'hidden'
      }}
      onClick={onClose}
    >
      <style>
        {`
          @keyframes glowing {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
      <div 
        style={{ 
          background: 'linear-gradient(45deg, #2a2a2a, #3a3a3a, #2a2a2a)',
          backgroundSize: '200% 200%',
          animation: 'glowing 10s ease infinite',
          color: 'white',
          padding: '2rem', 
          borderRadius: '10px', 
          maxWidth: '600px', 
          width: '90%',
          position: 'relative',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
          border: '1px solid #444',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          style={{ 
            position: 'absolute', 
            top: '15px', 
            right: '15px', 
            background: 'transparent', 
            border: 'none', 
            color: 'white', 
            fontSize: '1.5rem', 
            cursor: 'pointer' 
          }}
        >
          &times;
        </button>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ 
              width: '100%', 
              maxHeight: '400px',
              objectFit: 'contain', 
              borderRadius: '5px',
              marginBottom: '1.5rem'
            }} 
          />
          <h2 style={{ marginBottom: '1rem', fontSize: '2rem', textAlign: 'center' }}>{product.name}</h2>
          <p style={{ marginBottom: '1.5rem', textAlign: 'center', fontSize: '1.1rem' }}>{product.description}</p>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffd700' }}>{product.price}</p>
          <button
            onClick={handleBuyClick}
            style={{
              backgroundColor: '#ffd700',
              color: '#2a2a2a',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold',
              marginTop: '1.5rem',
              transition: 'background-color 0.3s ease',
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#e6c300'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#ffd700'}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
