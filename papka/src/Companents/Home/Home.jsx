import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

import car1 from "../../assets/mi1.webp";
import car2 from "../../assets/mi2.webp";
import car3 from "../../assets/mi3.webp";


const carsData = {
  "Легковые": [
    {
      name: "TOYOTA YARIS (2014-2017)",
      price: 980,
      img: car1,
      details: [
        "Двигатель: 1.2 л. / 79 л.с.",
        "Автоматическая КПП",
        "Бензин. Бак 42 л. Расход 5 л./100 км",
        "5 Мест. Объем багажника: 490 л.",
        "Кондиционер",
        "Мультимедиа: CD/MP3/AUX",
        "Парковочные датчики",
      ],
    },
    {
      name: "HONDA CITY (2016-2018)",
      price: 1150,
      img: car2,
      details: [
        "Двигатель: 1.5 л. / 120 л.с.",
        "Автоматическая КПП",
        "Бензин. Бак 45 л. Расход 6 л./100 км",
        "5 Мест. Объем багажника: 510 л.",
        "Кондиционер",
        "Bluetooth / USB",
        "Камера заднего вида",
      ],
    },
    {
      name: "NISSAN ALMERA (2015-2017)",
      price: 1050,
      img: car3,
      details: [
        "Двигатель: 1.2 л. / 80 л.с.",
        "Автоматическая КПП",
        "Бензин. Бак 41 л. Расход 5.2 л./100 км",
        "5 Мест. Объем багажника: 460 л.",
        "Кондиционер",
        "AUX / USB",
        "Парктроник",
      ],
    },
  ],
  "Внедорожники": [
    {
      name: "TOYOTA FORTUNER",
      price: 2500,
      img: car2,
      details: [
        "Двигатель: 2.4 л. / 150 л.с.",
        "Автоматическая КПП",
        "Дизель. Бак 70 л. Расход 8 л./100 км",
        "7 Мест. Большой багажник",
        "Полный привод",
        "Климат-контроль",
        "Камера 360°",
      ],
    },
    {
      name: "HONDA CR-V",
      price: 2300,
      img: car3,
      details: [
        "Двигатель: 2.0 л. / 155 л.с.",
        "Автоматическая КПП",
        "Бензин. Бак 60 л. Расход 7.5 л./100 км",
        "7 Мест",
        "Полный привод",
        "Круиз-контроль",
        "Парктроники",
      ],
    },
    {
      name: "MITSUBISHI PAJERO SPORT",
      price: 2700,
      img: car1,
      details: [
        "Двигатель: 2.4 л. / 181 л.с.",
        "Автоматическая КПП",
        "Дизель. Бак 68 л. Расход 8.5 л./100 км",
        "7 Мест",
        "Полный привод",
        "Камера заднего вида",
        "Мультимедиа экран",
      ],
    },
  ],
  "Минивены": [
    {
      name: "TOYOTA HIACE",
      price: 3000,
      img: car1,
      details: [
        "Двигатель: 2.7 л. / 160 л.с.",
        "Автоматическая КПП",
        "Бензин. Бак 70 л. Расход 10 л./100 км",
        "12 Мест",
        "Кондиционер",
        "USB зарядки",
        "Большой багажник",
      ],
    },
    {
      name: "NISSAN URVAN",
      price: 2900,
      img: car2,
      details: [
        "Двигатель: 2.5 л. / 147 л.с.",
        "Механическая КПП",
        "Дизель. Бак 75 л. Расход 9 л./100 км",
        "12 Мест",
        "Кондиционер",
        "Мультимедиа",
        "ABS / ESP",
      ],
    },
    {
      name: "HYUNDAI STAREX",
      price: 3100,
      img: car3,
      details: [
        "Двигатель: 2.5 л. / 170 л.с.",
        "Автоматическая КПП",
        "Дизель. Бак 70 л. Расход 9.5 л./100 км",
        "11 Мест",
        "Кожаный салон",
        "2 кондиционера",
        "Камера заднего вида",
      ],
    },
  ],
};

const Home = () => {
  const [category, setCategory] = useState("Легковые");
  const navigate = useNavigate();

  const handleBooking = () => {
    navigate("/booking");
  };

  return (
    <div className="home-container">
      <div className="sidebar">
        {Object.keys(carsData).map((cat) => (
          <p
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </p>
        ))}
      </div>

      <div className="content">
        {carsData[category].map((car, index) => (
          <div className="car-card" key={index}>
            <img src={car.img} alt={car.name} className="car-image" />
            <div className="car-info">
              <h2>{car.name}</h2>
              <h1>{car.price}</h1>
              <p className="price">THB / 1 DAY</p>
              <p className="month">При аренде на 30 дней</p>
              <p className="month">30 Дней / {car.price * 30} THB</p>
              <button className="booking-btn" onClick={handleBooking}>
                Забронировать →
              </button>
            </div>
            <div className="car-details">
              {car.details.map((d, i) => (
                <p key={i}>{d}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
