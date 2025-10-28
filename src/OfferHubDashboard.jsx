import React, { useState, useEffect } from 'react';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaChartPie,
  FaChartLine
} from 'react-icons/fa';
import './OfferHubDashboard.css';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie
} from 'recharts';
// import { promoData } from './promoData';
import { fetchPromos } from './api/promos';
import { fetchProductCategories } from './api/productCategories';
import { promoData } from './promoData';
import { offersData as hardcodedOffers } from './offersData';
import AddPromoModal from './AddPromoModal';
import AddDiscountModal from './AddDiscountModal';

// Using a free fake API for demonstration (CoinGecko Bitcoin price as a proxy for discount trends)
const fetchDiscountTrends = async () => {
  // Use a public open API for demo: https://dummyjson.com/products?limit=7
  // We'll simulate discount trends by using the discountPercentage field for 7 products as 7 days
  const res = await fetch('https://dummyjson.com/products?limit=7');
  const data = await res.json();
  // Map to a format suitable for recharts
  return data.products.map((product, idx) => ({
    date: `Day ${idx + 1}`,
    discount: product.discountPercentage
  }));
};

// Using CoinGecko API for demo: get market cap of top 4 coins as fake category performance
const fetchCategoryPerformance = async () => {
  // Simulated static data for demo (e-commerce categories)
  return [
    { name: 'Men', value: 420 },
    { name: 'Women', value: 600 },
    { name: 'Kids', value: 210 },
    { name: 'Accessories', value: 120 }
  ];
};

const OfferHubDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [discountTrends, setDiscountTrends] = useState([]);
  const [loadingTrends, setLoadingTrends] = useState(false);
  const [categoryPerformance, setCategoryPerformance] = useState([]);
  const [loadingCategory, setLoadingCategory] = useState(false);
  const [promoCodes, setPromoCodes] = useState([]);
  const [loadingPromo, setLoadingPromo] = useState(false);
  const [offers, setOffers] = useState([]);
  const [loadingOffers, setLoadingOffers] = useState(false);
  const [showPromoForm, setShowPromoForm] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [newPromo, setNewPromo] = useState({
    promoCode: '',
    promoType: '',
    description: '',
    amount: '',
    status: ''
  });
  const [editPromo, setEditPromo] = useState(null);
  const [editOffer, setEditOffer] = useState(null);
  const [offersPage, setOffersPage] = useState(1);
  const [offersPageSize] = useState(10);
  const [promoPage, setPromoPage] = useState(1);
  const [promoPageSize] = useState(10);

  useEffect(() => {
    if (activeTab === 'dashboard') {
      setLoadingTrends(true);
      fetchDiscountTrends().then(data => {
        setDiscountTrends(data);
        setLoadingTrends(false);
      });
      setLoadingCategory(true);
      fetchCategoryPerformance().then(data => {
        setCategoryPerformance(data);
        setLoadingCategory(false);
      });
    }

    if (activeTab === 'promocodes') {
      setLoadingPromo(true);
      // Try API first, fall back to localStorage or hardcoded promoData
      const local = (() => {
        try { return JSON.parse(localStorage.getItem('promoCodes')) || null; } catch (e) { return null; }
      })();
      fetchPromos()
        .then(data => {
          setPromoCodes(data && data.length ? data : (local || promoData));
          setLoadingPromo(false);
        })
        .catch(() => {
          setPromoCodes(local || promoData);
          setLoadingPromo(false);
        });
    }

    if (activeTab === 'offers') {
      setLoadingOffers(true);
      // Try API first, fall back to localStorage or hardcoded offers
      const localOffers = (() => {
        try { return JSON.parse(localStorage.getItem('offersData')) || null; } catch (e) { return null; }
      })();
      fetchProductCategories()
        .then(data => {
          setOffers(data && data.length ? data : (localOffers || hardcodedOffers));
          setLoadingOffers(false);
        })
        .catch(() => {
          setOffers(localOffers || hardcodedOffers);
          setLoadingOffers(false);
        });
    }
  }, [activeTab]);

  // Persist promoCodes to localStorage on change
  useEffect(() => {
    if (activeTab === 'promocodes') {
      localStorage.setItem('promoCodes', JSON.stringify(promoCodes));
    }
  }, [promoCodes, activeTab]);

  // Persist offers to localStorage on change
  useEffect(() => {
    if (activeTab === 'offers') {
      localStorage.setItem('offersData', JSON.stringify(offers));
    }
  }, [offers, activeTab]);

  const handlePromoInputChange = (e) => {
    const { name, value } = e.target;
    setNewPromo(prev => ({ ...prev, [name]: value }));
  };

  const handleAddPromo = (e) => {
    e.preventDefault();
    if (!newPromo.promoCode) return;
    setPromoCodes(prev => {
      const updated = [newPromo, ...prev];
      localStorage.setItem('promoCodes', JSON.stringify(updated));
      return updated;
    });
    setShowPromoForm(false);
    setNewPromo({ promoCode: '', promoType: '', description: '', amount: '', status: '' });
  };

  const handleAddPromoModal = (promo) => {
    setPromoCodes(prev => {
      const updated = [promo, ...prev];
      localStorage.setItem('promoCodes', JSON.stringify(updated));
      return updated;
    });
    setShowPromoForm(false);
  };

  const handleEditPromoModal = (updatedPromo) => {
    setPromoCodes(prev => {
      const updated = prev.map(p =>
        p.promoCode === editPromo.promoCode ? { ...p, ...updatedPromo } : p
      );
      // Persist to localStorage for localhost-level update
      localStorage.setItem('promoCodes', JSON.stringify(updated));
      return updated;
    });
    setEditPromo(null);
    setShowPromoForm(false);
  };

  const handleDeletePromo = (promoCode) => {
    setPromoCodes(prev => {
      const updated = prev.filter(p => p.promoCode !== promoCode);
      // Persist to localStorage for localhost-level update
      localStorage.setItem('promoCodes', JSON.stringify(updated));
      return updated;
    });
  };

  // Add discount to all offers in a category
  const handleApplyDiscount = (categoryId, discount) => {
    setOffers(prev => prev.map(offer =>
      offer.categoryId === categoryId
        ? {
            ...offer,
            discount,
            discountedPrice: offer.price && discount
              ? (offer.price * (1 - discount / 100)).toFixed(2)
              : offer.price
          }
        : offer
    ));
    setShowDiscountModal(false);
    // Persist to localStorage for localhost-level update
    setTimeout(() => {
      localStorage.setItem('offersData', JSON.stringify(
        offers.map(offer =>
          offer.categoryId === categoryId
            ? {
                ...offer,
                discount,
                discountedPrice: offer.price && discount
                  ? (offer.price * (1 - discount / 100)).toFixed(2)
                  : offer.price
              }
            : offer
        )
      ));
    }, 0);
  };

  // Edit a single offer's discount
  const handleEditOffer = (updatedOffer) => {
    setOffers(prev => {
      const updated = prev.map(offer =>
        offer.sku === updatedOffer.sku
          ? { ...offer, discount: updatedOffer.discount, discountedPrice: (offer.price * (1 - updatedOffer.discount / 100)).toFixed(2) }
          : offer
      );
      // Persist to localStorage for localhost-level update
      localStorage.setItem('offersData', JSON.stringify(updated));
      return updated;
    });
    setEditOffer(null);
  };

  // Delete a single offer
  const handleDeleteOffer = (sku) => {
    setOffers(prev => {
      const updated = prev.filter(offer => offer.sku !== sku);
      // Persist to localStorage for localhost-level update
      localStorage.setItem('offersData', JSON.stringify(updated));
      return updated;
    });
  };

  // Calculate dashboard stats from offers and promoCodes
  const totalOffers = offers.length;
  // Only count promos with status 'Active' (case-insensitive)
  const activePromos = promoCodes.filter(p => (p.status || '').toLowerCase() === 'active').length;
  const revenueImpact = offers.reduce((sum, offer) => sum + (Number(offer.discountedPrice) || 0), 0);
  // Calculate average discount given
  const avgDiscountGiven = totalOffers > 0 ? (offers.reduce((sum, o) => sum + (Number(o.discount) || 0), 0) / totalOffers).toFixed(2) : 0;
  // const conversionRate = totalOffers > 0 ? ((offers.filter(o => o.discount > 0).length / totalOffers) * 100).toFixed(2) : 0;

  const paginatedOffers = offers.slice((offersPage - 1) * offersPageSize, offersPage * offersPageSize);
  const paginatedPromos = promoCodes.slice((promoPage - 1) * promoPageSize, promoPage * promoPageSize);
  const offersTotalPages = Math.ceil(offers.length / offersPageSize);
  const promoTotalPages = Math.ceil(promoCodes.length / promoPageSize);

  return (
    <div className="offerhub-container">
      {/* Sidebar */}
      <aside className="offerhub-sidebar">
        <div className="offerhub-sidebar-title">OfferHub</div>
        <nav>
          <ul>
            <li onClick={() => setActiveTab('dashboard')} className={activeTab === 'dashboard' ? 'active' : ''}>Dashboard</li>
            <li onClick={() => setActiveTab('offers')} className={activeTab === 'offers' ? 'active' : ''}>Offers</li>
            <li onClick={() => setActiveTab('promocodes')} className={activeTab === 'promocodes' ? 'active' : ''}>Promo Codes</li>
            <li onClick={() => setActiveTab('analytics')} className={activeTab === 'analytics' ? 'active' : ''}>Analytics</li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="offerhub-main">
        {activeTab === 'dashboard' && (
          <>
            <h2>Offer Management</h2>
            <div className="offerhub-cards">
              <div className="offerhub-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('offers')}>
                <h4>Total Offers</h4>
                <p>{totalOffers}</p>
                <small>&nbsp;</small>
              </div>
              <div className="offerhub-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('promocodes')}>
                <h4>Active Promos</h4>
                <p>{activePromos}</p>
                <small>&nbsp;</small>
              </div>
              <div className="offerhub-card">
                <h4>Avg Discount Given</h4>
                <p>{avgDiscountGiven}%</p>
                <small>&nbsp;</small>
              </div>
            </div>
            <div className="offerhub-charts">
              <div className="offerhub-chart-box" style={{ background: '#fff', flexDirection: 'column', alignItems: 'stretch' }}>
                <div style={{ fontWeight: 600, color: '#2563eb', marginBottom: 8, textAlign: 'center' }}>Live Discount Trends</div>
                {loadingTrends ? (
                  <div style={{ textAlign: 'center', color: '#64748b' }}>Loading...</div>
                ) : (
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={discountTrends} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                      <YAxis domain={[0, 50]} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="discount" stroke="#2563eb" strokeWidth={2} dot={false} name="Discount %" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
              <div className="offerhub-chart-box" style={{ background: '#fff', flexDirection: 'column', alignItems: 'stretch' }}>
                <div style={{ fontWeight: 600, color: '#2563eb', marginBottom: 8, textAlign: 'center' }}>Category</div>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie
                      data={[...new Set(offers.map(o => o.categoryId))].map(cid => ({
                        name: cid === 1 ? 'Men' : cid === 2 ? 'Women' : cid === 3 ? 'Kids' : `Category ${cid}`,
                        value: offers.filter(o => o.categoryId === cid).length
                      }))}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={60}
                      label={({ name }) => name}
                      fill="#2563eb"
                      labelLine={false}
                      isAnimationActive={false}
                    />
                    <Tooltip formatter={(value, name) => [`${value}`, name]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {activeTab === 'offers' && (
          <>
            <h2>Active Offers</h2>
            <button className="offerhub-add-btn" onClick={() => setShowDiscountModal(true)}><FaPlus /> Add Discount</button>
            <AddDiscountModal
              show={showDiscountModal}
              onClose={() => setShowDiscountModal(false)}
              onApply={handleApplyDiscount}
              categoryIds={[...new Set(offers.map(o => o.categoryId))]}
            />
            {loadingOffers ? (
              <div style={{ textAlign: 'center', color: '#64748b' }}>Loading...</div>
            ) : (
            <>
            <table className="offerhub-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Category ID</th>
                  <th>Price</th>
                  <th>Discount</th>
                  <th>Discounted Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {editOffer && (
                  <tr>
                    <td>{editOffer.sku || '-'}</td>
                    <td>{editOffer.categoryId || '-'}</td>
                    <td>
                      <input
                        type="number"
                        value={editOffer.price || ''}
                        onChange={e => setEditOffer({ ...editOffer, price: Number(e.target.value) })}
                        style={{ width: 80 }}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={editOffer.discount || ''}
                        onChange={e => setEditOffer({ ...editOffer, discount: Number(e.target.value) })}
                        style={{ width: 60 }}
                      />
                    </td>
                    <td>{editOffer.price && editOffer.discount !== undefined ? Number((editOffer.price * (1 - editOffer.discount / 100)).toFixed(2)).toFixed(2) : '-'}</td>
                    <td>
                      <button onClick={() => handleEditOffer(editOffer)} style={{ marginRight: 8 }}>Save</button>
                      <button onClick={() => setEditOffer(null)}>Cancel</button>
                    </td>
                  </tr>
                )}
                {paginatedOffers.filter(offer => !editOffer || offer.sku !== editOffer.sku).length === 0 && !editOffer ? (
                  <tr><td colSpan="6" style={{ textAlign: 'center' }}>No offers found.</td></tr>
                ) : paginatedOffers.filter(offer => !editOffer || offer.sku !== editOffer.sku).map((offer, idx) => (
                  <tr key={offer.sku + '-' + idx}>
                    <td>{offer.sku || '-'}</td>
                    <td>{offer.categoryId || '-'}</td>
                    <td>{offer.price !== undefined && offer.price !== null ? offer.price : '-'}</td>
                    <td>{offer.discount !== undefined && offer.discount !== null ? offer.discount + '%' : '-'}</td>
                    <td>{offer.discountedPrice !== undefined && offer.discountedPrice !== null ? Number(offer.discountedPrice).toFixed(2) : '-'}</td>
                    <td>
                      <FaEdit style={{ cursor: 'pointer', marginRight: 8 }} onClick={() => setEditOffer(offer)} />
                      <FaTrash style={{ cursor: 'pointer' }} onClick={() => handleDeleteOffer(offer.sku)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '1rem 0' }}>
              <button onClick={() => setOffersPage(p => Math.max(1, p - 1))} disabled={offersPage === 1}>Prev</button>
              <span style={{ margin: '0 1rem' }}>Page {offersPage} of {offersTotalPages}</span>
              <button onClick={() => setOffersPage(p => Math.min(offersTotalPages, p + 1))} disabled={offersPage === offersTotalPages}>Next</button>
            </div>
            </>
            )}
          </>
        )}

        {activeTab === 'promocodes' && (
          <>
            <h2>Promo Codes</h2>
            <button className="offerhub-add-btn" style={{ marginBottom: '1rem' }} onClick={() => setShowPromoForm(true)}><FaPlus /> Add Promo Code</button>
            <AddPromoModal
              show={showPromoForm || !!editPromo}
              onClose={() => { setShowPromoForm(false); setEditPromo(null); }}
              onAdd={handleAddPromoModal}
              editPromo={editPromo}
              onEdit={handleEditPromoModal}
            />
            {loadingPromo ? (
              <div style={{ textAlign: 'center', color: '#64748b' }}>Loading...</div>
            ) : (
            <>
            <table className="offerhub-table">
              <thead>
                <tr>
                  <th>Promo Code</th>
                  <th>Promo Type</th>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedPromos.length === 0 ? (
                  <tr><td colSpan="6" style={{ textAlign: 'center' }}>No promo codes found.</td></tr>
                ) : paginatedPromos.map((promo, idx) => (
                  <tr key={promo.promoCode || idx}>
                    <td>{promo.promoCode || '-'}</td>
                    <td>{promo.promoType || '-'}</td>
                    <td>{promo.description || '-'}</td>
                    <td>{promo.amount !== undefined && promo.amount !== null ? promo.amount : '-'}</td>
                    <td>{promo.status || '-'}</td>
                    <td>
                      <FaEdit style={{ cursor: 'pointer', marginRight: 8 }} onClick={() => setEditPromo(promo)} />
                      <FaTrash style={{ cursor: 'pointer' }} onClick={() => handleDeletePromo(promo.promoCode)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '1rem 0' }}>
              <button onClick={() => setPromoPage(p => Math.max(1, p - 1))} disabled={promoPage === 1}>Prev</button>
              <span style={{ margin: '0 1rem' }}>Page {promoPage} of {promoTotalPages}</span>
              <button onClick={() => setPromoPage(p => Math.min(promoTotalPages, p + 1))} disabled={promoPage === promoTotalPages}>Next</button>
            </div>
            </>
            )}
          </>
        )}

        {activeTab === 'analytics' && (
          <>
            <h2>Analytics</h2>
            <div className="offerhub-charts">
              <div className="offerhub-chart-box" style={{ background: '#fff', flexDirection: 'column', alignItems: 'stretch' }}>
                <div style={{ fontWeight: 600, color: '#2563eb', marginBottom: 8, textAlign: 'center' }}>Discount Trends</div>
                {loadingTrends ? (
                  <div style={{ textAlign: 'center', color: '#64748b' }}>Loading...</div>
                ) : (
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={discountTrends} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                      <YAxis domain={[0, 50]} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="discount" stroke="#2563eb" strokeWidth={2} dot={false} name="Discount %" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
              <div className="offerhub-chart-box" style={{ background: '#fff', flexDirection: 'column', alignItems: 'stretch' }}>
                <div style={{ fontWeight: 600, color: '#2563eb', marginBottom: 8, textAlign: 'center' }}>Category Performance</div>
                {loadingCategory ? (
                  <div style={{ textAlign: 'center', color: '#64748b' }}>Loading...</div>
                ) : (
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={[...new Set(offers.map(o => o.categoryId))].map(cid => ({
                          name: cid === 1 ? 'Men' : cid === 2 ? 'Women' : cid === 3 ? 'Kids' : `Category ${cid}`,
                          value: offers.filter(o => o.categoryId === cid).length
                        }))}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={60}
                        label={({ name }) => name}
                        fill="#2563eb"
                        labelLine={false}
                        isAnimationActive={false}
                      />
                      <Tooltip formatter={(value, name) => [`${value}`, name]} />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default OfferHubDashboard;
