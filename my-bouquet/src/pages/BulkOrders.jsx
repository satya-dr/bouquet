// import React, { useState } from 'react';
// import Button from '../components/common/Button';

// const BulkOrders = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     phone: '',
//     occasion: 'Wedding Return Gifts',
//     itemType: 'Mini Wool Flower Keychains',
//     quantity: 25,
//     deliveryDate: '',
//     notes: '',
//   });

//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     try {
//       const existing = JSON.parse(localStorage.getItem('bouquet_bulk_inquiries') || '[]');
//       const newInquiry = {
//         id: `BLK-${Math.floor(1000 + Math.random() * 9000)}`,
//         ...formData,
//         submittedAt: new Date().toLocaleDateString('en-IN'),
//       };
//       localStorage.setItem('bouquet_bulk_inquiries', JSON.stringify([newInquiry, ...existing]));
//     } catch {
//       // Ignore storage errors
//     }
//     setSubmitted(true);
//   };

//   return (
//     <section className="py-5 bg-light min-vh-100">
//       <div className="container">
//         <div className="row g-5 align-items-center">
//           <div className="col-lg-5">
//             <span className="badge rounded-pill hero-tag px-3 py-2 mb-3">
//               Special Event Pricing
//             </span>
//             <h2 className="fw-bold mb-3">
//               Bulk & Return Gift <span className="floral-text">Wool Orders</span>
//             </h2>
//             <p className="text-muted mb-4">
//               Planning wedding favours, birthday return gifts, or college fest goodies? Get custom color themes and discounted bulk rates on orders of 15+ handmade pieces.
//             </p>

//             <div className="d-flex flex-column gap-3 small">
//               <div className="bg-white p-3 rounded-4 shadow-sm">
//                 <strong className="d-block floral-text mb-1">15 – 49 Pieces (10% Off)</strong>
//                 <span className="text-muted">Ideal for intimate birthdays and baby showers.</span>
//               </div>
//               <div className="bg-white p-3 rounded-4 shadow-sm">
//                 <strong className="d-block floral-text mb-1">50+ Pieces (20% Off + Free Tags)</strong>
//                 <span className="text-muted">
//                   Includes complimentary personalized thank-you tags on every keychain or stem.
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className="col-lg-7">
//             <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
//               {submitted ? (
//                 <div className="text-center py-4">
//                   <div
//                     className="rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-3"
//                     style={{
//                       width: '60px',
//                       height: '60px',
//                       backgroundColor: '#ffe3ec',
//                       color: '#d6336c',
//                       fontSize: '1.75rem',
//                     }}
//                   >
//                     ✓
//                   </div>
//                   <h4 className="fw-bold mb-2">Bulk Inquiry Received!</h4>
//                   <p className="text-muted small mb-4">
//                     We will reach out to <strong>{formData.phone}</strong> within 24 hours with custom yarn samples and a discounted quote.
//                   </p>
//                   <Button variant="outline" onClick={() => setSubmitted(false)}>
//                     Submit Another Request
//                   </Button>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit}>
//                   <h5 className="fw-bold mb-4">Request a Custom Bulk Quote</h5>

//                   <div className="row g-3 mb-3">
//                     <div className="col-sm-6">
//                       <label className="form-label small fw-semibold">Your Name</label>
//                       <input
//                         type="text"
//                         name="name"
//                         className="form-control rounded-3"
//                         required
//                         value={formData.name}
//                         onChange={handleChange}
//                       />
//                     </div>
//                     <div className="col-sm-6">
//                       <label className="form-label small fw-semibold">WhatsApp / Phone Number</label>
//                       <input
//                         type="tel"
//                         name="phone"
//                         className="form-control rounded-3"
//                         required
//                         value={formData.phone}
//                         onChange={handleChange}
//                       />
//                     </div>
//                   </div>

//                   <div className="row g-3 mb-3">
//                     <div className="col-sm-6">
//                       <label className="form-label small fw-semibold">Occasion</label>
//                       <select
//                         name="occasion"
//                         className="form-select rounded-3"
//                         value={formData.occasion}
//                         onChange={handleChange}
//                       >
//                         <option>Wedding Return Gifts</option>
//                         <option>Birthday Party Favours</option>
//                         <option>Corporate / College Event</option>
//                         <option>Festive Hamper</option>
//                       </select>
//                     </div>
//                     <div className="col-sm-6">
//                       <label className="form-label small fw-semibold">Preferred Craft Item</label>
//                       <select
//                         name="itemType"
//                         className="form-select rounded-3"
//                         value={formData.itemType}
//                         onChange={handleChange}
//                       >
//                         <option>Mini Wool Flower Keychains</option>
//                         <option>Single Wool Rose / Tulip Stems</option>
//                         <option>Mini Crochet Bouquets</option>
//                         <option>Car & Bag Charms</option>
//                       </select>
//                     </div>
//                   </div>

//                   <div className="row g-3 mb-3">
//                     <div className="col-sm-6">
//                       <label className="form-label small fw-semibold">Estimated Quantity (Min 15)</label>
//                       <input
//                         type="number"
//                         name="quantity"
//                         min="15"
//                         className="form-control rounded-3"
//                         required
//                         value={formData.quantity}
//                         onChange={handleChange}
//                       />
//                     </div>
//                     <div className="col-sm-6">
//                       <label className="form-label small fw-semibold">Needed By Date</label>
//                       <input
//                         type="date"
//                         name="deliveryDate"
//                         className="form-control rounded-3"
//                         required
//                         value={formData.deliveryDate}
//                         onChange={handleChange}
//                       />
//                     </div>
//                   </div>

//                   <div className="mb-4">
//                     <label className="form-label small fw-semibold">
//                       Color Theme & Customization Notes
//                     </label>
//                     <textarea
//                       name="notes"
//                       rows="3"
//                       className="form-control rounded-3"
//                       placeholder="Mention preferred yarn colors, tag text, or packaging ideas..."
//                       value={formData.notes}
//                       onChange={handleChange}
//                     ></textarea>
//                   </div>

//                   <Button type="submit" variant="primary" size="lg" className="w-100">
//                     Get Bulk Quote
//                   </Button>
//                 </form>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default BulkOrders;




















import React, { useState } from 'react';
import API_BASE_URL from '../services/api';
import Button from '../components/common/Button';

const BulkOrders = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    occasion: 'Wedding Return Gifts',
    itemType: 'Mini Wool Flower Keychains',
    quantity: 25,
    deliveryDate: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/bulk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      }
    } catch {
      alert('Server connection failed.');
    }
  };

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-5">
            <span className="badge rounded-pill hero-tag px-3 py-2 mb-3">
              Special Event Pricing
            </span>
            <h2 className="fw-bold mb-3">
              Bulk & Return Gift <span className="floral-text">Wool Orders</span>
            </h2>
            <p className="text-muted mb-4">
              Planning wedding favours, birthday return gifts, or college fest goodies? Get custom color themes and discounted bulk rates on orders of 15+ handmade pieces.
            </p>

            <div className="d-flex flex-column gap-3 small">
              <div className="bg-white p-3 rounded-4 shadow-sm">
                <strong className="d-block floral-text mb-1">15 – 49 Pieces (10% Off)</strong>
                <span className="text-muted">Ideal for intimate birthdays and baby showers.</span>
              </div>
              <div className="bg-white p-3 rounded-4 shadow-sm">
                <strong className="d-block floral-text mb-1">50+ Pieces (20% Off + Free Tags)</strong>
                <span className="text-muted">
                  Includes complimentary personalized thank-you tags on every keychain or stem.
                </span>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
              {submitted ? (
                <div className="text-center py-4">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{
                      width: '60px',
                      height: '60px',
                      backgroundColor: '#ffe3ec',
                      color: '#d6336c',
                      fontSize: '1.75rem',
                    }}
                  >
                    ✓
                  </div>
                  <h4 className="fw-bold mb-2">Bulk Inquiry Received!</h4>
                  <p className="text-muted small mb-4">
                    We will reach out to <strong>{formData.phone}</strong> within 24 hours with custom yarn samples and a discounted quote.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h5 className="fw-bold mb-4">Request a Custom Bulk Quote</h5>

                  <div className="row g-3 mb-3">
                    <div className="col-sm-6">
                      <label className="form-label small fw-semibold">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control rounded-3"
                        required
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label small fw-semibold">WhatsApp / Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        className="form-control rounded-3"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-sm-6">
                      <label className="form-label small fw-semibold">Occasion</label>
                      <select
                        name="occasion"
                        className="form-select rounded-3"
                        value={formData.occasion}
                        onChange={handleChange}
                      >
                        <option>Wedding Return Gifts</option>
                        <option>Birthday Party Favours</option>
                        <option>Corporate / College Event</option>
                        <option>Festive Hamper</option>
                      </select>
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label small fw-semibold">Preferred Craft Item</label>
                      <select
                        name="itemType"
                        className="form-select rounded-3"
                        value={formData.itemType}
                        onChange={handleChange}
                      >
                        <option>Mini Wool Flower Keychains</option>
                        <option>Single Wool Rose / Tulip Stems</option>
                        <option>Mini Crochet Bouquets</option>
                        <option>Car & Bag Charms</option>
                      </select>
                    </div>
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-sm-6">
                      <label className="form-label small fw-semibold">Estimated Quantity (Min 15)</label>
                      <input
                        type="number"
                        name="quantity"
                        min="15"
                        className="form-control rounded-3"
                        required
                        value={formData.quantity}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label small fw-semibold">Needed By Date</label>
                      <input
                        type="date"
                        name="deliveryDate"
                        className="form-control rounded-3"
                        required
                        value={formData.deliveryDate}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label small fw-semibold">
                      Color Theme & Customization Notes
                    </label>
                    <textarea
                      name="notes"
                      rows="3"
                      className="form-control rounded-3"
                      placeholder="Mention preferred yarn colors, tag text, or packaging ideas..."
                      value={formData.notes}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-100">
                    Get Bulk Quote
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BulkOrders;