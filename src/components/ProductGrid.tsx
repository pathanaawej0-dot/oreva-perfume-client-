import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

const products = [
  {
    id: 1,
    name: 'ARVIELLE PERFUME BY OREVA',
    price: 799,
    originalPrice: 1999,
    image: 'https://orevaperfumes.myshopify.com/cdn/shop/files/ARVIELLEMAINIMAGE.png?v=1777043060&width=1200'
  },
  {
    id: 2,
    name: 'CALYOR PERFUME BY OREVA',
    price: 799,
    originalPrice: 1999,
    image: 'https://orevaperfumes.myshopify.com/cdn/shop/files/CALYORMAINIMAGE.png?v=1777055408&width=1200'
  },
  {
    id: 3,
    name: 'ORINOX PERFUME BY OREVA',
    price: 799,
    originalPrice: 1999,
    image: 'https://orevaperfumes.myshopify.com/cdn/shop/files/ORINOXMAINIMAGE.png?v=1777055615&width=1200'
  },
  {
    id: 4,
    name: 'VION PERFUME BY OREVA',
    price: 799,
    originalPrice: 1999,
    image: 'https://orevaperfumes.myshopify.com/cdn/shop/files/VION_MAIN_IMAGE.png?v=1777055704&width=1200'
  }
];

export default function ProductGrid() {
  return (
    <section className={styles.section} id="collection">
      <div className="container">
        <h2 className={styles.title}>The Collection</h2>
        <div className={styles.grid}>
          {products.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
