import { productStatus } from '@/lib/products';
import { createCryptoFaqSchema, createMetadata, createServiceSchema } from '@/lib/seo';

export const metadata = createMetadata('crypto');

export default function CryptoLayout({ children }) {
  return (
    <>
      {children}
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(createServiceSchema('crypto'))}
      </script>
      {productStatus('crypto') === 'Available' && (
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify(createCryptoFaqSchema())}
        </script>
      )}
    </>
  );
}
