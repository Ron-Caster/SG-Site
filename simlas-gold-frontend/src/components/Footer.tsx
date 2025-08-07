
import React from 'react';
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer style={{ backgroundColor: '#f1f1f1', padding: '1rem', textAlign: 'center', position: 'relative', bottom: 0, width: '100%' }}>
      <div style={{ marginBottom: '1rem' }}>
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" style={{ margin: '0 1rem', color: '#333' }}>
          <FaInstagram size={24} />
        </a>
        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" style={{ margin: '0 1rem', color: '#333' }}>
          <FaFacebook size={24} />
        </a>
        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 1rem', color: '#333' }}>
          <FaWhatsapp size={24} />
        </a>
      </div>
      <p>&copy; 2025 Simla's Gold. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
