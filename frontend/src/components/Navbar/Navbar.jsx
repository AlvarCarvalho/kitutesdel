import { useContext, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLogin }) => {
    
  const [menu, setMenu] = useState("inicio");
  const { getTotalCartAmount } = useContext(StoreContext);

  return (
    <div className="navbar">
      {/* logo */}
      <Link to="/">
        <img src={assets.kuendakituteslogo} alt="logo" className="logo" />
      </Link>
      {/* menu section */}
      <ul className="navbar-menu">
        <Link
          to="/"
          href="#inicio"
          onClick={() => setMenu("inicio")}
          className={menu === "inicio" ? "active" : ""}
        >
          inicio
        </Link>
        <a
          href="#explore-menu"
          onClick={() => setMenu("menu")}
          className={menu === "menu" ? "active" : ""}
        >
          menu
        </a>
        <a
          href="#app-download"
          onClick={() => setMenu("mobile-app")}
          className={menu === "mobile-app" ? "active" : ""}
        >
          mobile-app
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("contacte-nos")}
          className={menu === "contacte-nos" ? "active" : ""}
        >
          contacte-nos
        </a>
      </ul>
      {/* right section */}
      <div className="navbar-right">
        <img src={assets.search_icon} alt="search" />
        <div className="navbar-search-icon">
          <Link to="/cart">
            <img src={assets.basket_icon} alt="basket" />
          </Link>
          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>
        <button onClick={() => setShowLogin(true)}>entrar</button>
      </div>
    </div>
  );
};

export default Navbar;
