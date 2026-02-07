import "../styles/StatusBadge.css";

function StatusBadge({ status }) {
  const getStatusStyle = (status) => {
    switch (status) {
      case "completed":
        return "status-completed";
      case "pending":
        return "status-pending";
      case "cancelled":
        return "status-cancelled";
      case "processing":
        return "status-processing";
      default:
        return "status-default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return "✅";
      case "pending":
        return "⏳";
      case "cancelled":
        return "❌";
      case "processing":
        return "⚙️";
      default:
        return "📌";
    }
  };

  return (
    <span className={`status-badge ${getStatusStyle(status)}`}>
      {getStatusIcon(status)} {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default StatusBadge;
