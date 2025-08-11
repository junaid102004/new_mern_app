// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import Navigation from './Navigation';
// // import './App.css';
// import './indexed.css';
// // import Login from './Admin/Login';

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>

//     <Navigation/>
//     {/* <Login></Login> */}
//       </>
//   )
// }

// export default App
import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <>
      <ToastContainer />
      <Navigation />
      <main className="py-3">
        <Outlet />
      </main>
    </>
  );
};

export default App;