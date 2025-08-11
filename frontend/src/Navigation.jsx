import React, { useState } from "react";
import {
  AiOutlineHome,
  AiOutlineShoppingCart,
  AiOutlineLogin,
  AiOutlineUserAdd,
  AiOutlineShopping,
} from "react-icons/ai";
import { FaHeart } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "./Navigation.css";
import { useDispatch, useSelector } from "react-redux";
import { useLogoutMutation } from "./redux/api/usersApiSlice.js";
import { logout } from "./redux/features/auth/authSlice.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import toastify CSS
import Favorites from "./Products/Favorites.jsx";
import FavoritesCount from "./Products/FavoritesCount.jsx";
import cartSlice from "./redux/features/cart/cartSlice.js";
const Navigation = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutApicall] = useLogoutMutation();
  const userInfo = useSelector((state) => state.auth.userInfo);

  const logoutHandler = async () => {
    try {
      await logoutApicall().unwrap();
      dispatch(logout());
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdownOpen = () => {
    setDropdownOpen((prev) => !prev);
  };

  return (
    <div
      style={{ zIndex: 999, backgroundColor: "#1a1a1a" }} // Darker background color for the sidebar
      className={`sidebar xl:flex lg:flex md:hidden sm:hidden flex-col justify-between p-4 text-white h-[100vh] fixed hover:open-sidebar`}
      id="navigation-container"
    >
      <div className="flex flex-col justify-center space-y-4">
        <Link
          to="/"
          className="flex items-center transition-transform transform hover:translate-x-2 nav-item"
        >
          <AiOutlineHome size={26} />
          <span className="nav-item-name">Home</span>
        </Link>
        <Link
          to="/cart"
          className="flex items-center transition-transform transform hover:translate-x-2 nav-item  mb-3"
        >
          <AiOutlineShoppingCart size={26} />
          <span className="nav-item-name mt-4">Cart  {cart.cartItems.length}
          </span>

          <div className="absolute top-9">
            {cartItems.length > 0 && (
              <span>
                <span className="px-1 py-0 text-sm text-white bg-pink-500 rounded-full">
                  {cartItems.reduce((a, c) => c.qty, 0)}
                </span>
              </span>
            )}
          </div>
        </Link>

        <Link
          to="/favorites"
          className="mt-3 flex items-center transition-transform transform hover:translate-x-2 nav-item"
        >
          <FaHeart size={26} />
          <span className="nav-item-name">  <FavoritesCount /></span>

        </Link>
        <Link
          to="/shop"
          className="flex items-center transition-transform transform hover:translate-x-2 nav-item"
        >
          <AiOutlineShopping size={26} />
          <span className="nav-item-name">Shop</span>
        </Link>
      </div>

      <div className="relative flex flex-col mt-auto">
        {userInfo ? (
          <button
            onClick={toggleDropdownOpen}
            className="flex items-center outline-none"
          >
            <span className="text-white">{userInfo.username}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 ml-1 ${dropdownOpen ? "transform rotate-180" : ""
                }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={`${dropdownOpen ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"
                  }`}
              />
            </svg>
          </button>
        ) : null}

        {dropdownOpen && userInfo && (
          <ul className="absolute bottom-full mb-2 bg-white text-gray-500 rounded-lg shadow-lg py-2 right-0">
            {userInfo.isAdmin && (
              <li>
                <Link
                  to="/Profile"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Profile
                </Link>
              </li>
            )}
            <li>
              <button
                onClick={logoutHandler}
                className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
              >
                Logout
              </button>
            </li>
          </ul>
        )}
      </div>
      {!userInfo && (
        <Link to="/login" className="block px-4 py-2 hover:bg-gray-100">
          Login
        </Link>
      )}
      <ToastContainer></ToastContainer>

    </div>
  );
};

export default Navigation;
