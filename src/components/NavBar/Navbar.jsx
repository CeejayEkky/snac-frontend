import "./Navbar.css";
import { assets } from "../../assets/frontend_assets/assets";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FaBagShopping } from "react-icons/fa6";
import { FaSignOutAlt } from "react-icons/fa";
import { MealContext } from "../../context/MealContext";

const Navbar = ({ setShowLog }) => {
  const [menu, setMenu] = useState("home");
  const { getAllCartAmount, token, setToken } = useContext(MealContext);
  const signout = () => {
    localStorage.removeItem("token");
    setToken("")
    navigate("/")
  }
  const navigate = useNavigate();
  return (
    <div className="nav">
      <Link to="/">
        <img src={assets.logo} alt="" className="logo" />
      </Link>
      <ul className="n-menu">
        <Link
          to="/"
          onClick={() => setMenu("home")}
          className={menu === "home" ? "active" : ""}
        >
          Home
        </Link>
        <a
          href="#exp-menu"
          onClick={() => setMenu("explore")}
          className={menu === "explore" ? "active" : ""}
        >
          Explore
        </a>
        <a
          href="#app-load"
          onClick={() => setMenu("get-app")}
          className={menu === "get-app" ? "active" : ""}
        >
          Get-app
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("contact")}
          className={menu === "contact" ? "active" : ""}
        >
          Contact us
        </a>
      </ul>
      <div className="nav-right">
        <img src={assets.search_icon} alt="" />
        <div className="nsearch">
          <Link to="/cart">
            <img src={assets.basket_icon} alt="" />
          </Link>
          <div className={getAllCartAmount() === 0 ? "" : "dot"}></div>
        </div>
        {!token ? (
          <button onClick={() => setShowLog(true)}>Sign in</button>
        ) : (
          <div className="n-prof">
            <img src={assets.profile_icon} alt="" />
            <ul className="n-profdown">
              <li onClick={()=>navigate('/myorders')}>
                <FaBagShopping />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={signout}>
                <FaSignOutAlt />
                <p className="sout">Sign out</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
