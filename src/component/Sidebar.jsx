function SideBar({ activePage, onPageChange, isOpen, onLogout }) {
  const navItems = [
    { id: "dashbord", label: "DashBord" },
    { id: "Products", label: "Products" },
    { id: "Orders", label: "Orders" },

    { id: "Games", label: "Games" },
  ];
  return (
    <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <h2 className="brand">🎮 GameHub</h2>
      <nav>
        <ul className="nav-list">
          {navItems.map((item) => (
            <li
              key={item.id}
              className={
                activePage === item.id ? "nav-item active" : "nav-item"
              }
              onClick={() => onPageChange(item.id)}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </nav>
      <button className="out-btn" onClick={onLogout}>
        🚪 Logout
      </button>
    </aside>
  );
}
export default SideBar;
