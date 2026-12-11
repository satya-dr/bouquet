import React, { useState } from 'react';
import Button from '../common/Button';
import './Shop.css';

const yarnColors = [
  { name: 'Crimson Red', hex: '#d6336c' },
  { name: 'Pastel Pink', hex: '#f783ac' },
  { name: 'Sunflower Yellow', hex: '#fcc419' },
  { name: 'Lavender Purple', hex: '#9775fa' },
  { name: 'Cream White', hex: '#f8f9fa' },
  { name: 'Sky Blue', hex: '#4dabf7' },
];

const wrapOptions = [
  { label: 'Classic Kraft Paper (Free)', extra: 0 },
  { label: 'Korean Matte Wrap (+₹49)', extra: 49 },
  { label: 'Gift Box with Fairy Lights (+₹99)', extra: 99 },
];

const CustomizerModal = ({ product, onClose, onAddCustomizedItem }) => {
  const [selectedColor, setSelectedColor] = useState(yarnColors[0].name);
  const [selectedWrap, setSelectedWrap] = useState(wrapOptions[0]);
  const [giftNote, setGiftNote] = useState('');

  if (!product) return null;

  const finalPrice = product.price + selectedWrap.extra;

  const handleConfirm = (e) => {
    e.preventDefault();
    const customizedProduct = {
      ...product,
      id: `${product.id}-${selectedColor}-${selectedWrap.extra}`,
      price: finalPrice,
      customization: {
        yarnColor: selectedColor,
        wrapStyle: selectedWrap.label,
        giftNote: giftNote.trim(),
      },
    };
    onAddCustomizedItem(customizedProduct);
    onClose();
  };

  return (
    <div className="custom-modal-backdrop d-flex align-items-center justify-content-center p-3">
      <div className="card border-0 shadow-lg rounded-4 custom-modal-card w-100">
        <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center p-3">
          <h5 className="fw-bold mb-0">Customize Your Wool Craft</h5>
          <button
            type="button"
            className="btn-close shadow-none"
            aria-label="Close"
            onClick={onClose}
          ></button>
        </div>

        <form onSubmit={handleConfirm}>
          <div className="card-body p-4">
            <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom">
              <img
                src={product.image}
                alt={product.name}
                className="rounded-3 modal-thumb"
              />
              <div>
                <h6 className="fw-bold mb-1">{product.name}</h6>
                <span className="text-muted small">Base Price: ₹{product.price}</span>
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold small">
                Choose Primary Yarn Color: <span className="floral-text">{selectedColor}</span>
              </label>
              <div className="d-flex flex-wrap gap-2">
                {yarnColors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`color-swatch-btn ${selectedColor === color.name ? 'active' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    onClick={() => setSelectedColor(color.name)}
                  ></button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold small">Packaging & Wrap Style</label>
              <select
                className="form-select rounded-3"
                value={selectedWrap.label}
                onChange={(e) => {
                  const found = wrapOptions.find((w) => w.label === e.target.value);
                  if (found) setSelectedWrap(found);
                }}
              >
                {wrapOptions.map((wrap) => (
                  <option key={wrap.label} value={wrap.label}>
                    {wrap.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-2">
              <label className="form-label fw-semibold small">
                Free Handwritten Message Card (Optional)
              </label>
              <textarea
                className="form-control rounded-3"
                rows="2"
                maxLength="120"
                placeholder="Write a short note to attach with your bouquet..."
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
              ></textarea>
            </div>
          </div>

          <div className="card-footer bg-light border-top d-flex justify-content-between align-items-center p-3 rounded-bottom-4">
            <div>
              <span className="text-muted small d-block">Total Price</span>
              <span className="fw-bold fs-5 text-dark">₹{finalPrice}</span>
            </div>
            <div className="d-flex gap-2">
              <Button variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Add Customized Item
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomizerModal;