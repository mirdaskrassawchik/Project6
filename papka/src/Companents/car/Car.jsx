import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Car.css";

import car1 from "../../assets/car.1.webp";
import car2 from "../../assets/car.2.jpg";
import car3 from "../../assets/car.3.webp";
import car4 from "../../assets/car.4.webp";

export default function Car() {
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);

  // Сүрөттөрдүн массиви
  const images = [car1, car2, car3, car4];

  // Машинанын мүнөздөмөлөрү
  const carSpecs = {
    model: "Toyota Camry 2023",
    type: "Седан",
    engine: "2.5L 4-cylinder",
    transmission: "8-speed Automatic",
    fuel: "Бензин",
    seats: "5",
    luggage: "429 L",
    features: ["Кондиционер", "Bluetooth", "Камера", "Круиз-контроль"],
    pricePerDay: "$45",
    pricePerWeek: "$280"
  };

  return (
    <div className="car-container">
      <div className="car-card">
        <div className="car-grid">
          <div className="car-image-section">
            <div className="car-main-image">
              <img 
                src={images[activeImage]} 
                alt={carSpecs.model} 
                className="image-full" 
              />
            </div>

            <div className="car-thumbnail-grid">
              {images.map((src, i) => (
                <div 
                  key={i} 
                  className={`car-thumbnail ${activeImage === i ? 'car-thumbnail-active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img 
                    src={src} 
                    alt={`${carSpecs.model} ${i + 1}`} 
                    className="image-full" 
                  />
                </div>
              ))}
            </div>
          </div>
          
          <div className="car-details-section">
            <div>
              <h1 className="car-title">{carSpecs.model}</h1>
              <p className="car-subtitle">{carSpecs.type}</p>

              <div className="car-rating-section">
                <div className="car-stars">
                  <span className="car-star">★</span>
                  <span className="car-star">★</span>
                  <span className="car-star">★</span>
                  <span className="car-star">★</span>
                  <span className="car-star">★</span>
                </div>
                <span className="car-rating-text">4.8 (124 сын-пикир)</span>
              </div>

              <section className="car-description-section">
                <h2 className="car-section-title">Кыскача маалымат</h2>
                <p className="car-description-text">
                  Toyota Camry - ишенимдүү жана комфорттуу седан, шаардык жана узак сапарлар үчүн идеалдуу. 
                  Жакшы отун экономиясы, заманбап коопсуздук системалары жана жогорку комфорт менен жабдылган.
                </p>
              </section>

              <section className="car-specs-grid">
                <div className="car-spec-item">
                  <span className="car-spec-icon">⚙️</span>
                  <div>
                    <p className="car-spec-label">Кубаттуулугу</p>
                    <p className="car-spec-value">{carSpecs.engine}</p>
                  </div>
                </div>
                <div className="car-spec-item">
                  <span className="car-spec-icon">🔧</span>
                  <div>
                    <p className="car-spec-label">Трансмиссия</p>
                    <p className="car-spec-value">{carSpecs.transmission}</p>
                  </div>
                </div>
                <div className="car-spec-item">
                  <span className="car-spec-icon">⛽</span>
                  <div>
                    <p className="car-spec-label">Отун</p>
                    <p className="car-spec-value">{carSpecs.fuel}</p>
                  </div>
                </div>
                <div className="car-spec-item">
                  <span className="car-spec-icon">👥</span>
                  <div>
                    <p className="car-spec-label">Орундар</p>
                    <p className="car-spec-value">{carSpecs.seats}</p>
                  </div>
                </div>
                <div className="car-spec-item">
                  <span className="car-spec-icon">🧳</span>
                  <div>
                    <p className="car-spec-label">Багаж</p>
                    <p className="car-spec-value">{carSpecs.luggage}</p>
                  </div>
                </div>
              </section>

              <section className="car-features-section">
                <h3 className="car-section-title">Жабдылган өзгөчөлүктөр</h3>
                <div className="car-features-list">
                  {carSpecs.features.map((feature, index) => (
                    <span key={index} className="car-feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>
              </section>

              <section className="car-price-section">
                <h3 className="car-price-title">Аренда тариф</h3>
                <div className="car-price-grid">
                  <div className="car-price-item">
                    <p className="car-price-label">Күнүмдүк</p>
                    <p className="car-price-amount">{carSpecs.pricePerDay}</p>
                  </div>
                  <div className="car-price-item">
                    <p className="car-price-label">Апталык</p>
                    <p className="car-price-amount">{carSpecs.pricePerWeek}</p>
                  </div>
                </div>
                <p className="car-price-note">* Бардык тарифтерге КДС кошулган</p>
              </section>
            </div>

            <div className="car-button-group">
              <button
                onClick={() => navigate("/booking", { state: { vehicle: carSpecs, type: 'car' } })}
                className="car-btn-primary"
              >
                <span className="car-btn-icon">📅</span>
                Брондоо
              </button>

              <button
                onClick={() => window.open(images[activeImage], "_blank")}
                className="car-btn-secondary"
              >
                <span className="car-btn-icon">🔍</span>
                Сүрөттү чоңойтуу
              </button>

              <button
                onClick={() => navigate("/contact")}
                className="car-btn-outline"
              >
                <span className="car-btn-icon">📞</span>
                Суроо берүү
              </button>
            </div>
          </div>
        </div>
        
        <div className="car-technical-section">
          <h4 className="car-technical-title">Толук техникалык мүнөздөмө</h4>
          <table className="car-spec-table">
            <tbody>
              <tr className="car-table-row">
                <td className="car-table-cell">Модел</td>
                <td className="car-table-cell car-table-value">{carSpecs.model}</td>
              </tr>
              <tr className="car-table-row">
                <td className="car-table-cell">Түрү</td>
                <td className="car-table-cell car-table-value">{carSpecs.type}</td>
              </tr>
              <tr className="car-table-row">
                <td className="car-table-cell">Кубаттуулугу</td>
                <td className="car-table-cell car-table-value">{carSpecs.engine}</td>
              </tr>
              <tr className="car-table-row">
                <td className="car-table-cell">Трансмиссия</td>
                <td className="car-table-cell car-table-value">{carSpecs.transmission}</td>
              </tr>
              <tr className="car-table-row">
                <td className="car-table-cell">Отун</td>
                <td className="car-table-cell car-table-value">{carSpecs.fuel}</td>
              </tr>
              <tr className="car-table-row">
                <td className="car-table-cell">Орундар</td>
                <td className="car-table-cell car-table-value">{carSpecs.seats}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}