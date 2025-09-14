import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Baik.css"; 
import baik1 from "../../assets/baik.1.webp";
import baik2 from "../../assets/baik.2.webp";
import baik3 from "../../assets/baik.3.webp";

export default function Baik() {
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);

  const images = [baik1, baik2, baik3];

  const specs = {
    model: "Trek FX 3 Disc",
    type: "City / Hybrid",
    frame: "Alpha Gold Aluminum",
    fork: "Carbon",
    gears: "Shimano 18-speed",
    brakes: "Hydraulic disc",
    weight: "~10.8 kg",
    pricePerDay: "$15",
  };

  return (
    <div className="baik-container">
      <div className="baik-card">
        <div className="baik-grid">
          <div className="image-section">
            <div className="main-image">
              <img 
                src={images[activeImage]} 
                alt="Baik main" 
                className="image-full" 
              />
            </div>

            <div className="thumbnail-grid">
              {images.map((src, i) => (
                <div 
                  key={i} 
                  className={`thumbnail ${activeImage === i ? 'thumbnail-active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img 
                    src={src} 
                    alt={`Baik ${i + 1}`} 
                    className="image-full" 
                  />
                </div>
              ))}
            </div>
          </div>
          
          <div className="details-section">
            <div>
              <h1 className="baik-title">{specs.model}</h1>
              <p className="baik-subtitle">Тип: {specs.type}</p>

              <div className="rating-section">
                <div className="stars">
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star-half">★</span>
                </div>
                <span className="rating-text">4.5 (36 сын-пикир)</span>
              </div>

              <section className="description-section">
                <h2 className="section-title">Кыскача маалымат</h2>
                <p className="description-text">
                  Бул велосипед шаардык жолдор үчүн атайын иштелип чыгылып, жеңил жана ишенимдүү конструкцияга ээ. 
                  Анын курамында Shimano тетиктери жана гидравлик дисктүү тормоздору бар - кыска жана узак сапарлар үчүн ыңгайлуу. 
                  Жакшы абалдагы рамка жана чебер орнотуу менен берилет.
                </p>
              </section>

              <section className="specs-grid">
                <div className="spec-item">
                  <span className="spec-icon">🚲</span>
                  <div>
                    <p className="spec-label">Рама</p>
                    <p className="spec-value">{specs.frame}</p>
                  </div>
                </div>
                <div className="spec-item">
                  <span className="spec-icon">🔧</span>
                  <div>
                    <p className="spec-label">Вилка</p>
                    <p className="spec-value">{specs.fork}</p>
                  </div>
                </div>
                <div className="spec-item">
                  <span className="spec-icon">⚙️</span>
                  <div>
                    <p className="spec-label">Скоросттар</p>
                    <p className="spec-value">{specs.gears}</p>
                  </div>
                </div>
                <div className="spec-item">
                  <span className="spec-icon">🛑</span>
                  <div>
                    <p className="spec-label">Тормоздор</p>
                    <p className="spec-value">{specs.brakes}</p>
                  </div>
                </div>
              </section>

              <section className="price-section">
                <h3 className="price-title">Аренда тариф</h3>
                <p className="price-amount">{specs.pricePerDay} / күн</p>
                <p className="price-note">Минималдуу брондоо 2 күн</p>
              </section>
            </div>

            <div className="button-group">
              <button
                onClick={() => navigate("/booking", { state: { bike: specs } })}
                className="btn-primary"
              >
                <span className="btn-icon">📅</span>
                Брондоо
              </button>

              <button
                onClick={() => window.open(images[activeImage], "_blank")}
                className="btn-secondary"
              >
                <span className="btn-icon">🔍</span>
                Сүрөттү чоңойтуу
              </button>
            </div>
          </div>
        </div>
        
        <div className="technical-section">
          <h4 className="technical-title">Толук техникалык мүнөздөмө</h4>
          <table className="spec-table">
            <tbody>
              <tr className="table-row">
                <td className="table-cell">Модел</td>
                <td className="table-cell table-value">{specs.model}</td>
              </tr>
              <tr className="table-row">
                <td className="table-cell">Түрү</td>
                <td className="table-cell table-value">{specs.type}</td>
              </tr>
              <tr className="table-row">
                <td className="table-cell">Салмагы</td>
                <td className="table-cell table-value">{specs.weight}</td>
              </tr>
              <tr className="table-row">
                <td className="table-cell">Тормоз</td>
                <td className="table-cell table-value">{specs.brakes}</td>
              </tr>
              <tr className="table-row">
                <td className="table-cell">Тариф</td>
                <td className="table-cell table-value">{specs.pricePerDay} / күн</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}