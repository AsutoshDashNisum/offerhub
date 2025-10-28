// src/components/PromoTable.jsx
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPromos } from '../redux/slices/promoSlice';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';

const PromoTable = () => {
  const dispatch = useDispatch();
  const promos = useSelector(state => state.promo.data);
  const [editingCode, setEditingCode] = useState(null);
  const [editValues, setEditValues] = useState({});

  useEffect(() => {
    dispatch(fetchPromos());
  }, [dispatch]);

  const handleEdit = (promo) => {
    setEditingCode(promo.promoCode);
    setEditValues({ ...promo });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditValues(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!editingCode) return;

    try {
      await api.put(`/promos/${editingCode}`, editValues);
      dispatch(fetchPromos());
      setEditingCode(null);
      setEditValues({});
      toast.success('Promo code updated successfully');
    } catch (error) {
      toast.error('Failed to update promo code');
      console.error('Error updating promo:', error);
    }
  };

  const handleDelete = async (code) => {
    if (window.confirm('Are you sure you want to delete this promo?')) {
      try {
        await api.delete(`/promos/${code}`);
        dispatch(fetchPromos());
        toast.success('Promo code deleted successfully');
      } catch (error) {
        toast.error('Failed to delete promo code');
        console.error('Error deleting promo:', error);
      }
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Promo Code</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {promos.map(promo => (
            <tr key={promo.promoCode}>
              <td className="px-6 py-4 whitespace-nowrap">{promo.promoCode}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                {editingCode === promo.promoCode ? (
                  <select
                    name="promoType"
                    value={editValues.promoType || ''}
                    onChange={handleInputChange}
                    className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  >
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed Amount</option>
                  </select>
                ) : (
                  promo.promoType
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {editingCode === promo.promoCode ? (
                  <input
                    type="text"
                    name="description"
                    value={editValues.description || ''}
                    onChange={handleInputChange}
                    className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                ) : (
                  promo.description
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {editingCode === promo.promoCode ? (
                  <input
                    type="number"
                    name="amount"
                    value={editValues.amount || ''}
                    onChange={handleInputChange}
                    className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                ) : (
                  `${promo.amount}${promo.promoType === 'percentage' ? '%' : '$'}`
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                {editingCode === promo.promoCode ? (
                  <button
                    onClick={handleSave}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEdit(promo)}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => handleDelete(promo.promoCode)}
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

export default PromoTable;
