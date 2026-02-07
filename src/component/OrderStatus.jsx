import "../styles/OrderStatus.css";

function OrderStatus({ orders }) {
  const getStatusCounts = () => {
    return {
      completed: orders.filter((o) => o.status === "completed").length,
      pending: orders.filter((o) => o.status === "pending").length,
      processing: orders.filter((o) => o.status === "processing").length,
      cancelled: orders.filter((o) => o.status === "cancelled").length,
    };
  };

  const counts = getStatusCounts();
  const total = Object.values(counts).reduce((sum, val) => sum + val, 0) || 1;

  const statuses = [
    { name: "Completed", key: "completed", color: "#28a745", icon: "✅" },
    { name: "Pending", key: "pending", color: "#ffc107", icon: "⏳" },
    { name: "Processing", key: "processing", color: "#17a2b8", icon: "⚙️" },
    { name: "Cancelled", key: "cancelled", color: "#dc3545", icon: "❌" },
  ];

  return (
    <div className="order-status-card">
      <h3>📊 Order Status</h3>

      <div className="status-bars">
        {statuses.map((status) => {
          const count = counts[status.key];
          const percentage = (count / total) * 100;
          return (
            <div key={status.key} className="status-item">
              <div className="status-label">
                <span className="status-name">
                  {status.icon} {status.name}
                </span>
                <span className="status-count">{count}</span>
              </div>
              <div className="status-bar-container">
                <div
                  className="status-bar"
                  style={{
                    backgroundColor: status.color,
                    width: `${percentage}%`,
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="status-summary">
        {statuses.map((status) => (
          <div key={status.key} className="summary-item">
            <div
              className="summary-dot"
              style={{ backgroundColor: status.color }}
            ></div>
            <span className="summary-text">
              {status.name}: <strong>{counts[status.key]}</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderStatus;
