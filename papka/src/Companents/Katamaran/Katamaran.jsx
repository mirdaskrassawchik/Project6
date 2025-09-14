import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Katamaran.css";
import katamaran1 from "../../assets/katamaran.1.webp";
import katamaran2 from "../../assets/katamaran.2.webp";
import katamaran3 from "../../assets/katamaran.3.webp";
import katamaran4 from "../../assets/katamaran.4.webp";
export default function Katamaran() {
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);

  const images = [katamaran1, katamaran2, katamaran3, katamaran4];

  const katamaranSpecs = {
    model: "Lagoon 42",
    type: "Яхта-катамаран",
    year: "2023",
    length: "12.8 м",
    width: "7.7 м",
    capacity: "10 адам",
    cabins: "4 каюта",
    bathrooms: "4",
    engine: "2x Yanmar 45HP",
    fuel: "Дизель",
    features: ["Кондиционер", "ТВ", "Музыка системасы", "Тент", "Шлюпка"],
    pricePerDay: "$1200",
    pricePerWeek: "$7500"
  };

  return (
    <div className="katamaran-container">
      <div className="katamaran-card">
        <div className="katamaran-grid">
          <div className="katamaran-image-section">
            <div className="katamaran-main-image">
              <img 
                src={images[activeImage]} 
                alt={katamaranSpecs.model} 
                className="image-full" 
              />
              <div className="katamaran-badge">Premium</div>
            </div>

            <div className="katamaran-thumbnail-grid">
              {images.map((src, i) => (
                <div 
                  key={i} 
                  className={`katamaran-thumbnail ${activeImage === i ? 'katamaran-thumbnail-active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img 
                    src={src} 
                    alt={`${katamaranSpecs.model} ${i + 1}`} 
                    className="image-full" 
                  />
                </div>
              ))}
            </div>
          </div>
          
          <div className="katamaran-details-section">
            <div>
              <div className="katamaran-header">
                <h1 className="katamaran-title">{katamaranSpecs.model}</h1>
                <span className="katamaran-year">{katamaranSpecs.year}</span>
              </div>
              <p className="katamaran-subtitle">{katamaranSpecs.type}</p>

              <div className="katamaran-rating-section">
                <div className="katamaran-stars">
                  <span className="katamaran-star">★</span>
                  <span className="katamaran-star">★</span>
                  <span className="katamaran-star">★</span>
                  <span className="katamaran-star">★</span>
                  <span className="katamaran-star">★</span>
                </div>
                <span className="katamaran-rating-text">5.0 (89 сын-пикир)</span>
              </div>

              <section className="katamaran-description-section">
                <h2 className="katamaran-section-title">Кыскача маалымат</h2>
                <p className="katamaran-description-text">
                  Lagoon 42 - премиум класс катамаран, деңиз сапары үчүн идеалдуу. 
                  Кеңири палуба, жогорку комфорт жана заманбап жабдылган. 
                  Төрт каютасы бар, төрт ванна бөлмөсү менен жабдылган. 
                  Кемпингиндеги бардык ыңгайлуулуктар менен камсыз кылынган.
                </p>
              </section>

              <section className="katamaran-specs-grid">
                <div className="katamaran-spec-item">
                  <span className="katamaran-spec-icon">📏</span>
                  <div>
                    <p className="katamaran-spec-label">Узундугу</p>
                    <p className="katamaran-spec-value">{katamaranSpecs.length}</p>
                  </div>
                </div>
                <div className="katamaran-spec-item">
                  <span className="katamaran-spec-icon">📐</span>
                  <div>
                    <p className="katamaran-spec-label">Туурасы</p>
                    <p className="katamaran-spec-value">{katamaranSpecs.width}</p>
                  </div>
                </div>
                <div className="katamaran-spec-item">
                  <span className="katamaran-spec-icon">👥</span>
                  <div>
                    <p className="katamaran-spec-label">Сыйымдуулугу</p>
                    <p className="katamaran-spec-value">{katamaranSpecs.capacity}</p>
                  </div>
                </div>
                <div className="katamaran-spec-item">
                  <span className="katamaran-spec-icon">🚪</span>
                  <div>
                    <p className="katamaran-spec-label">Каюталар</p>
                    <p className="katamaran-spec-value">{katamaranSpecs.cabins}</p>
                  </div>
                </div>
                <div className="katamaran-spec-item">
                  <span className="katamaran-spec-icon">🚿</span>
                  <div>
                    <p className="katamaran-spec-label">Ванна бөлмөлөр</p>
                    <p className="katamaran-spec-value">{katamaranSpecs.bathrooms}</p>
                  </div>
                </div>
                <div className="katamaran-spec-item">
                  <span className="katamaran-spec-icon">⚙️</span>
                  <div>
                    <p className="katamaran-spec-label">Кыймылдаткыч</p>
                    <p className="katamaran-spec-value">{katamaranSpecs.engine}</p>
                  </div>
                </div>
              </section>

              <section className="katamaran-features-section">
                <h3 className="katamaran-section-title">Жабдылган өзгөчөлүктөр</h3>
                <div className="katamaran-features-list">
                  {katamaranSpecs.features.map((feature, index) => (
                    <span key={index} className="katamaran-feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>
              </section>

              <section className="katamaran-price-section">
                <h3 className="katamaran-price-title">Аренда тариф</h3>
                <div className="katamaran-price-grid">
                  <div className="katamaran-price-item">
                    <p className="katamaran-price-label">Күнүмдүк</p>
                    <p className="katamaran-price-amount">{katamaranSpecs.pricePerDay}</p>
                    <p className="katamaran-price-note">мин. 2 күн</p>
                  </div>
                  <div className="katamaran-price-item">
                    <p className="katamaran-price-label">Апталык</p>
                    <p className="katamaran-price-amount">{katamaranSpecs.pricePerWeek}</p>
                    <p className="katamaran-price-note">7 күн</p>
                  </div>
                </div>
                <p className="katamaran-price-include">* Капитан жана отун кошулган</p>
              </section>
            </div>

            <div className="katamaran-button-group">
              <button
                onClick={() => navigate("/booking", { state: { vehicle: katamaranSpecs, type: 'katamaran' } })}
                className="katamaran-btn-primary"
              >
                <span className="katamaran-btn-icon">⛵</span>
                Брондоо
              </button>

              <button
                onClick={() => window.open(images[activeImage], "_blank")}
                className="katamaran-btn-secondary"
              >
                <span className="katamaran-btn-icon">🔍</span>
                Сүрөттү чоңойтуу
              </button>

              <button
                onClick={() => navigate("/contact")}
                className="katamaran-btn-outline"
              >
                <span className="katamaran-btn-icon">📞</span>
                Суроо берүү
              </button>
            </div>
          </div>
        </div>
        
        <div className="katamaran-technical-section">
          <h4 className="katamaran-technical-title">Толук техникалык мүнөздөмө</h4>
          <div className="katamaran-technical-grid">
            <div className="katamaran-technical-item">
              <span className="katamaran-technical-label">Модел</span>
              <span className="katamaran-technical-value">{katamaranSpecs.model}</span>
            </div>
            <div className="katamaran-technical-item">
              <span className="katamaran-technical-label">Түрү</span>
              <span className="katamaran-technical-value">{katamaranSpecs.type}</span>
            </div>
            <div className="katamaran-technical-item">
              <span className="katamaran-technical-label">Жылы</span>
              <span className="katamaran-technical-value">{katamaranSpecs.year}</span>
            </div>
            <div className="katamaran-technical-item">
              <span className="katamaran-technical-label">Узундугу</span>
              <span className="katamaran-technical-value">{katamaranSpecs.length}</span>
            </div>
            <div className="katamaran-technical-item">
              <span className="katamaran-technical-label">Туурасы</span>
              <span className="katamaran-technical-value">{katamaranSpecs.width}</span>
            </div>
            <div className="katamaran-technical-item">
              <span className="katamaran-technical-label">Кыймылдаткыч</span>
              <span className="katamaran-technical-value">{katamaranSpecs.engine}</span>
            </div>
            <div className="katamaran-technical-item">
              <span className="katamaran-technical-label">Отун</span>
              <span className="katamaran-technical-value">{katamaranSpecs.fuel}</span>
            </div>
            <div className="katamaran-technical-item">
              <span className="katamaran-technical-label">Сыйымдуулугу</span>
              <span className="katamaran-technical-value">{katamaranSpecs.capacity}</span>
            </div>
            <div className="katamaran-technical-item">
              <span className="katamaran-technical-label">Каюталар</span>
              <span className="katamaran-technical-value">{katamaranSpecs.cabins}</span>
            </div>
            <div className="katamaran-technical-item">
              <span className="katamaran-technical-label">Ванна бөлмөлөр</span>
              <span className="katamaran-technical-value">{katamaranSpecs.bathrooms}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}