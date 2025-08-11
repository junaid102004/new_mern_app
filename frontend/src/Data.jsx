import React, { useEffect, useState } from 'react';

const Data = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Fetch products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      const fetchedProducts = [
        { id: 1, name: "Wireless Mouse", category: "Electronics", price: 25, inStock: true, rating: 4.3 },
        { id: 2, name: "Office Chair", category: "Furniture", price: 125, inStock: false, rating: 4.7 },
        { id: 3, name: "Bluetooth Headphones", category: "Electronics", price: 45, inStock: true, rating: 4.1 },
        { id: 4, name: "Standing Desk", category: "Furniture", price: 300, inStock: true, rating: 4.8 },
        { id: 5, name: "Water Bottle", category: "Home Goods", price: 15, inStock: true, rating: 3.9 },
        { id: 6, name: "Gaming Keyboard", category: "Electronics", price: 65, inStock: false, rating: 4.5 },
        { id: 7, name: "Yoga Mat", category: "Fitness", price: 20, inStock: true, rating: 4.0 },
        { id: 8, name: "LED Desk Lamp", category: "Furniture", price: 35, inStock: true, rating: 4.2 },
        { id: 9, name: "Smart Watch", category: "Electronics", price: 100, inStock: false, rating: 4.6 },
        { id: 10, name: "Running Shoes", category: "Fitness", price: 85, inStock: true, rating: 4.3 }
      ];
      setProducts(fetchedProducts);
      setFilteredProducts(fetchedProducts); // Show all products initially
    };
    fetchProducts();
  }, []);

  // Handle checkbox change
  const handleCheckboxChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([ ...selectedCategories,category]);
    }
  };

  // Filter products based on selected categories
  useEffect(() => {
    if (selectedCategories.length === 0) {
      setFilteredProducts(products); // Show all products if no category is selected
    } else {
      setFilteredProducts(
        products.filter((product) => selectedCategories.includes(product.category))
      );
    }
  }, [selectedCategories, products]);

  // Get unique categories
  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-wrap justify-center mb-4">
        {categories.map((category) => (
          <label key={category} className="mr-2">
            <input
            
              type="checkbox"
              value={category}
              onChange={() => handleCheckboxChange(category)}
              checked={selectedCategories.includes(category)}
            />
            {category}
          </label>
        ))}
      </div>

      <div>
        {filteredProducts.map((product) => (
          <div key={product.id}>{product.name}</div>
        ))}
      </div>
    </div>
  );
};

export default Data;
