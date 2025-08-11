import { loadStripe } from '@stripe/stripe-js';
import { Elements } from "@stripe/react-stripe-js";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import store from './redux/features/store';
import { createBrowserRouter, Route, RouterProvider, createRoutesFromElements } from "react-router-dom";
// import TestForm from "./TestForm.jsx";
// import TestForm
import PrivateRoute from "./components/PrivateRoute";
import PlaceOrder from "./components/PlaceOrder.jsx";
// Auth
import Login from "./Auth/Login";
import Register from "./Auth/Register";
import CheckboxComponent from './CheckboxComponent.jsx';
import AdminRoute from "./Admin/AdminRoute";
import Profile from "./Users/Profile";
import UsersList from "./Admin/UserList";
import CategoryList from "./Admin/CategoryList";
import ProductList from "./Admin/ProductList";
import UpdateProduct from "./Admin/ProductUpdate.jsx";
import { PayPalScriptProvider } from '@paypal/react-paypal-js';
import AllProduct from "./Admin/AllProducts.jsx";
import Home from "./Home.jsx";
import Favorites from "./Products/Favorites.jsx";
import ProductDetails from "./Products/ProductDetails.jsx";
import Cart from "./components/Cart.jsx";
import Shop from "./Shop.jsx";
import Shipping from "./Orders/Shipping.jsx";
import Practiced from "./Practiced.jsx";
import Orders from "./components/Pay/Orders.jsx";
import AllOrders from './Orders/AllOrders.jsx';
import UserOrders from './Orders/UserOrders.jsx';
import FilteredProducts from './FilteredProducts.jsx';
import Barcode from './Barcode.jsx';
import Data from './Data.jsx';
import ProductRecommendations from './ProductRecommendations.jsx';
import FacebookLoginComponent from './FacebookLoginComponent.jsx';
import Inventory from './Admin/Inventory/Inventory.jsx';
import UpdateShippingAddress from './Orders/UpdateShippingAddress.jsx';
const options = {
  // passing the client secret obtained from the server
  clientSecret: '{{sk_test_51PoICvACGlltsPRddDe1MVrrqisaoRZ9GWenZgBxywzOjTLcZO3M4IEUYL3VrZT8kcvv1kYRpkljjmHur1qmc6w100Y1ZE0WVB}}',
};
const stripePromise = loadStripe("pk_test_51PoICvACGlltsPRd3C1sTgbCkY39Nnz3RsyHBpM2fm3SXeVarBdPiaaOH7L09tyWpX4XNV1CefMmZNpVfWK0H53600jgKeaZH3");

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="/login" element={<Login />} />     
      <Route path="/facebook-login" element={<FacebookLoginComponent />} />     
      <Route path="/new" element={<CheckboxComponent />} />     
      {/* <Route path="/form" element={<TestForm />} /> */}
      <Route path="/register" element={<Register />} />
      <Route index={true} path="/" element={<Home />} />
      <Route path="/favorite" element={<Favorites />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/filter" element={<FilteredProducts />} />
      <Route path="/check" element={<Data />} />
      <Route path="/prac" element={<Practiced />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/order/:id" element={<Orders />} />
      <Route path="/barcode" element={<Barcode />} />

      {/* Registered users */}
      <Route path="" element={<PrivateRoute />}>
        <Route path="/profile" element={<Profile />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/updateAddress" element={<UpdateShippingAddress />} />
        <Route path="/placeorder" element={<PlaceOrder />} />
        <Route path="/my-orders" element={<UserOrders />} />
        {/* <Route path="/order/:id" element={<Order />} /> */}
      </Route>
      {/* Admin routes */}
      <Route path="/admin" element={<AdminRoute />}>
        <Route path="userlist" element={<UsersList />} />
        <Route path="categorylist" element={<CategoryList />} />
        <Route path="productlist" element={<ProductList />} />
        <Route path="allproducts" element={<AllProduct />} />
        <Route path="product/update/:id" element={<UpdateProduct />} />
        <Route path="orders" element={<AllOrders />} />
        <Route path="recommendedProducts/:id" element={<ProductRecommendations />} />
        <Route path="inventory" element={<Inventory />} />

      </Route>
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <Elements stripe={stripePromise}>
      <RouterProvider router={router} />
    </Elements>
  </Provider>
);
