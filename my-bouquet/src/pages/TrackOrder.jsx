// import React, { useState } from 'react';
// import Button from '../components/common/Button';

// const statusSteps = [
//   'Order Placed',
//   'Crafting in Progress',
//   'Packed & Ready',
//   'Dispatched',
//   'Delivered',
// ];

// const TrackOrder = () => {
//   const [orderId, setOrderId] = useState('');
//   const [phone, setPhone] = useState('');
//   const [foundOrder, setFoundOrder] = useState(null);
//   const [error, setError] = useState('');

//   const handleTrack = (e) => {
//     e.preventDefault();
//     setError('');
//     setFoundOrder(null);

//     try {
//       const savedOrders = JSON.parse(localStorage.getItem('bouquet_orders') || '[]');
//       const match = savedOrders.find(
//         (o) =>
//           o.orderId.toLowerCase() === orderId.trim().toLowerCase() &&
//           o.customer.phone.trim() === phone.trim()
//       );

//       if (match) {
//         setFoundOrder(match);
//       } else {
//         setError('No order found with this Order ID and Phone Number.');
//       }
//     } catch {
//       setError('Unable to fetch order details right now.');
//     }
//   };

//   const currentStepIndex = foundOrder
//     ? Math.max(0, statusSteps.indexOf(foundOrder.status || 'Order Placed'))
//     : 0;

//   return (
//     <section className="py-5 bg-light min-vh-100">
//       <div className="container">
//         <div className="mx-auto" style={{ maxWidth: '620px' }}>
//           <div className="text-center mb-4">
//             <h2 className="fw-bold mb-1">Track Your Craft</h2>
//             <p className="text-muted small mb-0">
//               Enter your Order ID and registered phone number to check crafting & shipping progress
//             </p>
//           </div>

//           <form
//             onSubmit={handleTrack}
//             className="card border-0 shadow-sm rounded-4 p-4 mb-4"
//           >
//             <div className="row g-3">
//               <div className="col-sm-6">
//                 <label className="form-label small fw-semibold">Order ID</label>
//                 <input
//                   type="text"
//                   className="form-control rounded-3"
//                   placeholder="e.g. BQ-482910"
//                   required
//                   value={orderId}
//                   onChange={(e) => setOrderId(e.target.value)}
//                 />
//               </div>
//               <div className="col-sm-6">
//                 <label className="form-label small fw-semibold">Phone Number</label>
//                 <input
//                   type="tel"
//                   className="form-control rounded-3"
//                   placeholder="10-digit mobile number"
//                   required
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value)}
//                 />
//               </div>
//             </div>

//             {error && <p className="text-danger small mt-3 mb-0">{error}</p>}

//             <div className="mt-4">
//               <Button type="submit" variant="primary" className="w-100">
//                 Track Order
//               </Button>
//             </div>
//           </form>

//           {foundOrder && (
//             <div className="card border-0 shadow-sm rounded-4 p-4">
//               <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
//                 <div>
//                   <span className="text-muted small d-block">Order ID</span>
//                   <h5 className="fw-bold mb-0">{foundOrder.orderId}</h5>
//                 </div>
//                 <span className="badge rounded-pill hero-tag px-3 py-2">
//                   {foundOrder.status || 'Order Placed'}
//                 </span>
//               </div>

//               <div className="mb-4">
//                 <div className="d-flex flex-column gap-2">
//                   {statusSteps.map((step, index) => {
//                     const isCompleted = index <= currentStepIndex;
//                     return (
//                       <div key={step} className="d-flex align-items-center gap-3">
//                         <span
//                           className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold small"
//                           style={{
//                             width: '28px',
//                             height: '28px',
//                             backgroundColor: isCompleted ? '#d6336c' : '#e9ecef',
//                             color: isCompleted ? '#ffffff' : '#6c757d',
//                           }}
//                         >
//                           {isCompleted ? '✓' : index + 1}
//                         </span>
//                         <span
//                           className={`small ${
//                             isCompleted ? 'fw-bold text-dark' : 'text-muted'
//                           }`}
//                         >
//                           {step}
//                         </span>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>

//               <div className="bg-light rounded-3 p-3 small">
//                 <div className="d-flex justify-content-between mb-1">
//                   <span className="text-muted">Recipient:</span>
//                   <span className="fw-semibold">{foundOrder.customer.fullName}</span>
//                 </div>
//                 <div className="d-flex justify-content-between mb-1">
//                   <span className="text-muted">Destination:</span>
//                   <span>
//                     {foundOrder.customer.city} – {foundOrder.customer.pincode}
//                   </span>
//                 </div>
//                 <div className="d-flex justify-content-between">
//                   <span className="text-muted">Total Amount:</span>
//                   <span className="fw-bold floral-text">₹{foundOrder.total}</span>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TrackOrder;

















import React, { useState } from 'react';
import API_BASE_URL from '../services/api';
import Button from '../components/common/Button';

const statusSteps = [
  'Order Placed',
  'Crafting in Progress',
  'Packed & Ready',
  'Dispatched',
  'Delivered',
];

const TrackOrder = () => {
  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');
  const [foundOrder, setFoundOrder] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    setError('');
    setFoundOrder(null);

    try {
      const res = await fetch(
        `${API_BASE_URL}/orders/track?orderId=${encodeURIComponent(
          orderId.trim()
        )}&phone=${encodeURIComponent(phone.trim())}`
      );
      const data = await res.json();
      if (data.success) {
        setFoundOrder(data.order);
      } else {
        setError('No order found with this Order ID and Phone Number.');
      }
    } catch {
      setError('Unable to connect to server.');
    }
  };

  const currentStepIndex = foundOrder
    ? Math.max(0, statusSteps.indexOf(foundOrder.status || 'Order Placed'))
    : 0;

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="mx-auto" style={{ maxWidth: '620px' }}>
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-1">Track Your Craft</h2>
            <p className="text-muted small mb-0">
              Enter your Order ID and registered phone number to check crafting & shipping progress
            </p>
          </div>

          <form
            onSubmit={handleTrack}
            className="card border-0 shadow-sm rounded-4 p-4 mb-4"
          >
            <div className="row g-3">
              <div className="col-sm-6">
                <label className="form-label small fw-semibold">Order ID</label>
                <input
                  type="text"
                  className="form-control rounded-3"
                  placeholder="e.g. BQ-482910"
                  required
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                />
              </div>
              <div className="col-sm-6">
                <label className="form-label small fw-semibold">Phone Number</label>
                <input
                  type="tel"
                  className="form-control rounded-3"
                  placeholder="10-digit mobile number"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            {error && <p className="text-danger small mt-3 mb-0">{error}</p>}

            <div className="mt-4">
              <Button type="submit" variant="primary" className="w-100">
                Track Order
              </Button>
            </div>
          </form>

          {foundOrder && (
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
                <div>
                  <span className="text-muted small d-block">Order ID</span>
                  <h5 className="fw-bold mb-0">{foundOrder.orderId}</h5>
                </div>
                <span className="badge rounded-pill hero-tag px-3 py-2">
                  {foundOrder.status || 'Order Placed'}
                </span>
              </div>

              <div className="mb-4">
                <div className="d-flex flex-column gap-2">
                  {statusSteps.map((step, index) => {
                    const isCompleted = index <= currentStepIndex;
                    return (
                      <div key={step} className="d-flex align-items-center gap-3">
                        <span
                          className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold small"
                          style={{
                            width: '28px',
                            height: '28px',
                            backgroundColor: isCompleted ? '#d6336c' : '#e9ecef',
                            color: isCompleted ? '#ffffff' : '#6c757d',
                          }}
                        >
                          {isCompleted ? '✓' : index + 1}
                        </span>
                        <span
                          className={`small ${
                            isCompleted ? 'fw-bold text-dark' : 'text-muted'
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-light rounded-3 p-3 small">
                <div className="d-flex justify-content-between mb-1">
                  <span className="text-muted">Recipient:</span>
                  <span className="fw-semibold">{foundOrder.customer.fullName}</span>
                </div>
                <div className="d-flex justify-content-between mb-1">
                  <span className="text-muted">Destination:</span>
                  <span>
                    {foundOrder.customer.city} – {foundOrder.customer.pincode}
                  </span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Total Amount:</span>
                  <span className="fw-bold floral-text">₹{foundOrder.total}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TrackOrder;