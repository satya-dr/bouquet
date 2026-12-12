// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import { downloadInvoice } from '../utils/invoiceGenerator';
// import Button from '../components/common/Button';

// const statusSteps = [
//   'Order Placed',
//   'Crafting in Progress',
//   'Packed & Ready',
//   'Dispatched',
//   'Delivered',
// ];

// const CustomerProfile = () => {
//   const { customer, updateCustomerAddress, logoutCustomer } = useAuth();
//   const navigate = useNavigate();

//   const [myOrders, setMyOrders] = useState([]);
//   const [expandedOrderId, setExpandedOrderId] = useState(null);
//   const [selectedSlipOrder, setSelectedSlipOrder] = useState(null);
//   const [addressForm, setAddressForm] = useState({
//     address: '',
//     city: '',
//     pincode: '',
//   });
//   const [savedNotice, setSavedNotice] = useState(false);

//   useEffect(() => {
//     if (!customer) {
//       navigate('/login');
//       return;
//     }

//     setAddressForm({
//       address: customer.address || '',
//       city: customer.city || '',
//       pincode: customer.pincode || '',
//     });

//     const allOrders = JSON.parse(localStorage.getItem('bouquet_orders') || '[]');
//     const filtered = allOrders.filter(
//       (o) => o.customer.phone.trim() === customer.phone.trim()
//     );
//     setMyOrders(filtered);
//   }, [customer, navigate]);

//   if (!customer) return null;

//   const handleSaveAddress = (e) => {
//     e.preventDefault();
//     updateCustomerAddress(addressForm);
//     setSavedNotice(true);
//     setTimeout(() => setSavedNotice(false), 2500);
//   };

//   const handleLogout = () => {
//     logoutCustomer();
//     navigate('/');
//   };

//   const toggleStatusTracker = (orderId) => {
//     setExpandedOrderId((prev) => (prev === orderId ? null : orderId));
//   };

//   return (
//     <section className="py-5 bg-light min-vh-100">
//       <div className="container">
//         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
//           <div>
//             <h2 className="fw-bold mb-0">Hello, {customer.name}</h2>
//             <p className="text-muted small mb-0">
//               {customer.phone} {customer.email ? `• ${customer.email}` : ''}
//             </p>
//           </div>
//           <Button variant="outline" size="sm" onClick={handleLogout}>
//             Logout
//           </Button>
//         </div>

//         <div className="row g-4">
//           <div className="col-lg-4">
//             <form
//               onSubmit={handleSaveAddress}
//               className="card border-0 shadow-sm rounded-4 p-4"
//             >
//               <h5 className="fw-bold mb-3">Saved Delivery Address</h5>

//               <div className="mb-3">
//                 <label className="form-label small fw-semibold">Street / House Address</label>
//                 <textarea
//                   rows="2"
//                   className="form-control rounded-3"
//                   placeholder="Enter full address"
//                   value={addressForm.address}
//                   onChange={(e) =>
//                     setAddressForm({ ...addressForm, address: e.target.value })
//                   }
//                 ></textarea>
//               </div>

//               <div className="row g-2 mb-3">
//                 <div className="col-7">
//                   <label className="form-label small fw-semibold">City / District</label>
//                   <input
//                     type="text"
//                     className="form-control rounded-3"
//                     value={addressForm.city}
//                     onChange={(e) =>
//                       setAddressForm({ ...addressForm, city: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="col-5">
//                   <label className="form-label small fw-semibold">Pincode</label>
//                   <input
//                     type="text"
//                     className="form-control rounded-3"
//                     value={addressForm.pincode}
//                     onChange={(e) =>
//                       setAddressForm({ ...addressForm, pincode: e.target.value })
//                     }
//                   />
//                 </div>
//               </div>

//               {savedNotice && (
//                 <p className="text-success small fw-semibold mb-2">
//                   Address saved for faster checkout!
//                 </p>
//               )}

//               <Button type="submit" variant="primary" size="sm" className="w-100">
//                 Save Address
//               </Button>
//             </form>
//           </div>

//           <div className="col-lg-8">
//             <div className="card border-0 shadow-sm rounded-4 p-4">
//               <h5 className="fw-bold mb-3">Your Orders ({myOrders.length})</h5>

//               {myOrders.length === 0 ? (
//                 <div className="text-center py-4">
//                   <p className="text-muted small mb-3">
//                     You haven't ordered any handmade wool crafts yet.
//                   </p>
//                   <Button variant="primary" size="sm" onClick={() => navigate('/shop')}>
//                     Start Shopping
//                   </Button>
//                 </div>
//               ) : (
//                 <div className="d-flex flex-column gap-3">
//                   {myOrders.map((order) => {
//                     const currentStatus = order.status || 'Order Placed';
//                     const currentStepIndex = Math.max(
//                       0,
//                       statusSteps.indexOf(currentStatus)
//                     );
//                     const isExpanded = expandedOrderId === order.orderId;

//                     return (
//                       <div
//                         key={order.orderId}
//                         className="border rounded-4 p-3 bg-white"
//                       >
//                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom pb-2 mb-2">
//                           <div>
//                             <span className="fw-bold me-2">{order.orderId}</span>
//                             <small className="text-muted">Placed on {order.date}</small>
//                           </div>
//                           <span className="badge rounded-pill hero-tag px-3 py-1">
//                             {currentStatus}
//                           </span>
//                         </div>

//                         <div className="small mb-3">
//                           {order.items.map((item) => (
//                             <div key={item.id} className="text-dark">
//                               {item.name} × {item.quantity}
//                               {item.customization && (
//                                 <span className="text-muted">
//                                   {' '}
//                                   ({item.customization.yarnColor})
//                                 </span>
//                               )}
//                             </div>
//                           ))}
//                         </div>

//                         <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 small pt-1">
//                           <div>
//                             <span className="text-muted me-2">
//                               {order.customer.paymentMethod}
//                             </span>
//                             <span className="fw-bold floral-text">₹{order.total}</span>
//                           </div>

//                           <div className="d-flex flex-wrap gap-2">
//                             <Button
//                               variant="outline"
//                               size="sm"
//                               onClick={() => toggleStatusTracker(order.orderId)}
//                             >
//                               {isExpanded ? 'Hide Status' : 'Check Status'}
//                             </Button>
//                             <Button
//                               variant="outline"
//                               size="sm"
//                               onClick={() => setSelectedSlipOrder(order)}
//                             >
//                               Slip
//                             </Button>
//                             <Button
//                               variant="primary"
//                               size="sm"
//                               onClick={() => downloadInvoice(order)}
//                             >
//                               Invoice
//                             </Button>
//                           </div>
//                         </div>

//                         {isExpanded && (
//                           <div className="mt-3 pt-3 border-top bg-light rounded-3 p-3">
//                             <div className="fw-semibold small mb-2">
//                               Live Crafting & Delivery Progress
//                             </div>
//                             <div className="d-flex flex-column gap-2">
//                               {statusSteps.map((step, index) => {
//                                 const isCompleted = index <= currentStepIndex;
//                                 return (
//                                   <div
//                                     key={step}
//                                     className="d-flex align-items-center gap-2"
//                                   >
//                                     <span
//                                       className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold"
//                                       style={{
//                                         width: '22px',
//                                         height: '22px',
//                                         fontSize: '0.72rem',
//                                         backgroundColor: isCompleted
//                                           ? '#d6336c'
//                                           : '#dee2e6',
//                                         color: isCompleted ? '#ffffff' : '#6c757d',
//                                       }}
//                                     >
//                                       {isCompleted ? '✓' : index + 1}
//                                     </span>
//                                     <span
//                                       className={`small ${
//                                         isCompleted
//                                           ? 'fw-semibold text-dark'
//                                           : 'text-muted'
//                                       }`}
//                                     >
//                                       {step}
//                                     </span>
//                                   </div>
//                                 );
//                               })}
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {selectedSlipOrder && (
//         <div
//           className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
//           style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', zIndex: 1060 }}
//         >
//           <div
//             className="card border-0 shadow-lg rounded-4 w-100 p-4"
//             style={{ maxWidth: '480px', maxHeight: '90vh', overflowY: 'auto' }}
//           >
//             <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
//               <h5 className="fw-bold mb-0">Order Confirmation Slip</h5>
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
//               <div className="d-flex justify-content-between mb-3 pb-2 border-bottom">
//                 <span className="text-muted">Status:</span>
//                 <span className="fw-semibold floral-text">
//                   {selectedSlipOrder.status || 'Order Placed'}
//                 </span>
//               </div>

//               <div className="mb-3 pb-2 border-bottom">
//                 <div className="fw-bold mb-1">Delivery Address</div>
//                 <div>{selectedSlipOrder.customer.fullName}</div>
//                 <div className="text-muted">
//                   {selectedSlipOrder.customer.address}, {selectedSlipOrder.customer.city} –{' '}
//                   {selectedSlipOrder.customer.pincode}
//                 </div>
//               </div>

//               <div className="mb-3">
//                 <div className="fw-bold mb-1">Ordered Crafts</div>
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

// export default CustomerProfile;
























import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { downloadInvoice } from '../utils/invoiceGenerator';
import API_BASE_URL from '../services/api';
import Button from '../components/common/Button';

const statusSteps = [
  'Order Placed',
  'Crafting in Progress',
  'Packed & Ready',
  'Dispatched',
  'Delivered',
];

const CustomerProfile = () => {
  const { customer, updateCustomerAddress, logoutCustomer } = useAuth();
  const navigate = useNavigate();

  const [myOrders, setMyOrders] = useState([]);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [selectedSlipOrder, setSelectedSlipOrder] = useState(null);
  const [addressForm, setAddressForm] = useState({
    address: '',
    city: '',
    pincode: '',
  });
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!customer) {
      navigate('/login');
      return;
    }

    setAddressForm({
      address: customer.address || '',
      city: customer.city || '',
      pincode: customer.pincode || '',
    });

    const fetchOrders = async () => {
      try {
        const res = await fetch(
          `${API_BASE_URL}/orders/user/${encodeURIComponent(customer.phone.trim())}`
        );
        const data = await res.json();
        if (data.success) {
          setMyOrders(data.orders);
        }
      } catch {
        setMyOrders([]);
      }
    };

    fetchOrders();
  }, [customer, navigate]);

  if (!customer) return null;

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    await updateCustomerAddress(addressForm);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleLogout = () => {
    logoutCustomer();
    navigate('/');
  };

  const toggleStatusTracker = (orderId) => {
    setExpandedOrderId((prev) => (prev === orderId ? null : orderId));
  };

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h2 className="fw-bold mb-0">Hello, {customer.name}</h2>
            <p className="text-muted small mb-0">
              {customer.phone} {customer.email ? `• ${customer.email}` : ''}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <div className="row g-4">
          <div className="col-lg-4">
            <form
              onSubmit={handleSaveAddress}
              className="card border-0 shadow-sm rounded-4 p-4"
            >
              <h5 className="fw-bold mb-3">Saved Delivery Address</h5>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Street / House Address</label>
                <textarea
                  rows="2"
                  className="form-control rounded-3"
                  placeholder="Enter full address"
                  value={addressForm.address}
                  onChange={(e) =>
                    setAddressForm({ ...addressForm, address: e.target.value })
                  }
                ></textarea>
              </div>

              <div className="row g-2 mb-3">
                <div className="col-7">
                  <label className="form-label small fw-semibold">City / District</label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    value={addressForm.city}
                    onChange={(e) =>
                      setAddressForm({ ...addressForm, city: e.target.value })
                    }
                  />
                </div>
                <div className="col-5">
                  <label className="form-label small fw-semibold">Pincode</label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    value={addressForm.pincode}
                    onChange={(e) =>
                      setAddressForm({ ...addressForm, pincode: e.target.value })
                    }
                  />
                </div>
              </div>

              {savedNotice && (
                <p className="text-success small fw-semibold mb-2">
                  Address saved for faster checkout!
                </p>
              )}

              <Button type="submit" variant="primary" size="sm" className="w-100">
                Save Address
              </Button>
            </form>
          </div>

          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h5 className="fw-bold mb-3">Your Orders ({myOrders.length})</h5>

              {myOrders.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted small mb-3">
                    You haven't ordered any handmade wool crafts yet.
                  </p>
                  <Button variant="primary" size="sm" onClick={() => navigate('/shop')}>
                    Start Shopping
                  </Button>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {myOrders.map((order) => {
                    const currentStatus = order.status || 'Order Placed';
                    const currentStepIndex = Math.max(
                      0,
                      statusSteps.indexOf(currentStatus)
                    );
                    const isExpanded = expandedOrderId === order.orderId;

                    return (
                      <div
                        key={order.orderId}
                        className="border rounded-4 p-3 bg-white"
                      >
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom pb-2 mb-2">
                          <div>
                            <span className="fw-bold me-2">{order.orderId}</span>
                            <small className="text-muted">Placed on {order.date}</small>
                          </div>
                          <span className="badge rounded-pill hero-tag px-3 py-1">
                            {currentStatus}
                          </span>
                        </div>

                        <div className="small mb-3">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="text-dark">
                              {item.name} × {item.quantity}
                              {item.customization && (
                                <span className="text-muted">
                                  {' '}
                                  ({item.customization.yarnColor})
                                </span>
                              )}
                            </div>
                          ))}
                        </div>

                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 small pt-1">
                          <div>
                            <span className="text-muted me-2">
                              {order.customer.paymentMethod}
                            </span>
                            <span className="fw-bold floral-text">₹{order.total}</span>
                          </div>

                          <div className="d-flex flex-wrap gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => toggleStatusTracker(order.orderId)}
                            >
                              {isExpanded ? 'Hide Status' : 'Check Status'}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedSlipOrder(order)}
                            >
                              Slip
                            </Button>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => downloadInvoice(order)}
                            >
                              Invoice
                            </Button>
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="mt-3 pt-3 border-top bg-light rounded-3 p-3">
                            <div className="fw-semibold small mb-2">
                              Live Crafting & Delivery Progress
                            </div>
                            <div className="d-flex flex-column gap-2">
                              {statusSteps.map((step, index) => {
                                const isCompleted = index <= currentStepIndex;
                                return (
                                  <div
                                    key={step}
                                    className="d-flex align-items-center gap-2"
                                  >
                                    <span
                                      className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold"
                                      style={{
                                        width: '22px',
                                        height: '22px',
                                        fontSize: '0.72rem',
                                        backgroundColor: isCompleted
                                          ? '#d6336c'
                                          : '#dee2e6',
                                        color: isCompleted ? '#ffffff' : '#6c757d',
                                      }}
                                    >
                                      {isCompleted ? '✓' : index + 1}
                                    </span>
                                    <span
                                      className={`small ${
                                        isCompleted
                                          ? 'fw-semibold text-dark'
                                          : 'text-muted'
                                      }`}
                                    >
                                      {step}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {selectedSlipOrder && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', zIndex: 1060 }}
        >
          <div
            className="card border-0 shadow-lg rounded-4 w-100 p-4"
            style={{ maxWidth: '480px', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
              <h5 className="fw-bold mb-0">Order Confirmation Slip</h5>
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
              <div className="d-flex justify-content-between mb-3 pb-2 border-bottom">
                <span className="text-muted">Status:</span>
                <span className="fw-semibold floral-text">
                  {selectedSlipOrder.status || 'Order Placed'}
                </span>
              </div>

              <div className="mb-3 pb-2 border-bottom">
                <div className="fw-bold mb-1">Delivery Address</div>
                <div>{selectedSlipOrder.customer.fullName}</div>
                <div className="text-muted">
                  {selectedSlipOrder.customer.address}, {selectedSlipOrder.customer.city} –{' '}
                  {selectedSlipOrder.customer.pincode}
                </div>
              </div>

              <div className="mb-3">
                <div className="fw-bold mb-1">Ordered Crafts</div>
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

export default CustomerProfile;