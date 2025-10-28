import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../redux/slices/productSlice';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';

const ProductTable = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.product.data);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/product-categories/${id}`);
        dispatch(fetchProducts());
        toast.success('Product deleted successfully');
      } catch (error) {
        toast.error('Failed to delete product');
        console.error('Error deleting product:', error);
      }
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.productId);
    setEditValues({ ...product });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditValues(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (editingId === null) return;

    try {
      const original = products.find(p => p.productId === editingId);
      const updated = {
        name: editValues.name || original.name,
        sku: editValues.sku || original.sku,
        categoryId: original.categoryId,
        status: original.status,
        price: Number(editValues.price ?? original.price),
      };

      await api.put(`/product-categories/${editingId}`, updated);
      dispatch(fetchProducts());
      setEditingId(null);
      setEditValues({});
      toast.success('Product updated successfully');
    } catch (error) {
      toast.error('Failed to update product');
      console.error('Error updating product:', error);
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Discount</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Final Price</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {products.map(product => (
            <tr key={product.productId}>
              <td className="px-6 py-4 whitespace-nowrap">
                {editingId === product.productId ? (
                  <input
                    type="text"
                    name="sku"
                    value={editValues.sku || ''}
                    onChange={handleInputChange}
                    className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                ) : (
                  product.sku
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">{product.categoryName}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                {editingId === product.productId ? (
                  <input
                    type="number"
                    name="price"
                    value={editValues.price || ''}
                    onChange={handleInputChange}
                    className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                ) : (
                  `$${product.price}`
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">{product.discount}%</td>
              <td className="px-6 py-4 whitespace-nowrap">${product.discountedPrice}</td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                {editingId === product.productId ? (
                  <button
                    onClick={handleSave}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEdit(product)}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => handleDelete(product.productId)}
                  className="text-red-600 hover:text-red-900"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
