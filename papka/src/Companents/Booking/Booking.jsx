import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Booking.css";

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const car = location.state?.car || {
    name: "TOYOTA YARIS (2014-2017)",
    price: 1873,
    details: [
      "Двигатель: 1.2 л. / 79 л.с.",
      "Автоматическая КПП",
      "Бензин. Бак 42 л. Расход 5 л./100 км",
      "5 Мест. Объем багажника: 490 л.",
      "Кондиционер",
      "Мультимедиа: CD/MP3/AUX",
      "Парковочные датчики",
    ],
  };

  const [startDate, setStartDate] = useState("2025-02-04T10:00");
  const [endDate, setEndDate] = useState("2025-02-10T18:00");
  const [pickupLocation, setPickupLocation] = useState("Самуи (Доставка в пределах города)");
  const [dropoffLocation, setDropoffLocation] = useState("Самуи (Доставка в пределах города)");
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);

  // Расчет количества дней
  const getDays = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = end - start;
    return diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0;
  };

  const totalDays = getDays();
  const totalPrice = totalDays * car.price;

  // Форматирование даты
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'long' };
    return date.toLocaleDateString('ru-RU', options);
  };

  // Форматирование дня недели
  const formatDayOfWeek = (dateString) => {
    const date = new Date(dateString);
    const options = { weekday: 'long' };
    return date.toLocaleDateString('ru-RU', options);
  };

  // Форматирование времени
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };

  const handleClose = () => {
    navigate(-1); // Вернуться на предыдущую страницу
  };

  const handleConfirmBooking = () => {
    // Здесь обычно будет отправка данных на сервер
    console.log("Бронирование подтверждено:", {
      car: car.name,
      startDate,
      endDate,
      pickupLocation,
      dropoffLocation,
      totalDays,
      totalPrice
    });

    // Показываем сообщение об успехе
    setIsBookingConfirmed(true);

    // Через 2 секунды перенаправляем на главную страницу
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  if (isBookingConfirmed) {
    return (
      <div className="booking-page">
        <div className="booking-confirmed">
          <div className="success-icon">✓</div>
          <h2>Бронирование подтверждено!</h2>
          <p>Ваш автомобиль {car.name} успешно забронирован.</p>
          <p>С вами свяжутся в ближайшее время для уточнения деталей.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-header">
        <button className="close-btn" onClick={handleClose}>×</button>
        <h1>Бронирование</h1>
      </div>

      <div className="booking-container">
        <div className="booking-card">
          <h2 className="car-title">{car.name}</h2>

          <div className="date-section">
            <div className="date-block">
              <div className="date-info">
                <div className="date-day">{formatDate(startDate)}</div>
                <div className="day-of-week">{formatDayOfWeek(startDate)}</div>
              </div>
              <div className="time-info">
                <div className="time">{formatTime(startDate)}</div>
                <div className="time-check">✔</div>
              </div>
            </div>

            <div className="location">
              <div className="location-icon">📍</div>
              <div className="location-text">
                <select 
                  value={pickupLocation} 
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="location-select"
                >
                  <option>Самуи (Доставка в пределах города)</option>
                  <option>Аэропорт Самуи</option>
                  <option>Порт Натон</option>
                  <option>Порт Липа Ной</option>
                </select>
              </div>
            </div>

            <div className="rental-days">
              <span className="days-count">{totalDays}</span>
              <span className="days-text">дней</span>
            </div>

            <div className="date-block">
              <div className="date-info">
                <div className="date-day">{formatDate(endDate)}</div>
                <div className="day-of-week">{formatDayOfWeek(endDate)}</div>
              </div>
              <div className="time-info">
                <div className="time">{formatTime(endDate)}</div>
                <div className="time-check">✔</div>
              </div>
            </div>

            <div className="location">
              <div className="location-icon">📍</div>
              <div className="location-text">
                <select 
                  value={dropoffLocation} 
                  onChange={(e) => setDropoffLocation(e.target.value)}
                  className="location-select"
                >
                  <option>Самуи (Доставка в пределах города)</option>
                  <option>Аэропорт Самуи</option>
                  <option>Порт Натон</option>
                  <option>Порт Липа Ной</option>
                </select>
              </div>
            </div>
          </div>

          <div className="datetime-inputs">
            <div className="input-group">
              <label>Дата и время получения:</label>
              <input
                type="datetime-local"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Дата и время возврата:</label>
              <input
                type="datetime-local"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          <div className="price-section">
            <div className="daily-price">
              <span className="price-amount">{car.price}</span>
              <span className="price-currency">THB/1 DAY</span>
            </div>
            <div className="total-price">
              ИТОГО ЗА {totalDays} ДНЯ: <strong>{totalPrice} THB</strong>
            </div>
          </div>

          <button className="confirm-booking-btn" onClick={handleConfirmBooking}>
            Подтвердить бронирование
          </button>
        </div>
      </div>
    </div>
  );
};

export default Booking;