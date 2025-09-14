import React from 'react';
import './Footer.css'; // Создадим отдельный файл стилей

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">Аренда автомобилей</h3>
          <p className="footer-description">
            Надежный сервис аренды автомобилей в Таиланде
          </p>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-subtitle">Контакты</h4>
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <a href="tel:+66846367032" className="contact-link">
              +66 (84) 636 7032
            </a>
          </div>
          <div className="contact-item">
            <span className="contact-icon">✉️</span>
            <span>info@rentalservice.com</span>
          </div>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-subtitle">Адрес</h4>
          <p>Паттайя, Таиланд</p>
          <p>Ул. Примерная, 123</p>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-subtitle">Информация</h4>
          <ul className="footer-links">
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#about">О компании</a></li>
            <li><a href="#terms">Условия аренды</a></li>
            <li><a href="#privacy">Политика конфиденциальности</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-subtitle">Социальные сети</h4>
          <div className="social-icons">
            <a href="#" className="social-icon">📘</a>
            <a href="#" className="social-icon">📸</a>
            <a href="#" className="social-icon">📱</a>
            <a href="#" className="social-icon">💬</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; 2024 Rental Service. Все права защищены.</p>
          <div className="payment-methods">
            <span>💳</span>
            <span>💳</span>
            <span>💳</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;