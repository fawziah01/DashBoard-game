import OrderPage from "./OrderPage";
import StateCard from "./StateCard";
import ProductPage from "./productPage";
import Games from "./Games";
import OrderStatus from "./OrderStatus";

function MainContent({
  activePage,
  orders,
  onDeleteOrder,
  onAddOrder,
  productData,
}) {
  const calculateRevenue = () => {
    return orders.reduce((total, order) => {
      const orderTotal = order.items.reduce(
        (sum, item) => sum + item.price * item.qty,
        0,
      );
      return total + orderTotal;
    }, 0);
  };

  if (activePage === "Products") {
    return (
      <main className="main">
        <ProductPage />
      </main>
    );
  }
  if (activePage === "Orders") {
    return (
      <main className="main">
        <OrderPage
          orders={orders}
          onDeleteOrder={onDeleteOrder}
          onAddOrder={onAddOrder}
        />
      </main>
    );
  }
  if (activePage === "Games") {
    return (
      <main className="main">
        <Games />
      </main>
    );
  }

  return (
    <div className="main-content">
      <h2>⚡ Dashboard</h2>
      <div className="card-grid">
        <StateCard title="🎮 Total Products" value={productData.length} />
        <StateCard title="📦 Total Orders" value={orders.length} />
        <StateCard
          title="💰 Revenue"
          value={`$${calculateRevenue().toLocaleString()}`}
        />
      </div>
      <OrderStatus orders={orders} />
    </div>
  );
}
export default MainContent;
