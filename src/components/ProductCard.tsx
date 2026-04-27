'use strict';
'use client';

import Image from 'next/image';
import styles from './ProductCard.module.css';
import { useCart } from '@/context/CartContext';

interface ProductProps {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
}

export default function ProductCard({ id, name, price, originalPrice, image }: ProductProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({ id, name, price, image });
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image 
          src={image} 
          alt={name} 
          fill 
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          style={{ objectFit: 'cover' }} 
        />
        <div className={styles.badge}>SALE</div>
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.priceRow}>
          <span className={styles.price}>Rs. {price.toLocaleString()}</span>
          <span className={styles.originalPrice}>Rs. {originalPrice.toLocaleString()}</span>
        </div>
        <button className={styles.addBtn} onClick={handleAddToCart}>ADD TO CART</button>
      </div>
    </div>
  );
}
