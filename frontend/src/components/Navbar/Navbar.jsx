import { useState } from "react";
import "./Navbar.css"
import { assets } from "../../assets/assets";

const Navbar = () => {

    const [menu, setMenu] = useState("inicio");

  return (
    <div className="navbar">
        {/* logo */}
        <img src={assets.logo} alt="logo" className="logo" />
        {/* menu section */}
        <ul className="navbar-menu">
        <li onClick={() => setMenu("inicio")} className={menu === "inicio" ? "active" : ""}>inicio</li>
        <li onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>menu</li>
        <li onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>mobile-app</li>
        <li onClick={() => setMenu("contacte-nos")} className={menu === "contacte-nos" ? "active" : ""}>contacte-nos</li>
        </ul>
        {/* right section */}
        <div className="navbar-right">
            <img src={assets.search_icon} alt="search" />
            <div className="navbar-search-icon">
                <img src={assets.basket_icon} alt="basket" />
                <div className="dot"></div>
            </div>
            <button>entrar</button>
        </div>
    </div>
  )
}

export default Navbar