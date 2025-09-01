import ProductForm from '../../../../components/admin/ProductForm';
import { addProduct } from '../../_actions';

/**
 * New Product Page
 *
 * This page displays a form to create a new product.
 */
export default function NewProductPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Add a New Product</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <ProductForm formAction={addProduct} />
      </div>
    </div>
  );
}
