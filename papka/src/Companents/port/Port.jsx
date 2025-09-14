import React from 'react';
import './port.css';

export default function Port() {
  return (
    <div className="portfolio-container">
      {/* Hero Section */}
      <section className="portfolio-hero">
        <div className="hero-content">
          <h1 className="hero-title">АРЕНДА АВТОМОБИЛЕЙ В ПАТТАЙЕ</h1>
          <p className="hero-subtitle">
            Качественные автомобили по доступным ценам для вашего комфортного путешествия
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="portfolio-intro">
        <div className="intro-content">
          <p>
            Возвращаясь из путешествия, туристы везут на родину и милые безделушки, напоминающие об отпуске, 
            и эксклюзивные подарки родным и любимым людям, символизирующие страну, выбранную для отпуска.
          </p>
          <p>
            Не являются исключением и туристы, отдыхавшие в Паттайе. Таиланд – удивительная страна с многовековой 
            историей и самобытной культурой. Покупая сувениры в Паттайе, отдыхающие стремятся увезти с собой 
            частицу этого удивительного мира, чтобы сохранить воспоминания об отдыхе на долгие годы.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="portfolio-stats">
        <h2 className="stats-title">ПОЧЕМУ ВЫБИРАЮТ НАС</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">10+</div>
            <div className="stat-label">работников</div>
            <div className="stat-description">Профессиональных сотрудников, готовых помочь 24/7</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-number">100</div>
            <div className="stat-label">Автомобилей в парке</div>
            <div className="stat-description">Различных классов от эконом до премиум</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-number">15000+</div>
            <div className="stat-label">Довольных клиентов</div>
            <div className="stat-description">Которые доверили нам свой отдых</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="portfolio-services">
        <h2 className="services-title">НАШИ УСЛУГИ</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🚗</div>
            <h3>Аренда автомобилей</h3>
            <p>Широкий выбор автомобилей различных классов с полной страховкой</p>
          </div>
          
          <div className="service-card">
            <div className="service-icon">🏍️</div>
            <h3>Аренда мотоциклов</h3>
            <p>Надежные мотоциклы для комфортного передвижения по городу</p>
          </div>
          
          <div className="service-card">
            <div className="service-icon">🚙</div>
            <h3>Трансферы</h3>
            <p>Комфортабельные трансферы из аэропорта и между городами</p>
          </div>
          
          <div className="service-card">
            <div className="service-icon">🧭</div>
            <h3>Навигация</h3>
            <p>Бесплатные GPS навигаторы с русской озвучкой</p>
          </div>
        </div>
      </section>

      {/* Car Fleet Section */}
      <section className="portfolio-fleet">
        <h2 className="fleet-title">НАШ АВТОПАРК</h2>
        <div className="fleet-grid">
          <div className="car-card">
            <div className="car-image">🚗</div>
            <div className="car-info">
              <h3>Эконом класс</h3>
              <p>От 800 бат/день</p>
              <ul>
                <li>Toyota Yaris</li>
                <li>Honda City</li>
                <li>Mazda 2</li>
              </ul>
            </div>
          </div>
          
          <div className="car-card">
            <div className="car-image">🚙</div>
            <div className="car-info">
              <h3>Средний класс</h3>
              <p>От 1200 бат/день</p>
              <ul>
                <li>Toyota Corolla</li>
                <li>Honda Civic</li>
                <li>Nissan Almera</li>
              </ul>
            </div>
          </div>
          
          <div className="car-card">
            <div className="car-image">🚘</div>
            <div className="car-info">
              <h3>Премиум класс</h3>
              <p>От 2500 бат/день</p>
              <ul>
                <li>BMW 5 Series</li>
                <li>Mercedes E-Class</li>
                <li>Toyota Camry</li>
              </ul>
            </div>
          </div>
          
          <div className="car-card">
            <div className="car-image">🚐</div>
            <div className="car-info">
              <h3>Внедорожники</h3>
              <p>От 1800 бат/день</p>
              <ul>
                <li>Toyota Fortuner</li>
                <li>Honda CR-V</li>
                <li>Mitsubishi Pajero</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="portfolio-testimonials">
        <h2 className="testimonials-title">ОТЗЫВЫ КЛИЕНТОВ</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-text">
              "Отличный сервис! Брали машину на неделю, все было perfectly. 
              Машина в идеальном состоянии, полный бак бензина. Обязательно будем рекомендовать!"
            </div>
            <div className="testimonial-author">
              <strong>Анна и Михаил</strong>
              <span>Москва, Россия</span>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-text">
              "Второй раз арендуем у этих ребят. Все честно, прозрачно, без скрытых платежей. 
              Помогли с маршрутом по острову. Спасибо за отличный сервис!"
            </div>
            <div className="testimonial-author">
              <strong>Дмитрий</strong>
              <span>Киев, Украина</span>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-text">
              "Брали SUV для поездки по острову. Машина отличная, все работает. 
              Страховка comprehensive, можно ездить спокойно. Цены адекватные для Таиланда."
            </div>
            <div className="testimonial-author">
              <strong>Сергей</strong>
              <span>Минск, Беларусь</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="portfolio-cta">
        <div className="cta-content">
          <h2>ГОТОВЫ НАЧАТЬ ПУТЕШЕСТВИЕ?</h2>
          <p>Забронируйте автомобиль прямо сейчас и получите 5% скидку по промокоду WELCOME5</p>
          <button className="cta-button">ЗАБРОНИРОВАТЬ АВТОМОБИЛЬ</button>
        </div>
      </section>
    </div>
  );
}