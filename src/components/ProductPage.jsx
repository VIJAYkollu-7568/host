import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ProductPage() {
  const navigate = useNavigate();
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const [loggedInUser, setLoggedInUser] = useState(null);
  const [product, setProduct] = useState({
    name: "",
    price: "",
  });
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!storedUser) {
      navigate("/");
      return;
    }

    setLoggedInUser(storedUser);
    fetchProducts();
  }, [navigate]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/products`
      );
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleProductChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API_BASE_URL}/api/products`, {
        name: product.name,
        price: parseFloat(product.price),
      });

      setProduct({ name: "", price: "" });
      fetchProducts();
    } catch (error) {
      alert("Failed to add product");
      console.error(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  return (
    <div className="product-page">
      <div className="product-header">
        <h2>Welcome, {loggedInUser?.name}</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="product-layout">
        <div className="left-panel">
          <h3>Add Product</h3>
          <form onSubmit={handleAddProduct} className="form">
            <input
              type="text"
              name="name"
              placeholder="Product name"
              value={product.name}
              onChange={handleProductChange}
              required
            />
            <input
              type="number"
              name="price"
              placeholder="Product price"
              value={product.price}
              onChange={handleProductChange}
              required
            />
            <button type="submit" className="main-btn">
              Add Product
            </button>
          </form>
        </div>

        <div className="right-panel">
          <h3>Product Details</h3>
          {products.length === 0 ? (
            <p>No products available</p>
          ) : (
            products.map((item) => (
              <div key={item.id} className="product-card">
                <p><strong>Name:</strong> {item.name}</p>
                <p><strong>Price:</strong> ₹{item.price}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;