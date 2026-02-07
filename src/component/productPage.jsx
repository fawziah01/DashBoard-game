import { productData } from "../data/data";
import { useState } from "react";
function ProductPage() {
  const [product, setProduct] = useState(productData);
  const [formData, setFormData] = useState({
    name: "",
    catagory: "",
    price: "",
    stock: "",
    active: false,
  });
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const deleteProduct = (id) => {
    setProduct(product.filter((p) => p.id !== id));
  };
  const handlInputChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const openAddForm = () => {
    setFormData({
      name: "",
      catagory: "",
      price: "",
      stock: "",
      active: false,
    });
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEdit = (item) => {
    setEditingProduct(item.id);
    setFormData({
      name: item.name || "",
      catagory: item.catagory || "",
      price: item.price || "",
      stock: item.stock || "",
      active: !!item.active,
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      setProduct(
        product.map((p) =>
          p.id === editingProduct ? { ...p, ...formData } : p,
        ),
      );
    } else {
      const newProduct = { ...formData, id: Date.now() };
      setProduct([...product, newProduct]);
    }
    setShowForm(false);
    setEditingProduct(null);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };
  return (
    <>
      {showForm && (
        <div className="model-overly">
          <div className="modal">
            <h3>{editingProduct ? "Edit Product" : "Add Product"}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handlInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Catagory</label>
                <input
                  type="text"
                  name="catagory"
                  value={formData.catagory}
                  onChange={handlInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handlInputChange}
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label>Stock</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handlInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    name="active"
                    checked={formData.active}
                    onChange={handlInputChange}
                  />
                  Active
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-save">
                  Save
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={closeForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div>
        <div className="page-header">
          <h2>🎮 Products</h2>
          <button className="btn-add" onClick={openAddForm}>
            ➕ Add Product
          </button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Action</th>
              <th>Image</th>
            </tr>
          </thead>
          <tbody>
            {product.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.catagory}</td>
                <td>${item.price}</td>
                <td>{item.stock}</td>
                <td>
                  <span
                    className={item.active ? "badge active" : "badge inactive"}
                  >
                    {item.active ? "✅ Active" : "❌ Out of stock"}
                  </span>
                </td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(item)}>
                    ✏️ Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteProduct(item.id)}
                  >
                    🗑️ Delete
                  </button>
                </td>
                <td>
                  <img
                    src={item.Image}
                    alt={item.name}
                    style={{ width: "50px", borderRadius: "8px" }}
                  ></img>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export default ProductPage;
