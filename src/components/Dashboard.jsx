//  src/components/Dashboard.jsx
// import React, { useEffect, useState } from 'react';
// import { useDispatch } from 'react-redux';
// import ProductTable from './ProductTable';
// import PromoTable from './PromoTable';
// import DiscountModal from './DiscountModal';
// import { fetchCategories } from '../redux/slices/categorySlice';
// import { createPromo, fetchPromos } from '../redux/slices/promoSlice';
// import { toast } from 'react-toastify';
// import './Dashboard.css';

// function Dashboard() {
//   const dispatch = useDispatch();
//   const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
//   const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);

//    Promo form states
//   const [promoCode, setPromoCode] = useState('');
//   const [promoType, setPromoType] = useState('');
//   const [description, setDescription] = useState('');
//   const [amount, setAmount] = useState('');

//   useEffect(() => {
//     dispatch(fetchCategories());
//     dispatch(fetchPromos());
//   }, [dispatch]);

//   const handleOpenDiscountModal = () => setIsDiscountModalOpen(true);
//   const handleCloseDiscountModal = () => setIsDiscountModalOpen(false);

//   const handleOpenPromoModal = () => setIsPromoModalOpen(true);
//   const handleClosePromoModal = () => {
//     setIsPromoModalOpen(false);
//     resetPromoForm();
//   };

//   const resetPromoForm = () => {
//     setPromoCode('');
//     setPromoType('');
//     setDescription('');
//     setAmount('');
//   };

//   const handleCreatePromo = async (e) => {
//     e.preventDefault();

//     try {
//       await dispatch(
//         createPromo({
//           promoCode,
//           promoType,
//           description,
//           amount: parseFloat(amount)
//         })
//       ).unwrap();

//       toast.success('Promo code created successfully!');
//       handleClosePromoModal();
//     } catch (error) {
//       toast.error('Failed to create promo code');
//     }
//   };

//   return (
//     <div className="p-6 space-y-6">
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
//         <div className="space-x-4">
//           <button
//             onClick={handleOpenDiscountModal}
//             className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
//           >
//             Add Discount
//           </button>
//           <button
//             onClick={handleOpenPromoModal}
//             className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition-colors"
//           >
//             Create Promo
//           </button>
//         </div>
//       </div>

//       {/* Product Table Section */}
//       <div className="bg-white rounded-lg shadow p-6">
//         <h2 className="text-xl font-semibold mb-4">Products</h2>
//         <ProductTable />
//       </div>

//       {/* Promo Table Section */}
//       <div className="bg-white rounded-lg shadow p-6">
//         <h2 className="text-xl font-semibold mb-4">Promo Codes</h2>
//         <PromoTable />
//       </div>

//       {/* Modals */}
//       <DiscountModal
//         isOpen={isDiscountModalOpen}
//         onClose={handleCloseDiscountModal} />

//       {isPromoModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
//           <div className="bg-white rounded-lg p-6 w-full max-w-md">
//             <h2 className="text-xl font-bold mb-4">Create Promo Code</h2>
//             <form onSubmit={handleCreatePromo} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Promo Code</label>
//                 <input
//                   type="text"
//                   value={promoCode}
//                   onChange={(e) => setPromoCode(e.target.value)}
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//                   required />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Type</label>
//                 <select
//                   value={promoType}
//                   onChange={(e) => setPromoType(e.target.value)}
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//                   required
//                 >
//                   <option value="">Select type</option>
//                   <option value="percentage">Percentage</option>
//                   <option value="fixed">Fixed Amount</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Description</label>
//                 <textarea
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//                   required />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Amount</label>
//                 <input
//                   type="number"
//                   value={amount}
//                   onChange={(e) => setAmount(e.target.value)}
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//                   required />
//               </div>
//               <div className="flex justify-end space-x-3">
//                 <button
//                   type="button"
//                   onClick={handleClosePromoModal}
//                   className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
//                 >
//                   Create
//                 </button>
//               </div>
//               <div className="dashboard-container">
//   <div className="dashboard-header">
//     <h1 className="dashboard-title">Catalog Dashboard</h1>
//     <div className="action-buttons">
//       <button onClick={handleOpenDiscountModal} className="btn-primary">Add Discount</button>
//       <button onClick={handleOpenPromoModal} className="btn-green">Create Promo Code</button>
//     </div>
//   </div>

//   <div className="search-box">
//     <input placeholder="Search by Name, SKU, or Category" />
//   </div>

  

//   <div className="table-container">
//     <h2>Products</h2>
//     <ProductTable />
//   </div>

//   <div className="table-container">
//     <h2>Promo Codes</h2>
//     <PromoTable />
//   </div>
// </div>

//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Dashboard;

import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import ProductTable from './ProductTable';
import PromoTable from './PromoTable';
import DiscountModal from './DiscountModal';
import { fetchCategories } from '../redux/slices/categorySlice';
import { createPromo, fetchPromos } from '../redux/slices/promoSlice';
import { toast } from 'react-toastify';

function Dashboard() {
  const dispatch = useDispatch();
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);

  const [promoCode, setPromoCode] = useState('');
  const [promoType, setPromoType] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchPromos());
  }, [dispatch]);

  const handleOpenDiscountModal = () => setIsDiscountModalOpen(true);
  const handleCloseDiscountModal = () => setIsDiscountModalOpen(false);

  const handleOpenPromoModal = () => setIsPromoModalOpen(true);
  const handleClosePromoModal = () => {
    setIsPromoModalOpen(false);
    resetPromoForm();
  };

  const resetPromoForm = () => {
    setPromoCode('');
    setPromoType('');
    setDescription('');
    setAmount('');
  };

  const handleCreatePromo = async (e) => {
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

      toast.success('Promo code created successfully!');
      handleClosePromoModal();
    } catch (error) {
      toast.error('Failed to create promo code');
    }
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">CATALOG DASHBOARD</h1>
        <div className="space-x-4">
          <button
            onClick={handleOpenDiscountModal}
            className="bg-blue-900 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
          >
            Add Discount
          </button>
          <button
            onClick={handleOpenPromoModal}
            className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-500 transition"
          >
            Create Promo Code
          </button>
        </div>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by Name, SKU, or Category"
          className="w-full border border-gray-300 rounded px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex justify-center gap-4 mb-6">
        <button className="border border-blue-700 text-blue-700 px-4 py-2 rounded hover:bg-blue-700 hover:text-white transition">
          IMPORT EXCEL
        </button>
        <button className="border border-blue-700 text-blue-700 px-4 py-2 rounded hover:bg-blue-700 hover:text-white transition">
          EXPORT TO EXCEL
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Products</h2>
        <ProductTable />
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Promo Codes</h2>
        <PromoTable />
      </div>

      {/* Discount Modal */}
      <DiscountModal
        isOpen={isDiscountModalOpen}
        onClose={handleCloseDiscountModal}
      />

      {/* Promo Code Modal */}
      {isPromoModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Create Promo Code</h2>
            <form onSubmit={handleCreatePromo} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Promo Code</label>
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 mt-1 shadow-sm focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <select
                  value={promoType}
                  onChange={(e) => setPromoType(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 mt-1 shadow-sm focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select type</option>
                  <option value="percentage">Percentage</option>
                  <option value="fixed">Fixed Amount</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 mt-1 shadow-sm focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Amount</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 mt-1 shadow-sm focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={handleClosePromoModal}
                  className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

