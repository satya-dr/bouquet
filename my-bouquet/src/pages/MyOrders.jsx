// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import { downloadInvoice } from '../utils/invoiceGenerator';
// import Button from '../components/common/Button';

// const MyOrders = () => {
//   const { customer } = useAuth();
//   const navigate = useNavigate();

//   const [phoneInput, setPhoneInput] = useState('');
//   const [searchedPhone, setSearchedPhone] = useState('');
//   const [orders, setOrders] = useState([]);
//   const [selectedSlipOrder, setSelectedSlipOrder] = useState(null);

//   const loadOrdersByPhone = (phone) => {
//     if (!phone) return;
//     const allOrders = JSON.parse(localStorage.getItem('bouquet_orders') || '[]');
//     const matched = allOrders.filter(
//       (o) => o.customer.phone.trim() === phone.trim()
//     );
//     setOrders(matched);
//     setSearchedPhone(phone.trim());
//   };

//   useEffect(() => {
//     if (customer?.phone) {
//       setPhoneInput(customer.phone);
//       loadOrdersByPhone(customer.phone);
//     }
//   }, [customer]);

//   const handleLookup = (e) => {
//     e.preventDefault();
//     loadOrdersByPhone(phoneInput);
//   };

//   return (
//     <section className="py-5 bg-light min-vh-100">
//       <div className="container">
//         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
//           <div>
//             <h2 className="fw-bold mb-1">My Orders</h2>
//             <p className="text-muted small mb-0">
//               View your handmade wool order history, confirmation slips, and download invoices
//             </p>
//           </div>
//           <Button variant="outline" size="sm" onClick={() => navigate('/shop')}>
//             + Order More Crafts
//           </Button>
//         </div>

//         {!customer && (
//           <form
//             onSubmit={handleLookup}
//             className="card border-0 shadow-sm rounded-4 p-4 mb-4"
//             style={{ maxWidth: '520px' }}
//           >
//             <label className="form-label small fw-semibold">
//               Enter your registered Phone Number to view orders
//             </label>
//             <div className="d-flex gap-2">
//               <input
//                 type="tel"
//                 className="form-control rounded-3"
//                 placeholder="10-digit mobile number"
//                 required
//                 value={phoneInput}
//                 onChange={(e) => setPhoneInput(e.target.value)}
//               />
//               <Button type="submit" variant="primary" size="sm">
//                 Find Orders
//               </Button>
//             </div>
//           </form>
//         )}

//         {searchedPhone && orders.length === 0 ? (
//           <div className="card border-0 shadow-sm rounded-4 p-5 text-center">
//             <h5 className="fw-bold mb-2">No Orders Found</h5>
//             <p className="text-muted small mb-4">
//               No orders were placed with phone number <strong>{searchedPhone}</strong> yet.
//             </p>
//             <div>
//               <Button variant="primary" onClick={() => navigate('/shop')}>
//                 Explore Wool Bouquets & Keychains
//               </Button>
//             </div>
//           </div>
//         ) : (
//           <div className="d-flex flex-column gap-3">
//             {orders.map((order) => (
//               <div
//                 key={order.orderId}
//                 className="card border-0 shadow-sm rounded-4 p-4 bg-white"
//               >
//                 <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom pb-3 mb-3">
//                   <div>
//                     <span className="fw-bold fs-6 me-3">{order.orderId}</span>
//                     <span className="text-muted small">Ordered on {order.date}</span>
//                   </div>
//                   <div className="d-flex align-items-center gap-2">
//                     <span className="badge rounded-pill hero-tag px-3 py-2">
//                       {order.status || 'Order Placed'}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="row g-3 align-items-center">
//                   <div className="col-md-7">
//                     <div className="d-flex flex-column gap-2 small">
//                       {order.items.map((item) => (
//                         <div key={item.id} className="d-flex align-items-center gap-3">
//                           <img
//                             src={item.image}
//                             alt={item.name}
//                             className="rounded-3"
//                             style={{ width: '50px', height: '50px', objectFit: 'cover' }}
//                           />
//                           <div>
//                             <div className="fw-semibold">
//                               {item.name} × {item.quantity}
//                             </div>
//                             {item.customization && (
//                               <small className="text-muted">
//                                 Yarn Color: {item.customization.yarnColor}
//                               </small>
//                             )}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="col-md-5 text-md-end">
//                     <div className="mb-2">
//                       <span className="text-muted small me-2">Total Paid:</span>
//                       <span className="fw-bold fs-5 floral-text">₹{order.total}</span>
//                     </div>

//                     <div className="d-flex flex-wrap justify-content-md-end gap-2">
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => setSelectedSlipOrder(order)}
//                       >
//                         Confirmation Slip
//                       </Button>
//                       <Button
//                         variant="primary"
//                         size="sm"
//                         onClick={() => downloadInvoice(order)}
//                       >
//                         Download Invoice
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {selectedSlipOrder && (
//         <div
//           className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
//           style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', zIndex: 1060 }}
//         >
//           <div
//             className="card border-0 shadow-lg rounded-4 w-100 p-4"
//             style={{ maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}
//           >
//             <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
//               <h5 className="fw-bold mb-0">Confirmation Slip</h5>
//               <button
//                 type="button"
//                 className="btn-close shadow-none"
//                 onClick={() => setSelectedSlipOrder(null)}
//               ></button>
//             </div>

//             <div className="small">
//               <div className="d-flex justify-content-between mb-2">
//                 <span className="text-muted">Order ID:</span>
//                 <span className="fw-bold">{selectedSlipOrder.orderId}</span>
//               </div>
//               <div className="d-flex justify-content-between mb-2">
//                 <span className="text-muted">Date:</span>
//                 <span>{selectedSlipOrder.date}</span>
//               </div>
//               <div className="d-flex justify-content-between mb-2">
//                 <span className="text-muted">Status:</span>
//                 <span className="fw-semibold floral-text">
//                   {selectedSlipOrder.status || 'Order Placed'}
//                 </span>
//               </div>
//               <div className="d-flex justify-content-between mb-3 pb-2 border-bottom">
//                 <span className="text-muted">Payment:</span>
//                 <span>
//                   {selectedSlipOrder.customer.paymentMethod}
//                   {selectedSlipOrder.utrId ? ` (${selectedSlipOrder.utrId})` : ''}
//                 </span>
//               </div>

//               <div className="mb-3 pb-2 border-bottom">
//                 <div className="fw-bold mb-1">Delivery Details</div>
//                 <div>{selectedSlipOrder.customer.fullName}</div>
//                 <div className="text-muted">
//                   {selectedSlipOrder.customer.address}, {selectedSlipOrder.customer.city} –{' '}
//                   {selectedSlipOrder.customer.pincode}
//                 </div>
//               </div>

//               <div className="mb-3">
//                 <div className="fw-bold mb-1">Items</div>
//                 {selectedSlipOrder.items.map((item) => (
//                   <div key={item.id} className="d-flex justify-content-between mb-1">
//                     <span>
//                       {item.name} × {item.quantity}
//                     </span>
//                     <span className="fw-semibold">₹{item.price * item.quantity}</span>
//                   </div>
//                 ))}
//               </div>

//               <div className="d-flex justify-content-between fw-bold fs-6 border-top pt-2 mb-4">
//                 <span>Total Paid</span>
//                 <span className="floral-text">₹{selectedSlipOrder.total}</span>
//               </div>
//             </div>

//             <div className="d-flex justify-content-end gap-2">
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => setSelectedSlipOrder(null)}
//               >
//                 Close
//               </Button>
//               <Button
//                 variant="primary"
//                 size="sm"
//                 onClick={() => downloadInvoice(selectedSlipOrder)}
//               >
//                 Download Invoice
//               </Button>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default MyOrders;















import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { downloadInvoice } from '../utils/invoiceGenerator';
import API_BASE_URL from '../services/api';
import Button from '../components/common/Button';

const MyOrders = () => {
  const { customer } = useAuth();
  const navigate = useNavigate();

  const [phoneInput, setPhoneInput] = useState('');
  const [searchedPhone, setSearchedPhone] = useState('');
  const [orders, setOrders] = useState([]);
  const [selectedSlipOrder, setSelectedSlipOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadOrdersByPhone = async (phone) => {
    if (!phone) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/orders/user/${encodeURIComponent(phone.trim())}`);
      const data = await res.json();
      if (data.success) {
        setOrders(data.orders);
      }
    } catch {
      setOrders([]);
    }
    setSearchedPhone(phone.trim());
    setLoading(false);
  };

  useEffect(() => {
    if (customer?.phone) {
      setPhoneInput(customer.phone);
      loadOrdersByPhone(customer.phone);
    }
  }, [customer]);

  const handleLookup = (e) => {
    e.preventDefault();
    loadOrdersByPhone(phoneInput);
  };

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h2 className="fw-bold mb-1">My Orders</h2>
            <p className="text-muted small mb-0">
              View your handmade wool order history, confirmation slips, and download invoices
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate('/shop')}>
            + Order More Crafts
          </Button>
        </div>

        {!customer && (
          <form
            onSubmit={handleLookup}
            className="card border-0 shadow-sm rounded-4 p-4 mb-4"
            style={{ maxWidth: '520px' }}
          >
            <label className="form-label small fw-semibold">
              Enter your registered Phone Number to view orders
            </label>
            <div className="d-flex gap-2">
              <input
                type="tel"
                className="form-control rounded-3"
                placeholder="10-digit mobile number"
                required
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
              />
              <Button type="submit" variant="primary" size="sm">
                Find Orders
              </Button>
            </div>
          </form>
        )}

        {loading ? (
          <p className="text-muted">Loading orders...</p>
        ) : searchedPhone && orders.length === 0 ? (
          <div className="card border-0 shadow-sm rounded-4 p-5 text-center">
            <h5 className="fw-bold mb-2">No Orders Found</h5>
            <p className="text-muted small mb-4">
              No orders were placed with phone number <strong>{searchedPhone}</strong> yet.
            </p>
            <div>
              <Button variant="primary" onClick={() => navigate('/shop')}>
                Explore Wool Bouquets & Keychains
              </Button>
            </div>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {orders.map((order) => (
              <div
                key={order.orderId}
                className="card border-0 shadow-sm rounded-4 p-4 bg-white"
              >
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom pb-3 mb-3">
                  <div>
                    <span className="fw-bold fs-6 me-3">{order.orderId}</span>
                    <span className="text-muted small">Ordered on {order.date}</span>
                  </div>
                  <span className="badge rounded-pill hero-tag px-3 py-2">
                    {order.status || 'Order Placed'}
                  </span>
                </div>

                <div className="row g-3 align-items-center">
                  <div className="col-md-7">
                    <div className="d-flex flex-column gap-2 small">
                      {order.items.map((item, idx) => (
                        <div key={idx}>
                          <div className="fw-semibold">
                            {item.name} × {item.quantity}
                          </div>
                          {item.customization && (
                            <small className="text-muted">
                              Yarn Color: {item.customization.yarnColor}
                            </small>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="col-md-5 text-md-end">
                    <div className="mb-2">
                      <span className="text-muted small me-2">Total Paid:</span>
                      <span className="fw-bold fs-5 floral-text">₹{order.total}</span>
                    </div>

                    <div className="d-flex flex-wrap justify-content-md-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedSlipOrder(order)}
                      >
                        Confirmation Slip
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => downloadInvoice(order)}
                      >
                        Download Invoice
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedSlipOrder && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', zIndex: 1060 }}
        >
          <div
            className="card border-0 shadow-lg rounded-4 w-100 p-4"
            style={{ maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
              <h5 className="fw-bold mb-0">Confirmation Slip</h5>
              <button
                type="button"
                className="btn-close shadow-none"
                onClick={() => setSelectedSlipOrder(null)}
              ></button>
            </div>

            <div className="small">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Order ID:</span>
                <span className="fw-bold">{selectedSlipOrder.orderId}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Date:</span>
                <span>{selectedSlipOrder.date}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Status:</span>
                <span className="fw-semibold floral-text">
                  {selectedSlipOrder.status || 'Order Placed'}
                </span>
              </div>
              <div className="d-flex justify-content-between mb-3 pb-2 border-bottom">
                <span className="text-muted">Payment:</span>
                <span>
                  {selectedSlipOrder.customer.paymentMethod}
                  {selectedSlipOrder.utrId ? ` (${selectedSlipOrder.utrId})` : ''}
                </span>
              </div>

              <div className="mb-3 pb-2 border-bottom">
                <div className="fw-bold mb-1">Delivery Details</div>
                <div>{selectedSlipOrder.customer.fullName}</div>
                <div className="text-muted">
                  {selectedSlipOrder.customer.address}, {selectedSlipOrder.customer.city} –{' '}
                  {selectedSlipOrder.customer.pincode}
                </div>
              </div>

              <div className="mb-3">
                <div className="fw-bold mb-1">Items</div>
                {selectedSlipOrder.items.map((item, idx) => (
                  <div key={idx} className="d-flex justify-content-between mb-1">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="fw-semibold">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="d-flex justify-content-between fw-bold fs-6 border-top pt-2 mb-4">
                <span>Total Paid</span>
                <span className="floral-text">₹{selectedSlipOrder.total}</span>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setSelectedSlipOrder(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => downloadInvoice(selectedSlipOrder)}
              >
                Download Invoice
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MyOrders;