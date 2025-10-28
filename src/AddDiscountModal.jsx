import React, { useState } from 'react';

const AddDiscountModal = ({ show, onClose, onApply, categoryIds }) => {
  const [categoryId, setCategoryId] = useState('');
  const [discount, setDiscount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!categoryId || !discount) return;
    onApply(Number(categoryId), parseFloat(discount));
    setCategoryId('');
    setDiscount('');
  };

  if (!show) return null;

  return (
    <div className="offerhub-modal-overlay">
      <div className="offerhub-modal">
        <h3>Add Discount by Category</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <select value={categoryId} onChange={e => setCategoryId(e.target.value)} required>
            <option value="">Select Category ID</option>
            {categoryIds.map(id => (
              <option key={id} value={id}>{id}</option>
            ))}
          </select>
          <input
            type="number"
            min="0"
            max="100"
            step="0.01"
            value={discount}
            onChange={e => setDiscount(e.target.value)}
            placeholder="Discount %"
            required
          />
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button type="submit" style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '0 16px', borderRadius: 4 }}>Apply</button>
            <button type="button" onClick={onClose} style={{ background: '#eee', border: 'none', padding: '0 16px', borderRadius: 4 }}>Cancel</button>
          </div>
        </form>
      </div>
      <style>{`
        .offerhub-modal-overlay {
          position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
          background: rgba(0,0,0,0.2); display: flex; align-items: center; justify-content: center; z-index: 1000;
        }
        .offerhub-modal {
          background: #fff; padding: 2rem; border-radius: 8px; min-width: 320px; box-shadow: 0 2px 16px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
};

export default AddDiscountModal;
