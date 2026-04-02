import React, { useState, useEffect } from 'react';
import './Category.css';

const Category = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Fetching a list of products to extract unique categories and their thumbnails
    fetch('https://dummyjson.com/products?limit=50&select=category,thumbnail')
      .then((res) => res.json())
      .then((data) => {
        const uniqueCategories = [];
        const categorySet = new Set();

        data.products.forEach((product) => {
          if (!categorySet.has(product.category)) {
            categorySet.add(product.category);
            uniqueCategories.push({
              id: product.category,
              name: product.category.replace(/-/g, ' '), // Replaces hyphens with spaces
              image: product.thumbnail,
            });
          }
        });

        setCategories(uniqueCategories);
      })
      .catch((err) => console.error('Error fetching categories:', err));
  }, []);

  const handleCategoryClick = (categoryId) => {
    const targetElement = document.getElementById(`category-${categoryId}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="category-section" id="shop">
      <h2>Shop by Category</h2>
      <div className="category-grid">
        {categories.map((category) => (
          <div key={category.id} className="category-card" onClick={() => handleCategoryClick(category.id)}>
            <img src={category.image} alt={category.name} className="category-image" />
            <h3 className="category-name">{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;