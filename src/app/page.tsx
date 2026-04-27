import Image from 'next/image';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import styles from './page.module.css';

export default function Home() {
  const storyImg1 = 'https://orevaperfumes.myshopify.com/cdn/shop/files/ChatGPT_Image_Apr_25_2026_12_12_24_AM.png?v=1777056262';
  const storyImg2 = 'https://orevaperfumes.myshopify.com/cdn/shop/files/ChatGPT_Image_Apr_25_2026_12_19_26_AM.png?v=1777056582';
  const middleImg = 'https://orevaperfumes.myshopify.com/cdn/shop/files/ChatGPT_Image_Apr_24_2026_07_27_53_PM.png?v=1777039116&width=1920';

  return (
    <div className={styles.wrapper}>
      <Header />
      <main>
        <Hero />
        
        <section className={styles.artistrySection}>
          <div className="container">
            <div className={styles.artistryGrid}>
              <div className={styles.artistryImage}>
                <Image 
                  src={storyImg1} 
                  alt="Craftsmanship" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }} 
                />
              </div>
              <div className={styles.artistryContent}>
                <span className={styles.tagline}>Boutique Perfumery</span>
                <h2>Crafted with Keen Artistry</h2>
                <p>
                  OUR ESTABLISHMENT EMBODIES A SOPHISTICATED APPROACH TO FRAGRANCE, CELEBRATING THE ALLURE OF OLFACTORY EXPRESSION. WE CURATE AN EXQUISITE SELECTION THAT REFLECTS A DEEP UNDERSTANDING OF SCENT AND ITS EMOTIVE POWER.
                </p>
                <p>
                  Each scent is meticulously crafted, promising a unique olfactory journey that resonates with the soul.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section 
          className={styles.parallaxSection}
          style={{ backgroundImage: `url(${middleImg})` }}
        >
          <div className={styles.parallaxOverlay}></div>
          <div className="container">
            <div className={styles.parallaxContent}>
              <h2>Join Our Fragrant Journey</h2>
              <p>Discover the art of luxury perfumery.</p>
            </div>
          </div>
        </section>

        <ProductGrid />

        <section className={styles.visionSection}>
          <div className="container">
            <div className={styles.visionGrid}>
              <div className={styles.visionContent}>
                <span className={styles.tagline}>Our Vision</span>
                <h2>A New Olfactory Era</h2>
                <p>
                  We believe that fragrance is more than just a scent; it is an extension of one's identity. 
                  Oreva is dedicated to bringing you the most sophisticated and evocative fragrances 
                  from around the globe.
                </p>
                <button className={styles.visionCta}>Discover More</button>
              </div>
              <div className={styles.visionImage}>
                <Image 
                  src={storyImg2} 
                  alt="Our Vision" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }} 
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div className={styles.footerInfo}>
              <div className={styles.footerLogo}>OREVAPERFUMES</div>
              <p>Join our fragrant journey and discover the art of luxury perfumery.</p>
              <div className={styles.socials}>
                {/* Social icons placeholders */}
              </div>
            </div>
            <div className={styles.footerLinks}>
              <h3>Shop</h3>
              <ul>
                <li><a href="/collections/edp">EDP</a></li>
                <li><a href="/collections/bestsellers">Bestsellers</a></li>
                <li><a href="/collections/new-arrivals">New Arrivals</a></li>
              </ul>
            </div>
            <div className={styles.footerLinks}>
              <h3>Support</h3>
              <ul>
                <li><a href="/pages/contact">Contact Us</a></li>
                <li><a href="/pages/shipping">Shipping Policy</a></li>
                <li><a href="/pages/returns">Returns & Exchanges</a></li>
              </ul>
            </div>
            <div className={styles.footerNewsletter}>
              <h3>Newsletter</h3>
              <p>JOIN OUR FRAGRANT JOURNEY - Subscribe for exclusive insights and enchanting offers.</p>
              <div className={styles.newsletterForm}>
                <input type="email" placeholder="Enter your email" />
                <button aria-label="Subscribe">JOIN</button>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; {new Date().getFullYear()} OREVAPERFUMES. Powered by Shopify Reconstruction.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
