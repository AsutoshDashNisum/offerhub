import React, { useState } from 'react';

const AddPromoModal = ({ show, onClose, onAdd, editPromo, onEdit }) => {
  const isEdit = !!editPromo;
  const [form, setForm] = useState(editPromo || {
    promoCode: '',
    promoType: '',
    description: '',
    amount: '',
    status: ''
  });

  React.useEffect(() => {
    if (editPromo) setForm(editPromo);
    else setForm({ promoCode: '', promoType: '', description: '', amount: '', status: '' });
  }, [editPromo, show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.promoCode) return;
    if (isEdit) onEdit(form);
    else onAdd(form);
    setForm({ promoCode: '', promoType: '', description: '', amount: '', status: '' });
  };

  if (!show) return null;

  return (
    <div className="offerhub-modal-overlay">
      <div className="offerhub-modal">
        <h3>{isEdit ? 'Edit Promo Code' : 'Add Promo Code'}</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <input name="promoCode" value={form.promoCode} onChange={handleChange} placeholder="Promo Code" required />
          <input name="promoType" value={form.promoType} onChange={handleChange} placeholder="Promo Type" />
          <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
          <input name="amount" value={form.amount} onChange={handleChange} placeholder="Amount" type="number" min="0" />
          <input name="status" value={form.status} onChange={handleChange} placeholder="Status" />
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button type="submit" style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '0 16px', borderRadius: 4 }}>{isEdit ? 'Update' : 'Add'}</button>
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

export default AddPromoModal;
