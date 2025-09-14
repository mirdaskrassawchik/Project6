import React, { useState } from "react";
import "./Header.css";
import img1 from "../../assets/img1.png";
import img2 from "../../assets/img2.png";
import img3 from "../../assets/img3.png";
import img4 from "../../assets/img4.png";
import { Link } from "react-router-dom";




// Иконкалар
// import { Home, Link } from "lucide-react";
// import Home from "../Home/Home";

const Header = () => {
  const [activeTab, setActiveTab] = useState("car");

  // форма state
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [returnLocation, setReturnLocation] = useState("");
  const [promoCode, setPromoCode] = useState("");

  // форма submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Спасибо за покупку ✅");
  };

  return (
    <div className="hero" style={{ backgroundImage: `url(${img1})` }}>
      {/* Навигация */}
      <header className="header">
        <div className="header__logo">
          <span>SAMUI RENTAL SERVICE</span>
        </div>

        <nav className="header__nav">
          <Link to="/">Условия аренды</Link>
          <a href="About">Акции и скидки</a>
          <a href="News">FAQ</a>
          <a href="Compan">Партнерство</a>
          <a href="Contact">Адрес и контакты</a>
          <a href="Port">О компании</a>
        </nav>

        <div className="header__phone">
          <a href="tel:+66846367032">+66 (84) 636 7032</a>
        </div>
      </header>

      {/* Hero текст */}
      <div className="hero__content">
        <h1>
          Самуи <span>Аренда транспорта</span>
        </h1>
      </div>

      {/* Tabs */}
      <div className="transport-tabs">
        <div
          className={`tab ${activeTab === "bike" ? "active" : ""}`}
          onClick={() => setActiveTab("bike")}
        >
          <img src={img2} alt="bike" />
          <Link to="baik">Байк</Link>
        </div>
        <div
          className={`tab ${activeTab === "car" ? "active" : ""}`}
          onClick={() => setActiveTab("car")}
        >
          <img src={img3} alt="car" />
          <Link to="/car">Автомобиль</Link>
        </div>
        <div
          className={`tab ${activeTab === "yacht" ? "active" : ""}`}
          onClick={() => setActiveTab("yacht")}
        >
          <img src={img4} alt="yacht" />
          <Link to="katamaran">Катамаран</Link>
        </div>
      </div>

      {/* Booking форма */}
      <form className="booking-form" onSubmit={handleSubmit}>
        <input
          type="date"
          value={pickupDate}
          onChange={(e) => setPickupDate(e.target.value)}
          placeholder="Дата получения"
        />
        <input
          type="date"
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          placeholder="Дата возврата"
        />
        <input
          type="text"
          value={pickupLocation}
          onChange={(e) => setPickupLocation(e.target.value)}
          placeholder="Место получения"
        />
        <input
          type="text"
          value={returnLocation}
          onChange={(e) => setReturnLocation(e.target.value)}
          placeholder="Место возврата"
        />
        <input
          type="text"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
          placeholder="Код скидки"
        />
        <button type="submit">Применить</button>
      </form>

    </div>
  );
};

export default Header;
