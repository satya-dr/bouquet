import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import API_BASE_URL from '../services/api';
import Button from '../components/common/Button';
import '../components/shop/Shop.css';

const Shop = ({ onAddToCart }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch(`${API_BASE_URL}/products`),
          fetch(`${API_BASE_URL}/categories`),
        ]);
        const prodData = await prodRes.json();
        const catData = await catRes.json();

        if (prodData.success) setProducts(prodData.products);
        if (catData.success) setCategories(catData.categories);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSearchTerm(searchParams.get('search') || '');
  }, [searchParams]);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProducts = products
    .filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.description &&
          item.description.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Handmade Wool Crafts</h2>
          <p className="text-muted small mb-0">
            Browse crocheted bouquets, keychains, and everlasting single stems
          </p>
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className={`btn btn-sm rounded-pill px-3 fw-semibold ${
                selectedCategory === 'all'
                  ? 'btn-floral-primary'
                  : 'btn-floral-outline bg-white'
              }`}
              onClick={() => handleCategoryClick('all')}
            >
              All Crafts
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`btn btn-sm rounded-pill px-3 fw-semibold ${
                  selectedCategory === cat.slug
                    ? 'btn-floral-primary'
                    : 'btn-floral-outline bg-white'
                }`}
                onClick={() => handleCategoryClick(cat.slug)}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="d-flex align-items-center gap-2">
            <input
              type="text"
              className="form-control form-control-sm rounded-pill px-3"
              placeholder="Filter crafts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select
              className="form-select form-select-sm rounded-pill"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="text-muted">Loading handmade crafts...</p>
        ) : filteredProducts.length === 0 ? (
          <div className="card border-0 shadow-sm rounded-4 p-5 text-center">
            <h5 className="fw-bold mb-2">No crafts found</h5>
            <p className="text-muted small mb-3">
              {products.length === 0
                ? 'No products uploaded yet. Add items from Admin Dashboard.'
                : 'Try clearing your search or switching categories.'}
            </p>
            {products.length > 0 && (
              <div>
                <Button variant="outline" size="sm" onClick={() => handleCategoryClick('all')}>
                  Reset Filters
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="row g-4">
            {filteredProducts.map((item) => (
              <div className="col-12 col-sm-6 col-lg-3" key={item.id}>
                <div className="card border-0 shadow-sm rounded-4 h-100 product-card overflow-hidden">
                  <div className="position-relative product-img-wrapper">
                    {item.tag && (
                      <span className="badge rounded-pill floral-pill position-absolute top-0 start-0 m-3">
                        {item.tag}
                      </span>
                    )}
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="card-img-top product-img"
                      />
                    </Link>
                  </div>

                  <div className="card-body d-flex flex-column justify-content-between p-3">
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="text-warning small fw-semibold">★ {item.rating}</span>
                        <span className="fw-bold fs-5 text-dark">₹{item.price}</span>
                      </div>
                      <Link
                        to={`/product/${item.id}`}
                        className="text-decoration-none text-dark"
                      >
                        <h6 className="fw-bold mb-3">{item.name}</h6>
                      </Link>
                    </div>

                    <Button
                      variant="primary"
                      size="sm"
                      className="w-100"
                      onClick={() => onAddToCart && onAddToCart(item)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Shop;