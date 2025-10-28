// src/components/AddCategory.jsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createCategory, fetchCategories } from '../redux/slices/categorySlice';
import { toast } from 'react-toastify';
import './AddCategory.css';

const AddCategory = () => {
  const dispatch = useDispatch();
  const [categoryName, setCategoryName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createCategory({ categoryName, description })).unwrap();
      await dispatch(fetchCategories()).unwrap();
      toast.success('Category created successfully!');
      setCategoryName('');
      setDescription('');
    } catch (err) {
      toast.error('Failed to create category');
      console.error('Failed to create category:', err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Category</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category Name
            </label>
            <input
              type="text"
              value={categoryName}
              onChange={e => setCategoryName(e.target.value)}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Enter category name"
              required
            />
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
              placeholder="Enter category description"
            ></textarea>
          </div>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Create Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategory;
