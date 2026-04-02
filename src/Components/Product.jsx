import React, { useState, useEffect } from 'react';
import './Product.css';

const Product = ({ addToCart }) => {
  const [groupedProducts, setGroupedProducts] = useState({});

  useEffect(() => {
    // Fetching 100 products to ensure we get a good variety of categories
    fetch('https://dummyjson.com/products?limit=100')
      .then((res) => res.json())
      .then((data) => {
        const groups = {};
        
        // Group products by their category
        data.products.forEach((product) => {
          if (!groups[product.category]) {
            groups[product.category] = [];
          }
          groups[product.category].push(product);
        });

        setGroupedProducts(groups);
      })
      .catch((err) => console.error('Error fetching products:', err));
  }, []);

  return (
    <section className="products-container" id="new-arrival">
      {Object.keys(groupedProducts).map((category) => (
        <div key={category} id={`category-${category}`} className="product-category-row">
          <h2 className="product-category-title">{category.replace(/-/g, ' ')}</h2>
          <div className="product-row">
            {groupedProducts[category].map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-container">
                  <img src={product.thumbnail} alt={product.title} className="product-image" />
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-price">${product.price}</p>
                  <button className="add-to-cart-btn" onClick={() => addToCart(product)}>Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Product;