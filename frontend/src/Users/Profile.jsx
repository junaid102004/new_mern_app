import React, { useState, useEffect } from "react";
import { useUpdateProfileMutation } from "../redux/api/usersApiSlice";
import { setCredentials } from "../redux/features/auth/authSlice";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import toastify CSS
import Navigation from "../Navigation";

const Profile = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const [username, setUsername] = useState(userInfo?.username || "");
  const [email, setEmail] = useState(userInfo?.email || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (userInfo) {
      setUsername(userInfo.username || "");
      setEmail(userInfo.email || "");
    }
  }, [userInfo]);

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return; 
    }
    try {
      const res = await updateProfile({ username, email, password }).unwrap();
      //  console.log(res);
      dispatch(setCredentials(res));
      if (toast) {
        toast.success("Profile updated successfully");
      } 
    } catch (error) {
      console.error(error);
      if (toast.error) {
        console.error("Toast container not found");
      }
      toast.error("Failed to update profile");
    }
  };
  return (
    <div>
      <Navigation />
      <div className="container mx-auto p-4 mt-[10rem]">
        <div className="flex justify-center align-center md:flex md:space-x-4">
          <div>
            <h1 className="text-2xl font-semibold mb-4">Update User Profile</h1>
            <form onSubmit={handleOnSubmit} >
              <div className="mb-4">
                <label className="block text-white mb-2">Username</label>
                <input
                  type="text"
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                  className="form-input p-4 rounded-sm w-full text-black"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-bwhitelack mb-2">Email</label>
                <input
                  type="email"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  className="form-input p-4 rounded-sm w-full text-black"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-white mb-2">Password</label>
                <input
                  type="password"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className="form-input p-4 rounded-sm w-full text-black"
                />
              </div>
              <div className="mb-4">
                <label className="block text-white mb-2">Confirm Password</label>
                <input
                  type="password"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  value={confirmPassword}
                  className="form-input p-4 rounded-sm w-full text-black"
                />
              </div>
              <button
                type="submit"
                className="bg-pink-500 rounded-sm py-2 px-4 text-black mx-auto hover:bg-pink-600"
                disabled={isLoading}
              >
                Update User
              </button>
              <Link
                to={"/admin/users-list"}
                className="bg-pink-500 rounded-sm py-2 px-4 text-black mx-auto hover:bg-pink-600"
              >
                My Orders
              </Link>
            </form>
          </div>
        </div>
        <ToastContainer />
      </div>
    </div>
  );
};

export default Profile;
