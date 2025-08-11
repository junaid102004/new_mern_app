import { React } from "react";
import { useState,useEffect } from "react";
import { Link,useLocation,useNavigate, useParams } from "react-router-dom";
import {  useDispatch,useSelector} from "react-redux";
import { setCredentials } from "../redux/features/auth/authSlice.js";
import { toast ,ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import toastify CSS
import { useRegisterMutation } from "../redux/api/usersApiSlice.js";
import Loader from "../components/Loader.jsx"
import Navigation from "../Navigation.jsx";
const Register=()=>{
    const userInfo = useSelector((state) => state.auth.userInfo);
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const [username,setUsername]=useState('');
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [confirmPassword,setconfirmPassword]=useState('');
    const [register,{isLoading}]=useRegisterMutation();
    const {search}=useLocation();
    const sp=new URLSearchParams(search);
    
    const redirect=sp.get('redirect')||'/';
    useEffect(()=>{
        if(userInfo) {
            navigate(redirect);
        }
    }
    ,[navigate,redirect,userInfo])
    const onHandleSubmit=async(e)=>{
        e.preventDefault()
       if (password!==confirmPassword) {
          toast.error("password does not match");
       }else{
        try {
            const res =await register({username,email,password}).unwrap();
            dispatch(setCredentials({...res}));
            navigate(redirect);
            toast.success("user registered succesfully");
        } catch (error) {
            console.log(error);
            toast.error(error.data.message);
        }
       }
    }
    return(
        <>
        <Navigation></Navigation>
      <section  className="pl-[10rem] flex flex-wrap justify-center" >

        <div className="mr-[4rem] mt-[5rem]">
            {/* <h1 className="text-2xl font-semiboldmb-4"> </h1> */}
            <h3>Registration form</h3>
                <form action="" className="container w-[40rem]" onSubmit={onHandleSubmit}>
        <div className="my-[2rem]">
        <label
             htmlFor="none"
             className="block text-sm font-medium mt-3 text-white"
            >
                name
             </label>
             <input  value={username}
             onChange={(e)=>{setUsername(e.target.value)}} type="text" id="name" className=" p-2 border mt-3 rounded-full " placeholder="please enter your name here"/>  
             <label
             htmlFor="email"
             className="block text-sm font-medium text-white">
                Email
             </label>
             <input value={email}  onChange={(e)=>{setEmail(e.target.value)}} type="email" id="email" className=" p-2 mt-3 border rounded-full " placeholder="please enter your email here"/>
             <label
             htmlFor="email"
             className="block text-sm font-medium text-white">
                password
             </label>
             <input type="password" value={password}  onChange={(e)=>{setPassword(e.target.value)}}  id="password" className="mt-1 p-2 mt-3 border rounded-full " placeholder="please enter your password here"/>
             <label
             htmlFor="email"
             className="block text-sm font-medium text-white">
                confirm password
             </label>
             <input disabled={isLoading} type="password" value={confirmPassword}  onChange={(e)=>{setconfirmPassword(e.target.value)}}  id="confirm-password" className="mt-3 p-2 border rounded-full " placeholder="please confirm your password here"/>
             <button className="bg-pink-500 text-center text-white px-4 py-2 rounded cursor-pointer my-[1rem]">
               {isLoading?"registerign":"Register"}
            </button>
        </div>

                </form>
           
  <div className="mt-4">
    <p className="text-white">
      already have an account?{""}
      <Link to={redirect?`/login?redirect=${redirect}`:"/login"} className="bg-pink-500 hover:underline" >
        Login
      </Link>
    </p>
  </div>
        </div>
<ToastContainer></ToastContainer>
      </section>
        </>
    )
}
export default Register;