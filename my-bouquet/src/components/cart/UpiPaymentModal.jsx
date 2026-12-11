import React, { useState } from 'react';
import Button from '../common/Button';

const UpiPaymentModal = ({
  isOpen,
  amount,
  orderId,
  upiId = 'mybouquet@upi',
  merchantName = 'MyBouquet Crafts',
  onClose,
  onConfirmPayment,
}) => {
  const [utrNumber, setUtrNumber] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
    merchantName
  )}&am=${amount}&cu=INR&tn=${encodeURIComponent(`Order ${orderId}`)}`;

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    upiUri
  )}`;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedUtr = utrNumber.trim();
    if (cleanedUtr.length < 10) {
      setError('Please enter a valid 12-digit UPI Transaction / UTR ID.');
      return;
    }
    setError('');
    onConfirmPayment(cleanedUtr);
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: 1060 }}
    >
      <div
        className="card border-0 shadow-lg rounded-4 w-100 overflow-hidden"
        style={{ maxWidth: '430px', maxHeight: '92vh', overflowY: 'auto' }}
      >
        <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center p-3">
          <h5 className="fw-bold mb-0">Pay via UPI</h5>
          <button
            type="button"
            className="btn-close shadow-none"
            aria-label="Close"
            onClick={onClose}
          ></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="card-body p-4 text-center">
            <span className="badge rounded-pill hero-tag px-3 py-1 mb-2">
              Order Ref: {orderId}
            </span>
            <h3 className="fw-bold floral-text mb-1">₹{amount}</h3>
            <p className="text-muted small mb-3">
              Scan with GPay, PhonePe, Paytm, or any UPI app
            </p>

            <div className="d-inline-block p-2 bg-white border rounded-4 shadow-sm mb-3">
              <img
                src={qrCodeUrl}
                alt="UPI Payment QR Code"
                width="200"
                height="200"
                className="img-fluid"
              />
            </div>

            <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
              <span className="badge bg-light text-dark border px-3 py-2 fw-medium">
                {upiId}
              </span>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                onClick={handleCopyUpi}
              >
                {copied ? 'Copied!' : 'Copy ID'}
              </button>
            </div>

            <div className="d-block d-md-none mb-3">
              <a
                href={upiUri}
                className="btn btn-sm btn-outline-danger rounded-pill px-4"
              >
                Open UPI App Directly
              </a>
            </div>

            <div className="text-start border-top pt-3 mt-2">
              <label className="form-label small fw-semibold mb-1">
                Enter 12-Digit UPI Transaction / UTR ID *
              </label>
              <input
                type="text"
                className="form-control rounded-3"
                placeholder="e.g. 432198765432"
                maxLength="20"
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                required
              />
              {error && <small className="text-danger d-block mt-1">{error}</small>}
              <small className="text-muted d-block mt-1">
                We will verify this UTR ID before dispatching your handmade craft.
              </small>
            </div>
          </div>

          <div className="card-footer bg-light border-top d-flex justify-content-end gap-2 p-3">
            <Button variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Confirm Payment
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpiPaymentModal;