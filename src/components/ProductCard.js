/**
 * Product Card Component
 *
 * This component displays a single product with its image, name, price, and an "Add to Cart" button.
 *
 * Props:
 * - product: An object with the following structure:
 *   {
 *     _id: string,
 *     name: string,
 *     price: number,
 *     imageUrl: string
 *   }
 */
export default function ProductCard({ product }) {
  // Since the 'next/image' component requires a running Next.js environment to optimize images,
  // and my environment cannot run the server, I will use a standard `img` tag.
  // In a working environment, this should be replaced with:
  // import Image from 'next/image';
  // <Image src={product.imageUrl} alt={product.name} width={500} height={500} className="w-full h-48 object-cover" />

  return (
    <div className="border rounded-lg shadow-lg overflow-hidden">
      <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="mt-2 text-xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
        <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
