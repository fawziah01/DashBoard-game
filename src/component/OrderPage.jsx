import { useState } from "react";
import StatusBadge from "./StatusBadge";
import "../styles/OrderPage.css";

function OrderPage({ orders, onDeleteOrder, onAddOrder }) {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    date: "",
    status: "pending",
  });

  const calculateTotal = (items) => {
    return items.reduce((total, item) => total + item.price * item.qty, 0);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { year: "numeric", month: "long", day: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  const openInvoice = (order) => {
    setSelectedOrder(order);
  };

  const closeInvoice = () => {
    setSelectedOrder(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!formData.customerName || !formData.email || !formData.date) {
      alert("Please fill all fields");
      return;
    }

    const newOrder = {
      id: Math.max(...orders.map((o) => o.id), 0) + 1,
      customerName: formData.customerName,
      email: formData.email,
      date: formData.date,
      status: formData.status,
      items: [],
    };

    onAddOrder(newOrder);
    setFormData({ customerName: "", email: "", date: "", status: "pending" });
    setShowAddForm(false);
  };

  const openAddForm = () => {
    setShowAddForm(true);
  };

  const closeAddForm = () => {
    setShowAddForm(false);
    setFormData({ customerName: "", email: "", date: "", status: "pending" });
  };

  return (
    <>
      {showAddForm && (
        <div className="form-modal-overlay" onClick={closeAddForm}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeAddForm}>
              ✕
            </button>
            <h2>➕ Add New Order</h2>
            <form onSubmit={handleAddOrder}>
              <div className="form-group">
                <label>Customer Name</label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  placeholder="Enter customer name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email"
                  required
                />
              </div>

              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-save">
                  Save Order
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={closeAddForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedOrder && (
        <div className="invoice-modal-overlay" onClick={closeInvoice}>
          <div className="invoice-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeInvoice}>
              ✕
            </button>
            <div className="invoice-card">
              <div className="invoice-header">
                <h2>Invoice #{selectedOrder.id}</h2>
                <StatusBadge status={selectedOrder.status} />
              </div>

              <div className="invoice-details">
                <div className="detail-row">
                  <span className="label">Customer:</span>
                  <span className="value">{selectedOrder.customerName}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Email:</span>
                  <span className="value">{selectedOrder.email}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Date:</span>
                  <span className="value">
                    {formatDate(selectedOrder.date)}
                  </span>
                </div>
              </div>

              <div className="invoice-items">
                <h3>Order Items</h3>
                <table className="invoice-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Qty</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.product}</td>
                        <td>{item.qty}</td>
                        <td>${item.price.toLocaleString()}</td>
                        <td>${(item.price * item.qty).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="invoice-total">
                <strong>
                  Total: ${calculateTotal(selectedOrder.items).toLocaleString()}
                </strong>
              </div>

              <div className="invoice-actions">
                <button className="print-btn" onClick={() => window.print()}>
                  🖨️ Print
                </button>
                <button className="close-invoice-btn" onClick={closeInvoice}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div>
        <div className="page-header">
          <h2>📦 Orders</h2>
          <button className="btn-add-order" onClick={openAddForm}>
            ➕ Add Order
          </button>
        </div>

        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Email</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.customerName}</td>
                <td>{order.email}</td>
                <td>{formatDate(order.date)}</td>
                <td>{order.items.length}</td>
                <td>${calculateTotal(order.items).toLocaleString()}</td>
                <td>
                  <StatusBadge status={order.status} />
                </td>
                <td className="action-column">
                  <button
                    className="view-btn"
                    onClick={() => openInvoice(order)}
                  >
                    👁️ View
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => onDeleteOrder(order.id)}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default OrderPage;
