export const products = [
  {
    slug: 'loans',
    titleKey: 'product.loans.title',
    bodyKey: 'product.loans.body',
    icon: 'https://plus.unsplash.com/premium_photo-1672660509832-0c749dbd82eb?auto=format&fit=crop&q=80&w=1915',
    status: 'Pending license',
  },
  {
    slug: 'cards',
    titleKey: 'products.cards.title',
    bodyKey: 'product.cards.body',
    icon: 'https://plus.unsplash.com/premium_photo-1675276939507-97d222bb488d?auto=format&fit=crop&q=80&w=1915',
    status: 'Available',
  },
  {
    slug: 'bills',
    titleKey: 'product.bills.title',
    bodyKey: 'product.bills.body',
    icon: 'https://images.unsplash.com/photo-1692158962133-6c97ee651ab9?auto=format&fit=crop&q=80&w=1160',
    status: 'Available',
  },
  {
    slug: 'esim',
    titleKey: 'products.esim.title',
    bodyKey: 'product.esim.body',
    icon: 'https://images.unsplash.com/photo-1718631919973-ca9f02f46534?auto=format&fit=crop&q=80&w=1740',
    status: 'Available',
  },
  {
    slug: 'crypto',
    titleKey: 'products.crypto.title',
    bodyKey: 'product.crypto.body',
    icon: 'https://plus.unsplash.com/premium_photo-1676998623020-2640a850bdc0?auto=format&fit=crop&q=80&w=870',
    status: 'Pending license',
  },
  {
    slug: 'payments',
    titleKey: 'products.payments.title',
    bodyKey: 'product.payments.body',
    icon: 'https://plus.unsplash.com/premium_photo-1740533182105-0d9446d2e10d?auto=format&fit=crop&q=80&w=1867',
    status: 'Available',
  },
  {
    slug: 'giftcards',
    titleKey: 'product.giftcards.title',
    bodyKey: 'product.giftcards.body',
    icon: 'https://plus.unsplash.com/premium_photo-1728398068094-d3d30740000f?auto=format&fit=crop&q=80&w=1895',
    status: 'Available',
  },
  {
    slug: 'airtimes',
    titleKey: 'products.airtimes.title',
    bodyKey: 'product.airtimes.body',
    icon: 'https://plus.unsplash.com/premium_photo-1718560022081-d7bc146c1e14?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    status: 'Available',
  },
  {
    slug: 'savings',
    titleKey: 'products.savings.title',
    bodyKey: 'products.savings.body',
    icon: 'https://plus.unsplash.com/premium_photo-1676679689999-bee60ae55f1f?q=80&w=2532',
    status: 'Pending license',
  },
].sort((a, b) => Number(b.status === 'Available') - Number(a.status === 'Available'));

export function productStatus(slug) {
  return products.find((product) => product.slug === slug)?.status;
}
