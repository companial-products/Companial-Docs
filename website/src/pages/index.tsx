import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import {
  products,
  comingSoonProducts,
  getFeatureListDocId,
  type Product,
} from '../../products';

import styles from './index.module.css';

function ProductLogo({src, alt}: {
  src: string;
  alt: string;
}): ReactNode {
  const logoUrl = useBaseUrl(src);

  return (
    <img
      src={logoUrl}
      alt={alt}
      className={styles.productLogo}
    />
  );
}

function ProductCard({product}: {
  product: Product;
}): ReactNode {
  return (
    <article className={styles.productCard}>
      {product.logo && (
        <ProductLogo
          src={product.logo}
          alt={product.name}
        />
      )}

      <Heading as="h2">
        {product.name}
      </Heading>

      <p className={styles.description}>
        {product.description}
      </p>

      <div className={styles.languageLinks}>
        {product.languages.map(language => (
          <Link
            key={language.code}
            className={styles.languageLink}
            to={`/docs/${getFeatureListDocId(product, language.code)}`}>
            {language.label}
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </article>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title="Products"
      description="Companial Product Documentation">

      <main className={styles.main}>
        <header className={styles.heroBanner}>
          <Heading as="h1" className="hero__title">
            {siteConfig.title}
          </Heading>
          <p className="hero__subtitle">
            {siteConfig.tagline}
          </p>
        </header>

        <section className={styles.productGrid}
          aria-label="Products">

          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

          {comingSoonProducts.map(product => (
            <article
              key={product.id}
              className={`${styles.productCard} ${styles.comingSoonCard}`}>

              <Heading as="h2">
                {product.name}
              </Heading>

              <p className={styles.comingSoon}>
                Coming soon
              </p>
            </article>
          ))}

        </section>
      </main>
    </Layout>
  );
}