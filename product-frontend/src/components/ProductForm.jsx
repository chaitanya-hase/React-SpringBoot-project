import { useState, useEffect } from "react";
import { addProduct, updateProduct } from "../services/ProductService";

function ProductForm({ loadProducts, selectedProduct }) {

    const [product, setProduct] = useState({
        id: "",
        name: "",
        category: "",
        price: "",
        quantity: ""
    });

    useEffect(() => {
        if (selectedProduct) {
            setProduct(selectedProduct);
        }
    }, [selectedProduct]);

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const request = selectedProduct
            ? updateProduct(product)
            : addProduct(product);

        request
            .then(() => {
                alert(
                    selectedProduct
                        ? "Product Updated Successfully"
                        : "Product Added Successfully"
                );

                setProduct({
                    id: "",
                    name: "",
                    category: "",
                    price: "",
                    quantity: ""
                });

                loadProducts();
            })
            .catch((err) => console.log(err));
    };

    return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-5xl mx-auto mb-8">

        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-8">
            {selectedProduct ? "Update Product" : "Add Product"}
        </h2>

        <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-2 gap-6">

                <input
                    type="number"
                    name="id"
                    placeholder="Product ID"
                    value={product.id}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={product.name}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={product.category}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={product.price}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    value={product.quantity}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

            </div>

            <div className="text-center mt-8">

                <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-3 rounded-lg font-semibold shadow-lg transition duration-300"
                >
                    {selectedProduct ? "Update Product" : "Save Product"}
                </button>

            </div>

        </form>

    </div>
);
   
}

export default ProductForm;