'use client';

import { useState, useEffect } from 'react';
import styles from './Hero.module.css';

const slides = [
  {
    id: 1,
    image: 'https://orevaperfumes.myshopify.com/cdn/shop/files/ChatGPT_Image_Apr_25_2026_11_29_36_PM_40be89bd-74b8-45c7-940e-a76d785cefe4.png?v=1777140604&width=1920',
    title: 'Bestseller',
    subtitle: 'Crafted with keen artistry, our establishment embodies a sophisticated approach to fragrance.',
    cta: 'Shop Now'
  },
  {
    id: 2,
    image: 'https://orevaperfumes.myshopify.com/cdn/shop/files/ChatGPT_Image_Apr_24_2026_07_27_53_PM.png?v=1777039116&width=1920',
    title: 'Keen Artistry',
    subtitle: 'Each scent is meticulously crafted, promising a unique olfactory journey that resonates with the soul.',
    cta: 'Explore'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.hero}>
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className={styles.overlay}></div>
          <div className={`${styles.container} container`}>
            <div className={styles.content}>
              <div className={styles.badge}>COD AVAILABLE</div>
              <h1 className={styles.title}>{slide.title}</h1>
              <p className={styles.subtitle}>{slide.subtitle}</p>
              <button className={styles.cta}>{slide.cta}</button>
            </div>
          </div>
        </div>
      ))}
      <div className={styles.dots}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentSlide ? styles.activeDot : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
