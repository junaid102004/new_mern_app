import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import { toast } from "react-toastify";
import Loader from "../Loader";
import Messages from "../Messages";
import { useGetOrderDetailsQuery, useGetStripePublicKeyQuery, usePayOrderMutation } from "../../redux/api/orderApiSlice.js";
import { CardElement, useStripe, useElements, Elements } from "@stripe/react-stripe-js";
import { loadStripe } from '@stripe/stripe-js';
import { useDeliverOrdersMutation } from "../../redux/api/orderApiSlice.js";

const Order = () => {
  const { id: orderId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
const [deliverOrder, { isLoading: loadingDeliver }] =
useDeliverOrdersMutation();
const {
  data: order,
  refetch,
  isLoading,
  error,
} = useGetOrderDetailsQuery(orderId); 
 const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
  const { data: stripeData, isLoading: loadingStripe } = useGetStripePublicKeyQuery();

  const [stripePromise, setStripePromise] = useState(null);

  useEffect(() => {
    if (stripeData?.publishableKey) {
      setStripePromise(loadStripe(stripeData.publishableKey));
    }
  }, [stripeData]);
  const { userInfo } = useSelector((state) => state.auth);
  const stripe = useStripe();
  const elements = useElements();

  const handlePayment = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      console.error("Stripe.js or Elements not loaded.");
      return;
    }

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      console.error("CardElement not found.");
      return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (error) {
      console.error('Payment Error:', error.message);
      toast.error(error.message);
      return;
    }

    try {
      const { data } = await payOrder({
        orderId,
        details: { paymentMethodId: paymentMethod.id },
      }).unwrap();

      toast.success('Payment Successful');
      navigate(`/order/${orderId}`);
      dispatch(clearCartItems());
    } catch (payError) {
      console.error('Payment failed:', payError);
      toast.error('Payment failed, please try again.');
    }
  };
const  deliverHandler=async()=>{
  try {
    await deliverOrder(orderId);
    refetch();

  } catch (error) {
    console.log(error)
  }
}
  if (isLoading) return <Loader />;
  if (error) return <Messages variant="danger">No orders found</Messages>;

  return (
    <div className="container flex flex-col ml-[10rem] md:flex-row">
      <div className="md:w-2/3 pr-4">
        <div className="border gray-300 mt-5 pb-4 mb-5">
          {order?.orderItems?.length === 0 ? (
            <Messages>Order is Empty</Messages>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-[80%]">
                <thead className="border-b-2">
                  <tr>
                    <td className="p-2">Image</td>
                    <td className="p-2">Name</td>
                    <td className="p-2">Qty</td>
                    <td className="p-2">Price</td>
                    <td className="p-2">Total</td>
                  </tr>
                </thead>
                <tbody>
                  {order.orderItems.map((item, index) => (
                    <tr key={index}>
                      <td className="p-2">
                        <img className="w-16 h-16 object-cover" src={item.image} alt={item.name} />
                      </td>
                      <td className="p-2">{item.name}</td>
                      <td className="p-2">{item.qty}</td>
                      <td className="p-2">{item.price}</td>
                      <td className="p-2">{item.price * item.qty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      <div className="md:w-1/3">
        <div className="mt-5 border-gray-300 pb-4 mb-4">
          <h2 className="text-xl font-bold mb-2">Shipping</h2>
          <p className="mb-4 mt-4">
            <strong className="text-pink-500">Order</strong> {order._id}
          </p>
          <p className="mb-4 mt-4">
            <strong className="text-pink-500">Name</strong> {order.user.username}
          </p>
          <p className="mb-4 mt-4">
            <strong className="text-pink-500">Email</strong> {order.user.email}
          </p>
          <p className="mb-4 mt-4">
            <strong className="text-pink-500">Address</strong> {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}
          </p>
          <p className="mb-4 mt-4">
            <strong className="text-pink-500">Payment Method</strong> {order.paymentMethod}
          </p>
          {order.isPaid ? (
            <Messages variant={"success"} className="text-pink-500">Paid On {order.isPaidAt}</Messages>
          ) : (
            <Messages variant={"danger"} className="text-pink-500">Not Paid</Messages>
          )}
        </div>
        <h2 className="text-xl font-bold mb-2 mt-[3rem]">Order Summary</h2>
        <div className="flex justify-between mb-2">
          <span>Items</span>
          <span>{order.itemsPrice}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Shipping</span>
          <span>{order.shippingPrice}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Tax</span>
          <span>{order.taxPrice}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Total</span>
          <span>{order.totalPrice}</span>
        </div>

        {!order.isPaid && (
          <div>
            {loadingPay && <Loader />}
            {loadingStripe ? (
              <Loader />
            ) : (
              stripePromise ? (
                <Elements stripe={stripePromise}>
                  <form onSubmit={handlePayment}>
                    <CardElement
                      options={{
                        style: {
                          base: {
                            backgroundColor: 'white',
                            padding: '10px',
                            border: '1px solid #ccc',
                            borderRadius: '4px',
                            width: '100%',
                            boxSizing: 'border-box',
                            height: '40px',
                          },
                          invalid: {
                            color: '#e53e3e',
                          },
                          focus: {
                            borderColor: '#5a67d8',
                          },
                        },
                      }}
                    />
                    <button
                      type="submit"
                      className="bg-pink-500 text-white font-bold py-2 px-4 mt-4"
                      disabled={!stripe || !elements}
                    >
                      Pay
                    </button>
                  </form>
                </Elements>
              ) : (
                <p>Loading Stripe...</p>
              )
            )}
          </div>
        )}
        {loadingDeliver&&<Loader/>}
        {userInfo&&userInfo.isAdmin&&order.isPaid&&!order.isDelivered&&(
           <div>
           <button
             type="button"
             className="bg-pink-500 text-white w-full py-2"
             onClick={deliverHandler}
           >
             Mark As Delivered
           </button>
         </div>
        )}
      </div>
    </div>
  );
};

export default Order;
