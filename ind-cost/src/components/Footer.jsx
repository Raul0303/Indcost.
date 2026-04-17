import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="footer-socials">
        <a href="#"><i className="fab fa-instagram"></i></a>
        <a href="#"><i className="fab fa-twitter"></i></a>
        <a href="#"><i className="fab fa-facebook-f"></i></a>
      </div>
      <div className="footer-links">
        <a href="#">Home</a>
        <a href="#">Serviços</a>
        <a href="#">Sobre</a>
        <a href="#">Termos</a>
        <a href="#">Políticas de privacidade</a>
      </div>
      <div className="footer-copy">
        &copy; 2026 indcost. Todos os direitos reservados.
      </div>
    </footer>
  );
}