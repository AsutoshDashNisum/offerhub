// src/components/CreatePromoCode.jsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createPromo, fetchPromos } from '../redux/slices/promoSlice';
import { toast } from 'react-toastify';

const CreatePromoCode = () => {
  const dispatch = useDispatch();

  const [promoCode, setPromoCode] = useState('');
  const [promoType, setPromoType] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(
        createPromo({
          promoCode,
          promoType,
          description,
          amount: parseFloat(amount)
        })
      ).unwrap();
      await dispatch(fetchPromos()).unwrap();
      
      toast.success('Promo code created successfully!');
      // Reset form
      setPromoCode('');
      setPromoType('');
      setDescription('');
      setAmount('');
    } catch (error) {
      toast.error('Failed to create promo code');
      console.error('Failed to create promo:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Promo Code</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Promo Code
            </label>
            <input
              type="text"
              value={promoCode}
              onChange={e => setPromoCode(e.target.value)}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Enter promo code"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Promo Type
            </label>
            <select
              value={promoType}
              onChange={e => setPromoType(e.target.value)}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            >
              <option value="">Select type</option>
              <option value="percentage">Percentage</option>
              <option value="fixed">Fixed Amount</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Enter promo description"
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Enter amount"
              required
              min="0"
              step={promoType === 'percentage' ? "0.01" : "1"}
            />
            <p className="mt-1 text-sm text-gray-500">
              {promoType === 'percentage' ? 'Enter percentage (0-100)' : 'Enter amount in currency'}
            </p>
          </div>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Create Promo Code
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePromoCode;
