import { useEffect, useState } from "react";
import ProductForm from "./ProductForm";
import { getProducts, deleteProduct } from "../services/ProductService";


function ProductList() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        loadProducts();
    }, []);

     const loadProducts = () => {
        getProducts()
            .then((res) => {
                setProducts(res.data);
            })
            .catch((err) => console.log(err));
    };

const removeProduct = (id) => {

    deleteProduct(id)
        .then(() => {
            alert("Product Deleted Successfully");
            loadProducts();
        })
        .catch((err) => console.log(err));
};

const [selectedProduct, setSelectedProduct] = useState(null);

const handleEdit = (product) => {
    setSelectedProduct(product);
};

    return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-10 px-5">

        <div className="max-w-6xl mx-auto">

            <h1 className="text-5xl font-bold text-white text-center mb-10">
                Product Management System
            </h1>

            <ProductForm
                loadProducts={loadProducts}
                selectedProduct={selectedProduct}
            />

            <div className="bg-white rounded-2xl shadow-2xl p-8 mt-8">

                <h2 className="text-3xl font-bold text-indigo-600 mb-6">
                    Product List
                </h2>

                <table className="w-full border-collapse">

                    <thead className="bg-indigo-600 text-white">

                        <tr>
                            <th className="p-4">ID</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Quantity</th>
                            <th className="p-4">Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {products.map((product) => (

                            <tr
                                key={product.id}
                                className="hover:bg-gray-100 transition duration-300"
                            >

                                <td className="border p-4 text-center">
                                    {product.id}
                                </td>

                                <td className="border p-4">
                                    {product.name}
                                </td>

                                <td className="border p-4">
                                    {product.category}
                                </td>

                                <td className="border p-4 text-center">
                                    ₹ {product.price}
                                </td>

                                <td className="border p-4 text-center">
                                    {product.quantity}
                                </td>

                                <td className="border p-4 text-center">

                                    <button
                                        onClick={() => handleEdit(product)}
                                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg mr-3 transition"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => removeProduct(product.id)}
                                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    </div>
);
}

export default ProductList;