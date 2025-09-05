import React from 'react';
import './Navbar.css';
import Search from './Search'; // Importa el componente visual

function Navbar() {
  return (
    <header className="navbar-container">
      <h1 className="logo">NovaShop</h1>

      {/* Aquí agregamos el buscador visual */}
      <Search />

      <nav className="navbar">
        <ul>
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#productos">Productos</a></li>
          <li><a href="#nosotros">Nosotros</a></li>
          <li><a href="#contacto-footer">Contacto</a></li>
        <div className="cart-icon">🛒</div>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;