import React, { useState } from "react";
import { useAllProductsQuery } from "../../redux/api/productsApiSlice";
import MyPagination from "./MyPagination";
import NotificationComponent from "./NotificationComponent";
import Barcode from "react-barcode";
const Inventory = () => {
    const { data: products = [], isLoading, isError } = useAllProductsQuery();
    const [currentPage, setCurrentPage] = useState(1); // Track current page
    const itemsPerPage = 5; // Items per page

    if (isLoading) return <p>Loading products...</p>;
    if (isError) return <p>Error fetching products.</p>;

    // Calculate total pages
    const totalPages = Math.ceil(products.length / itemsPerPage);

    // Get products for the current page
    const displayedProducts = products.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    // console.log(displayedProducts) 
    const handlePageChange = (event, value) => {
        console.log(value)
        setCurrentPage(value); // Update current page
    };

    return (

        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "20px",
                marginLeft: "260px", // Adjust to match sidebar width
            }}
        >
            <NotificationComponent />
            <div
                style={{
                    width: "100%",
                    maxWidth: "1200px",
                    backgroundColor: "#333", // Dark background
                    padding: "20px",
                    borderRadius: "10px",
                    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                }}
            >
                <h1 style={{ textAlign: "center", color: "white", marginBottom: "20px" }}>
                    Inventory
                </h1>
                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        textAlign: "center",
                        backgroundColor: "black",
                        color: "white", // Default text color
                    }}
                >
                    <thead>
                        <tr style={{ backgroundColor: "black", color: "white" }}>
                            <th style={{ padding: "10px", border: "1px solid #444" }}>Image</th>
                            <th style={{ padding: "10px", border: "1px solid #444" }}>Name</th>
                            <th style={{ padding: "10px", border: "1px solid #444" }}>Description</th>
                            <th style={{ padding: "10px", border: "1px solid #444" }}>Price</th>
                            <th style={{ padding: "10px", border: "1px solid #444" }}>In Stock</th>
                            <th style={{ padding: "10px", border: "1px solid #444" }}>Category</th>
                            <th style={{ padding: "10px", border: "1px solid #444" }}>Items Sold</th>
                            <th style={{ padding: "10px", border: "1px solid #444" }}>Delete Item</th>
                            <th style={{ padding: "10px", border: "1px solid #444" }}>Scan Product</th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayedProducts.map((product) => (
                            <tr key={product._id}>
                                <td style={{ padding: "10px", border: "1px solid #444" }}>
                                    <img src={product.image} alt={product.name} width="50" />
                                </td>
                                <td style={{ padding: "10px", border: "1px solid #444" }}>{product.name}</td>
                                <td style={{ padding: "10px", border: "1px solid #444" }}>{product.description}</td>
                                <td style={{ padding: "10px", border: "1px solid #444" }}>${product.price}</td>
                                <td style={{ padding: "10px", border: "1px solid #444" }}>{product.countInStock}</td>
                                <td style={{ padding: "10px", border: "1px solid #444" }}>
                                    {product.category ? product.category.name : "No Category"}
                                </td>
                                <td style={{ padding: "10px", border: "1px solid #444" }}>
                                    {product.sold ? product.sold : 0}
                                </td>
                                <td style={{ padding: "10px", border: "1px solid #444" }}>
                                    <button className="text-white bg-red-700 hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900">
                                        delete
                                    </button>
                                </td>
                                <td
    style={{
        padding: "10px",
        border: "1px solid #444",
        color: "lightblue",
        fontWeight: "bold",
        maxWidth: "100px", // Limit the width
        overflow: "hidden", // Prevent overflow
    }}
>
    <Barcode
        value={product.barcode}
        width={0.8}  // Reduce width of barcode lines
        height={20} // Reduce height of the barcode
        displayValue={false} // Hide the text
    />
</td>


                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-5">
                <MyPagination
                    count={totalPages} // Total pages
                    page={currentPage} // Current page
                    onChange={handlePageChange} // Page change handler
                    variant="outlined"
                />
            </div>

        </div>
    );
};

export default Inventory;
