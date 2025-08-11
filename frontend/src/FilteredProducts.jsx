import React, { useState, useEffect } from 'react';

const FilteredProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Example categories for filtering
  const categories = ['electronics', 'fashion', 'home'];

  // Fetch products (you can replace this with a real API call)
  useEffect(() => {
    const fetchProducts = async () => {
      // Simulated product data, replace with actual fetch request
      const fetchedProducts = [
        { id: 1, name: 'Phone', category: 'electronics' },
        { id: 2, name: 'Shirt', category: 'fashion' },
        { id: 3, name: 'Sofa', category: 'home' },
        { id: 4, name: 'TV', category: 'electronics' },
      ];
      setProducts(fetchedProducts);
    };
    fetchProducts();
  }, []);

  // Handle checkbox changes
  // const handleCheckboxChange = (category) => {
  //   setSelectedCategories((prevCategories) =>
  //     prevCategories.includes(category)
  //       ? prevCategories.filter((c) => c !== category) // Uncheck: remove category
  //       : [...prevCategories, category] // Check: add category
  //   );
  // };
  // const hshj = (category) => {
  //   if (selectedCategories.includes(category)) {
  //     setSelectedCategories(selectedCategories.filter((c) => c !== category)); // Remove category
  //   } else {
  //     setSelectedCategories([...selectedCategories, category]); // Add category
  //   }
  // };
  const handleCheckboxChange = (category) => {
    if (selectedCategories.find((c) => c === category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };
  // const handleCheckboxChange = (e) => {
  //   const category = e.target.value; // Access category from event object
    
  //   if (selectedCategories.includes(category)) {
  //     setSelectedCategories(selectedCategories.filter((c) => c !== category)); // Remove category
  //   } else {
  //     setSelectedCategories([...selectedCategories, category]); // Add category
  //   }
  // };

  // Filter products based on selected categories
  useEffect(() => {
    if (selectedCategories.length === 0) {
      setFilteredProducts(products); // No filters selected, show all products
    } else {
      setFilteredProducts(
        products.filter((product) => selectedCategories.includes(product.category))
      );
    }
  }, [selectedCategories, products]);

  return (
    <div >
            <div className='flex justify-center'>

      <h1>Filter Products by Category</h1>
      
      <div>
        {/* Checkboxes for filtering categories */}
        {categories.map((category) => (
          <label key={category}>
            <input
              type="checkbox"
              value={category}
              checked={selectedCategories.includes(category)}
              onChange={() => handleCheckboxChange(category)}
            />
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </label>
        ))}
      </div>

      {/* Clear filters button */}
      <button onClick={() => setSelectedCategories([])}>Clear Filters</button>
      </div>
      <h2>Filtered Products</h2>
      <div className="flex justify-center">
      <ul>
        {/* Display filtered products */}
        {filteredProducts.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
      </div>
      
  
    </div>
  );
};

export default FilteredProducts;
