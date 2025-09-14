import React from 'react';
import './Compan.css';

export default function Contact() {
  // Функция для копирования текста в буфер обмена
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => alert('Текст скопирован!'))
      .catch(err => console.error('Ошибка при копировании: ', err));
  };

  return (
    <div className="contact-container">
      <h1 className="contact-title">MAKS Car Rental - Контакты</h1>
      
      <div className="contact-content">
        {/* Основная контактная информация */}
        <div className="contact-info-section">
          <h2>Контактная информация</h2>
          
          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <div className="contact-details">
              <h3>Адрес</h3>
              <p>Перекресток Jomtien Second Road и Soi Bun Kanchana,</p>
              <p>NongPue, Bang Lamung, Chon Buri, 20150, Pattaya, Thailand</p>
              <button 
                className="copy-btn"
                onClick={() => copyToClipboard("Перекресток Jomtien Second Road и Soi Bun Kanchana, NongPue, Bang Lamung, Chon Buri, 20150, Pattaya, Thailand")}
              >
                Копировать адрес
              </button>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <div className="contact-details">
              <h3>Телефон</h3>
              <p>+66 (84) 636 7032</p>
              <button 
                className="copy-btn"
                onClick={() => copyToClipboard("+66846367032")}
              >
                Копировать номер
              </button>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">✉️</span>
            <div className="contact-details">
              <h3>Email</h3>
              <p>makscarnent@gmail.com</p>
              <button 
                className="copy-btn"
                onClick={() => copyToClipboard("makscarnent@gmail.com")}
              >
                Копировать email
              </button>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">🕒</span>
            <div className="contact-details">
              <h3>Время работы</h3>
              <p>Понедельник – Воскресенье, с 10.00 до 18.00</p>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <div className="contact-details">
              <h3>Адрес для такси</h3>
              <p>พัทยา ถนนจอมเทียนเลข 2 สี่แยกซอยบุญกาญจนา</p>
              <button 
                className="copy-btn"
                onClick={() => copyToClipboard("พัทยา ถนนจอมเทียนเลข 2 สี่แยกซอยบุญกาญจนา")}
              >
                Копировать для такси
              </button>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">🧭</span>
            <div className="contact-details">
              <h3>GPS координаты</h3>
              <p>12.888422, 100.881819</p>
              <button 
                className="copy-btn"
                onClick={() => copyToClipboard("12.888422, 100.881819")}
              >
                Копировать координаты
              </button>
            </div>
          </div>
        </div>

        {/* Карта и QR-код */}
        <div className="map-qr-section">
          <div className="map-container">
            <h2>Мы на карте</h2>
            <div className="map-placeholder">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15545.202118126932!2d100.881819!3d12.888422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDUzJzE4LjMiTiAxMDDCsDUyJzU0LjUiRQ!5e0!3m2!1sen!2sth!4v1621234567890!5m2!1sen!2sth"
                width="100%"
                height="300"
                style={{border:0}}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="MAKS Car Rental Location"
              ></iframe>
            </div>
          </div>

          <div className="qr-code-container">
            <h2>QR-код для навигации</h2>
            <div className="qr-code">
              {/* Генерация QR-кода с координатами */}
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=geo:12.888422,100.881819`} 
                alt="QR код с координатами MAKS Car Rental"
              />
            </div>
            <p>Отсканируйте QR-код для навигации</p>
          </div>

          <div className="social-media">
            <h2>Социальные сети</h2>
            <div className="social-icons">
              <a href="#" className="social-icon facebook">📘</a>
              <a href="#" className="social-icon instagram">📸</a>
              <a href="#" className="social-line">💬</a>
              <a href="https://wa.me/66846367032" className="social-icon whatsapp">💚</a>
            </div>
          </div>
        </div>
      </div>

      {/* Дополнительная информация */}
      <div className="additional-info">
        <h2>Как добраться</h2>
        <div className="transport-options">
          <div className="transport-option">
            <h3>🚕 Такси</h3>
            <p>Покажите водителю адрес на тайском языке или используйте GPS координаты</p>
          </div>
          <div className="transport-option">
            <h3>🚗 Аренда автомобиля</h3>
            <p>Мы поможем вам с арендой автомобиля для удобного перемещения по Паттайе</p>
          </div>
          <div className="transport-option">
            <h3>🏍️ Мотобайк</h3>
            <p>Арендуйте мотобайк для быстрого перемещения по городу</p>
          </div>
        </div>
      </div>
    </div>
  );
}