
import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header style={{ backgroundColor: 'gold', padding: '1rem', textAlign: 'center' }}>
      <h2>Simla's Gold</h2>
      <nav>
        <Link to="/" style={{ margin: '0 1rem' }}>Home</Link>
        <Link to="/category/necklaces" style={{ margin: '0 1rem' }}>Necklaces</Link>
        <Link to="/category/earrings" style={{ margin: '0 1rem' }}>Earrings</Link>
        <Link to="/category/rings" style={{ margin: '0 1rem' }}>Rings</Link>
        <Link to="/category/bracelets" style={{ margin: '0 1rem' }}>Bracelets</Link>
      </nav>
    </header>
  );
};

export default Header;
