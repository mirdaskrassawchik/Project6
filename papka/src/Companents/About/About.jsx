import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>АКЦИЯ «ТВОЙ ОТЗЫВ»</h1>
        <p>Получите 5% скидку на следующую аренду автомобиля</p>
      </div>

      <div className="about-content">
        <div className="about-intro">
          <p>
            Нам очень приятно получать от Вас отзывы и рекомендации – для нас это лучшая награда!
          </p>
          <p>
            Оставьте отзыв и получите специальный код 5% скидки на аренду автомобиля в MASS Car Rental в следующий раз.
          </p>
        </div>

        <div className="about-steps">
          <h2>Как принять участие в акции:</h2>
          
          <div className="step-card">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Оставьте отзыв</h3>
              <p>Воспользуйтесь одной из приведенных ниже ссылок и напишите отзыв о наших услугах</p>
              <div className="review-links">
                <a href="https://www.tripadvisor.com" target="_blank" rel="noopener noreferrer">
                  TripAdvisor
                </a>
                <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer">
                  Google Maps
                </a>
                <a href="https://www.trustpilot.com" target="_blank" rel="noopener noreferrer">
                  Trustpilot
                </a>
              </div>
            </div>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Отправьте информацию</h3>
              <p>
                Пришлите ссылку на Ваш отзыв на email:{" "}
                <a href="mailto:makscarrent@gmail.com">makscarrent@gmail.com</a>, укажите:
              </p>
              <ul>
                <li>Ваш Никнейм, с которого Вы оставляли отзыв</li>
                <li>Дату когда Вы писали отзыв</li>
              </ul>
            </div>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Укажите детали аренды</h3>
              <p>В письме также укажите:</p>
              <ul>
                <li>Приблизительные даты следующей аренды</li>
                <li>Фамилию арендатора на английском языке</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="about-benefits">
          <h2>После проверки отзыва мы вышлем Вам:</h2>
          <div className="benefit-card">
            <div className="benefit-icon">🎁</div>
            <div className="benefit-content">
              <h3>Персональный код для скидки 5%</h3>
              <p>Срок действия кода скидки - 1 год с момента получения</p>
            </div>
          </div>
        </div>

        <div className="about-conditions">
          <h2>Условия акции:</h2>
          <ul>
            <li>Скидка не суммируется с другими скидками, акциями и спецпредложениями</li>
            <li>При долгосрочной аренде скидка распространяется на первые 30 дней аренды</li>
            <li>Акция действует для всех клиентов MASS Car Rental</li>
          </ul>
        </div>

        <div className="about-closing">
          <h2>Мнение наших клиентов очень важно для нас!</h2>
          <p>
            Ваши отзывы помогают нам становиться лучше и помогают другим путешественникам 
            сделать правильный выбор при аренде автомобиля в Таиланде.
          </p>
        </div>
      </div>
    </div>
  );
}