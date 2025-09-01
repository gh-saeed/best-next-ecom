import ProductCard from './ProductCard';

/**
 * Product List Component
 *
 * This component displays a list of products in a grid layout.
 *
 * Props:
 * - products: An array of product objects. Each object should match the structure
 *   expected by the ProductCard component.
 */
export default function ProductList({ products }) {
  if (!products || products.length === 0) {
    return <p>No products found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
