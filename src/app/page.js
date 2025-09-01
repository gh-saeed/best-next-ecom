import ProductList from '../components/ProductList';

// Mock data for products. In a real application, this would come from an API.
const sampleProducts = [
  {
    _id: '1',
    name: 'Modern E-commerce Course',
    price: 49.99,
    imageUrl: 'https://via.placeholder.com/500x500.png?text=Product+Image+1',
  },
  {
    _id: '2',
    name: 'Advanced TailwindCSS',
    price: 39.99,
    imageUrl: 'https://via.placeholder.com/500x500.png?text=Product+Image+2',
  },
  {
    _id: '3',
    name: 'Next.js for Beginners',
    price: 29.99,
    imageUrl: 'https://via.placeholder.com/500x500.png?text=Product+Image+3',
  },
  {
    _id: '4',
    name: 'MongoDB Mastery',
    price: 59.99,
    imageUrl: 'https://via.placeholder.com/500x500.png?text=Product+Image+4',
  },
];

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Our Products</h1>
      <ProductList products={sampleProducts} />
    </main>
  );
}
