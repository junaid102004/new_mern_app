import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useLoginMutation } from "../redux/api/usersApiSlice.js";
import { setCredentials } from "../redux/features/auth/authSlice.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import toastify CSS
import Loader from "../components/Loader.jsx";
import Navigation from "../Navigation.jsx";

const Login = () => {
  const userInfo = useSelector((state) => state.auth.userInfo);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const location = useLocation();
  const sp = new URLSearchParams(location.search);
  const redirect = sp.get("redirect") || '/';

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const onHandleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }).unwrap();
      dispatch(setCredentials({ ...res }));
      navigate(redirect);
      toast.success("User logged in successfully");
    } catch (error) {
      console.log(error);
      toast.error('Login failed');
    }
  };

  return (
    <div>
      <Navigation />
      <section className="pl-[10rem] flex flex-wrap justify-center">
        <div className="mr-[10rem] mt-[5rem]">
          <h1 className="text-2xl font-semibold mb-4">Sign In</h1>
          <form className="container w-[40rem]" onSubmit={onHandleSubmit}>
            <div className="my-[2rem]">
              <label htmlFor="email" className="block text-sm font-medium text-white">Email Address</label>
              <input
                className="mt-1 p-2 border rounded w-full"
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="my-[2rem]">
              <label htmlFor="password" className="block text-sm font-medium text-white">Password</label>
              <input
                className="mt-1 p-2 border rounded w-full"
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button disabled={isLoading} type="submit" className="bg-pink-500 text-white px-4 py-2 rounded cursor-pointer my-[1rem]">
              {isLoading ? "Signing in" : "Sign In"}
            </button>
           
            {isLoading && <Loader />}
          </form>
          <div className="mt-4">
            <p className="text-white">
              New Customer? {""}
              <Link to={redirect ? `/register?redirect=${redirect}` : "/register"} className="text-pink-500 hover:underline">Register</Link>
            </p>
          </div>
        </div>
        <ToastContainer />
      </section>
    </div>
  );
};

export default Login;
