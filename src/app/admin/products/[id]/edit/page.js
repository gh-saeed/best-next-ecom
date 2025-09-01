import clientPromise from '../../../../../lib/mongodb';
import { ObjectId } from 'mongodb';
import ProductForm from '../../../../../components/admin/ProductForm';
import { updateProduct } from '../../../_actions';

/**
 * Fetches a single product by its ID.
 */
async function getProduct(id) {
  try {
    const client = await clientPromise;
    const db = client.db();
    const product = await db.collection('products').findOne({ _id: new ObjectId(id) });
    if (!product) {
      return null;
    }
    return JSON.parse(JSON.stringify(product));
  } catch (error) {
    console.error('Failed to fetch product:', error);
    return null;
  }
}

/**
 * Edit Product Page
 *
 * This page displays a form to edit an existing product.
 */
export default async function EditProductPage({ params }) {
  const product = await getProduct(params.id);

  if (!product) {
    return <div>Product not found.</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        {/* We pass the specific product data to the form to pre-populate it, */}
        {/* and the updateProduct server action to handle the submission. */}
        <ProductForm product={product} formAction={updateProduct} />
      </div>
    </div>
  );
}
