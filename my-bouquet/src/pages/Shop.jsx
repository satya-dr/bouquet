import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import bouquetsData from '../data/bouquetsData';
import FilterSidebar from '../components/shop/FilterSidebar';
import BouquetCard from '../components/shop/BouquetCard';
import CustomizerModal from '../components/shop/CustomizerModal';

const Shop = ({ onAddToCart }) => {
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category') || 'all';
  const searchFromUrl = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);
  const [maxPrice, setMaxPrice] = useState(1500);
  const [onlyCustomizable, setOnlyCustomizable] = useState(false);
  const [customizingProduct, setCustomizingProduct] = useState(null);

  useEffect(() => {
    setSelectedCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setMaxPrice(1500);
    setOnlyCustomizable(false);
  };

  const filteredProducts = bouquetsData.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesPrice = item.price <= maxPrice;
    const matchesCustom = !onlyCustomizable || item.customizable;
    const matchesSearch =
      !searchFromUrl ||
      item.name.toLowerCase().includes(searchFromUrl.toLowerCase()) ||
      item.yarnType.toLowerCase().includes(searchFromUrl.toLowerCase());

    return matchesCategory && matchesPrice && matchesCustom && matchesSearch;
  });

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Handmade Wool Collection</h2>
          <p className="text-muted small mb-0">
            Showing {filteredProducts.length} handcrafted items
            {searchFromUrl ? ` for "${searchFromUrl}"` : ''}
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-3">
            <FilterSidebar
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
              onlyCustomizable={onlyCustomizable}
              onCustomizableChange={setOnlyCustomizable}
              onResetFilters={handleResetFilters}
            />
          </div>

          <div className="col-lg-9">
            {filteredProducts.length === 0 ? (
              <div className="card border-0 shadow-sm rounded-4 p-5 text-center">
                <h5 className="fw-bold mb-2">No crafts match your filter</h5>
                <p className="text-muted small mb-3">
                  Try increasing the max price or resetting your selected category.
                </p>
                <div>
                  <button
                    type="button"
                    className="btn btn-outline-danger rounded-pill px-4"
                    onClick={handleResetFilters}
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="row g-4">
                {filteredProducts.map((product) => (
                  <div className="col-12 col-sm-6 col-md-4" key={product.id}>
                    <BouquetCard
                      product={product}
                      onAddToCart={onAddToCart}
                      onCustomize={(item) => setCustomizingProduct(item)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {customizingProduct && (
        <CustomizerModal
          product={customizingProduct}
          onClose={() => setCustomizingProduct(null)}
          onAddCustomizedItem={onAddToCart}
        />
      )}
    </section>
  );
};

export default Shop;