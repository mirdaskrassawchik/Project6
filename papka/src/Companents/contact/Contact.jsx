import React, { useState } from 'react';
import './contact.css';

export default function Blog() {
  const [visiblePosts, setVisiblePosts] = useState(3);
  const [currentSlide, setCurrentSlide] = useState(0);

  const blogPosts = [
    {
      id: 1,
      title: "СУВЕНИРЫ ИЗ САМУИ",
      content: "Возвращаясь из путешествия, туристы везут на родину и милые безделушки, напоминающие об отпуске, и эксклюзивные подарки родным и любимым людям, символизирующие строку, выбранную для отпуска. Не являются исключением и туристы, отдыхавшие в Паттайе. Таиланд – удивительная страна с многовековой историей и самобытной культурой. Покупая сувениры в Паттайе, отдыхающие стремятся увезти с собой частицу...",
      image: "🏝️",
      category: "Сувениры"
    },
    {
      id: 2,
      title: "МОРСКОЙ КУРОРТ ПАТТАЙЯ",
      content: "Паттайя - один из самых популярных морских курортов Таиланда, известный своими прекрасными пляжами, яркой ночной жизнью и разнообразными развлечениями. Этот курортный город предлагает множество возможностей для отдыха: от спокойного пляжного отдыха до активных водных видов спорта и экскурсий по местным достопримечательностям...",
      image: "🏖️",
      category: "Курорты"
    },
    {
      id: 3,
      title: "РЫНОК",
      content: "Тайские рынки - это уникальное явление, которое обязательно стоит посетить каждому туристу. Здесь вы найдете все: от свежих морепродуктов и экзотических фруктов до традиционных тайских сувениров и одежды. Посещение местного рынка позволит вам окунуться в атмосферу настоящей тайской жизни и познакомиться с местными традициями...",
      image: "🛒",
      category: "Шопинг"
    },
    {
      id: 4,
      title: "ТАЙСКАЯ КУХНЯ",
      content: "Тайская кухня известна своим неповторимым сочетанием вкусов: острого, сладкого, кислого и соленого. Попробовав традиционные тайские блюда, вы навсегда влюбитесь в эту кухню. Не упустите возможность попробовать том ям, пад тай, сом там и другие национальные блюда...",
      image: "🍜",
      category: "Еда"
    },
    {
      id: 5,
      title: "ХРАМЫ ПАТТАЙИ",
      content: "Паттайя богата beautiful храмами и религиозными памятниками. Храм Истины, Big Buddha Hill и другие священные места предлагают не только духовное обогащение, но и потрясающие виды на город и море. Посещение этих мест поможет лучше понять тайскую культуру и традиции...",
      image: "🛕",
      category: "Достопримечательности"
    },
    {
      id: 6,
      title: "НОЧНАЯ ЖИЗНЬ",
      content: "Ночная жизнь Паттайи известна на весь мир. Walking Street, многочисленные бары, клубы и шоу предлагают развлечения на любой вкус. Даже если вы не любитель шумных вечеринок, стоит хотя бы один раз прогуляться по знаменитой улице, чтобы почувствовать ее уникальную атмосферу...",
      image: "🌃",
      category: "Развлечения"
    }
  ];

  const loadMore = () => {
    setVisiblePosts(prev => prev + 3);
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % blogPosts.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + blogPosts.length) % blogPosts.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="blog-container">
      <h1 className="blog-title">ПУТЕВОДИТЕЛЬ ПО ПАТТАЙЕ</h1>
      <p className="blog-subtitle">Полезные статьи и советы для туристов</p>

      {/* Слайдер */}
      <div className="blog-slider">
        <div className="slider-container">
          <div 
            className="slider-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {blogPosts.map((post, index) => (
              <div key={post.id} className="slide">
                <div className="slide-image">{post.image}</div>
                <div className="slide-content">
                  <span className="slide-category">{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.content}</p>
                  <button className="read-more-btn">Читать далее</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="slider-arrow prev-arrow" onClick={prevSlide}>
          ‹
        </button>
        <button className="slider-arrow next-arrow" onClick={nextSlide}>
          ›
        </button>

        <div className="slider-dots">
          {blogPosts.map((_, index) => (
            <button
              key={index}
              className={`dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>

      {/* Список статей */}
      <div className="blog-posts">
        <h2 className="section-title">Последние статьи</h2>
        <div className="posts-grid">
          {blogPosts.slice(0, visiblePosts).map(post => (
            <article key={post.id} className="blog-post-card">
              <div className="post-image">{post.image}</div>
              <div className="post-content">
                <span className="post-category">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.content}</p>
                <button className="read-more-btn">Читать далее</button>
              </div>
            </article>
          ))}
        </div>

        {visiblePosts < blogPosts.length && (
          <div className="load-more-container">
            <button className="load-more-btn" onClick={loadMore}>
              Загрузить еще
            </button>
          </div>
        )}
      </div>

      {/* Популярные категории */}
      <div className="blog-categories">
        <h2 className="section-title">Популярные категории</h2>
        <div className="categories-grid">
          <div className="category-card">
            <span className="category-icon">🏝️</span>
            <h3>Пляжи</h3>
          </div>
          <div className="category-card">
            <span className="category-icon">🍜</span>
            <h3>Еда</h3>
          </div>
          <div className="category-card">
            <span className="category-icon">🛒</span>
            <h3>Шопинг</h3>
          </div>
          <div className="category-card">
            <span className="category-icon">🏛️</span>
            <h3>Достопримечательности</h3>
          </div>
        </div>
      </div>
    </div>
  );
}