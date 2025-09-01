'use server';

import clientPromise from '../../lib/mongodb';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

/**
 * Server Action to add a new product to the database.
 *
 * @param {FormData} formData - The data from the product form.
 */
export async function addProduct(formData) {
  try {
    const client = await clientPromise;
    const db = client.db();
    const productsCollection = db.collection('products');

    // It's crucial to validate and sanitize this data in a real application.
    // This is a simplified extraction process.
    const newProduct = {
      name: formData.get('name'),
      slug: formData.get('slug'),
      description: formData.get('description'),
      category: formData.get('category'),
      brand: formData.get('brand'),
      tags: formData.get('tags')?.split(',').map(tag => tag.trim()).filter(tag => tag),
      status: formData.get('status'),

      price: parseFloat(formData.get('price')),
      discountPrice: formData.get('discountPrice') ? parseFloat(formData.get('discountPrice')) : null,

      // The 'stock' field is now replaced by the 'inventory' array.
      // The logic to populate this array would come from a more complex form UI.
      // For now, we are just updating the data model.
      // inventory: [ { warehouseId: ObjectId, stock: Number }, ... ]
      inventory: [], // Placeholder for multi-warehouse stock
      weight: formData.get('weight') ? parseFloat(formData.get('weight')) : null,

      preparationTime: formData.get('preparationTime') ? parseInt(formData.get('preparationTime'), 10) : null,
      warranty: formData.get('warranty'),
      shipping: formData.get('shipping'),

      images: formData.get('images')?.split('\n').map(img => img.trim()).filter(img => img),

      attributes: formData.get('attributes') ? JSON.parse(formData.get('attributes')) : {},
      variations: formData.get('variations') ? JSON.parse(formData.get('variations')) : [],

      wholesale: {
        pricePerBox: formData.get('wholesalePricePerBox') ? parseFloat(formData.get('wholesalePricePerBox')) : null,
        qtyPerBox: formData.get('wholesaleQtyPerBox') ? parseInt(formData.get('wholesaleQtyPerBox'), 10) : null,
        minOrder: formData.get('wholesaleMinOrder') ? parseInt(formData.get('wholesaleMinOrder'), 10) : null,
        showToPartners: formData.get('wholesaleShowToPartners') === 'on',
      },

      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Filter out null/undefined wholesale fields if they are not provided
    if (newProduct.wholesale.pricePerBox === null && newProduct.wholesale.qtyPerBox === null && newProduct.wholesale.minOrder === null) {
      delete newProduct.wholesale;
    }

    await productsCollection.insertOne(newProduct);

    console.log('Product added successfully:', newProduct);

  } catch (error) {
    // In a real application, you'd want to handle this error gracefully.
    console.error('Failed to add product:', error);
    return {
      error: 'Something went wrong. Could not add product.'
    };
  }

  // After successful submission, you would typically revalidate the data
  // on the products page and redirect the user.
  // These lines will not work in the current non-runnable environment but are
  // essential for a real Next.js app.
  revalidatePath('/admin/products');
  redirect('/admin/products');
}


import { ObjectId } from 'mongodb';

/**
 * Server Action to delete a product from the database.
 *
 * @param {FormData} formData - Must contain a '_id' field with the product's ID.
 */
export async function deleteProduct(formData) {
  try {
    const client = await clientPromise;
    const db = client.db();
    const productsCollection = db.collection('products');

    const productId = formData.get('_id');
    if (!productId) {
      throw new Error('Product ID is required for deletion.');
    }

    const result = await productsCollection.deleteOne({ _id: new ObjectId(productId) });

    if (result.deletedCount === 0) {
      throw new Error('Could not find the product to delete.');
    }

    console.log('Product deleted successfully:', productId);

  } catch (error) {
    console.error('Failed to delete product:', error);
    return {
      error: 'Something went wrong. Could not delete product.'
    };
  }

  // Revalidate the products page to show the updated list.
  revalidatePath('/admin/products');
}


/**
 * Server Action to update an existing product in the database.
 *
 * @param {FormData} formData - Must contain a '_id' field with the product's ID.
 */
export async function updateProduct(formData) {
  const productId = formData.get('_id');
  if (!productId) {
    return { error: 'Product ID is missing.' };
  }

  try {
    const client = await clientPromise;
    const db = client.db();
    const productsCollection = db.collection('products');

    const updatedProductData = {
      name: formData.get('name'),
      slug: formData.get('slug'),
      description: formData.get('description'),
      category: formData.get('category'),
      brand: formData.get('brand'),
      tags: formData.get('tags')?.split(',').map(tag => tag.trim()).filter(tag => tag),
      status: formData.get('status'),
      price: parseFloat(formData.get('price')),
      discountPrice: formData.get('discountPrice') ? parseFloat(formData.get('discountPrice')) : null,
      // The 'stock' field is now replaced by the 'inventory' array.
      inventory: [], // Placeholder
      weight: formData.get('weight') ? parseFloat(formData.get('weight')) : null,
      preparationTime: formData.get('preparationTime') ? parseInt(formData.get('preparationTime'), 10) : null,
      warranty: formData.get('warranty'),
      shipping: formData.get('shipping'),
      images: formData.get('images')?.split('\n').map(img => img.trim()).filter(img => img),
      attributes: formData.get('attributes') ? JSON.parse(formData.get('attributes')) : {},
      variations: formData.get('variations') ? JSON.parse(formData.get('variations')) : [],
      wholesale: {
        pricePerBox: formData.get('wholesalePricePerBox') ? parseFloat(formData.get('wholesalePricePerBox')) : null,
        qtyPerBox: formData.get('wholesaleQtyPerBox') ? parseInt(formData.get('wholesaleQtyPerBox'), 10) : null,
        minOrder: formData.get('wholesaleMinOrder') ? parseInt(formData.get('wholesaleMinOrder'), 10) : null,
        showToPartners: formData.get('wholesaleShowToPartners') === 'on',
      },
      updatedAt: new Date(),
    };

    // Filter out null/undefined wholesale fields
    if (updatedProductData.wholesale.pricePerBox === null && updatedProductData.wholesale.qtyPerBox === null && updatedProductData.wholesale.minOrder === null) {
      delete updatedProductData.wholesale;
    }

    await productsCollection.updateOne(
      { _id: new ObjectId(productId) },
      { $set: updatedProductData }
    );

    console.log('Product updated successfully:', productId);

  } catch (error) {
    console.error('Failed to update product:', error);
    return {
      error: 'Something went wrong. Could not update product.'
    };
  }

  revalidatePath('/admin/products');
  revalidatePath(`/admin/products/${productId}/edit`);
  redirect('/admin/products');
}
