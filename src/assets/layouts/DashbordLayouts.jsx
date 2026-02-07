import SideBar from "../../component/Sidebar";
import Header from "../../component/Header";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import MainContent from "../../component/MainContent";
import { OrderPage as ordersData, productData } from "../../data/data";

function DashBoredLayouts() {
  const [showSideBar, setShowSideBar] = useState(false);
  const [activePage, setActivePage] = useState("dashbord");
  const [orders, setOrders] = useState(ordersData);
  const navigate = useNavigate();

  const toggleSideBar = () => {
    setShowSideBar(!showSideBar);
  };

  const handleLogout = () => {
    navigate("/Login");
  };

  const deleteOrder = (id) => {
    setOrders(orders.filter((o) => o.id !== id));
  };

  const addOrder = (newOrder) => {
    setOrders([...orders, newOrder]);
  };

  return (
    <div className="layout">
      <SideBar
        activePage={activePage}
        onPageChange={setActivePage}
        onLogout={handleLogout}
        isOpen={showSideBar}
      />
      <div className="header-container">
        <Header onToggleSideBar={toggleSideBar} />
        <MainContent
          activePage={activePage}
          orders={orders}
          onDeleteOrder={deleteOrder}
          onAddOrder={addOrder}
          productData={productData}
        />
      </div>
    </div>
  );
}

export default DashBoredLayouts;
