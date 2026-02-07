function Header({onToggleSideBar}){
    return(
        <header className="header">
            <button  className="menu-btn" onClick={onToggleSideBar} >☰</button>
        </header>
    )
}
export default Header;