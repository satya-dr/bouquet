import React from 'react';
import './Home.css';

const reviews = [
  {
    id: 1,
    name: 'Ananya Sen',
    city: 'Alipurduar',
    product: 'Handmade Crochet Red Rose Bouquet',
    rating: 5,
    comment:
      'Ordered this for my best friend’s birthday and she literally cried happy tears! The yarn quality is super soft and looks even prettier in person.',
  },
  {
    id: 2,
    name: 'Rohan Das',
    city: 'Falakata',
    product: 'Mini Sunflower Wool Keychain',
    rating: 5,
    comment:
      'Got two sunflower keychains for my bike and backpack. Very sturdy stitching and vibrant yellow color. Worth every rupee.',
  },
  {
    id: 3,
    name: 'Priyanka Sharma',
    city: 'Dhupguri',
    product: 'Pastel Tulip & Daisy Yarn Bouquet',
    rating: 5,
    comment:
      'Unlike real flowers that die in two days, this sits on my study desk every day. Loved the custom handwritten note card too!',
  },
];

const CustomerReviews = () => {
  return (
    <section className="py-5 bg-white">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge rounded-pill hero-tag px-3 py-2 mb-2">
            Loved Across Alipurduar
          </span>
          <h2 className="fw-bold mb-1">What Our Customers Say</h2>
          <p className="text-muted small mb-0">
            Real feedback from buyers who gifted everlasting wool crafts
          </p>
        </div>

        <div className="row g-4 mb-5">
          {reviews.map((review) => (
            <div className="col-12 col-md-4" key={review.id}>
              <div className="card border-0 shadow-sm rounded-4 h-100 p-4 review-card">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-warning fw-bold">
                    {'★'.repeat(review.rating)}
                  </span>
                  <span className="badge bg-light text-muted fw-normal border">
                    Verified Buyer
                  </span>
                </div>

                <p className="text-dark small mb-4 flex-grow-1">
                  "{review.comment}"
                </p>

                <div className="border-top pt-3">
                  <h6 className="fw-bold mb-0">{review.name}</h6>
                  <small className="text-muted d-block">{review.city}</small>
                  <small className="floral-text fw-medium">
                    Purchased: {review.product}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-4 p-4 p-md-5 care-guide-box">
          <div className="row align-items-center g-4">
            <div className="col-lg-5">
              <h4 className="fw-bold mb-2">Wool Craft Care Guide</h4>
              <p className="text-muted small mb-0">
                Keep your handmade crochet bouquets and keychains looking brand new for years with three simple habits:
              </p>
            </div>
            <div className="col-lg-7">
              <div className="row g-3 small">
                <div className="col-sm-4">
                  <div className="bg-white rounded-3 p-3 h-100 shadow-sm">
                    <strong className="d-block mb-1 floral-text">1. Gentle Dusting</strong>
                    <span className="text-muted">
                      Use a soft dry brush or cool hairdryer air to remove dust.
                    </span>
                  </div>
                </div>
                <div className="col-sm-4">
                  <div className="bg-white rounded-3 p-3 h-100 shadow-sm">
                    <strong className="d-block mb-1 floral-text">2. Spot Clean Only</strong>
                    <span className="text-muted">
                      Dab keychains gently with mild soap water; never machine wash.
                    </span>
                  </div>
                </div>
                <div className="col-sm-4">
                  <div className="bg-white rounded-3 p-3 h-100 shadow-sm">
                    <strong className="d-block mb-1 floral-text">3. Shade Dry</strong>
                    <span className="text-muted">
                      Keep away from harsh direct sunlight to preserve bright yarn colors.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;