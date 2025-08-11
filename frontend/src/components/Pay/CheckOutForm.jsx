// // CheckoutForm.jsx
// import React from 'react';
// import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch } from 'react-redux';
//   import { clearCartItems } from '../../redux/features/cart/cartSlice';
// import { usePayOrderMutation } from '../../redux/api/orderApiSlice';
// import Messages from '../Messages';
// const CheckoutForm = ({ amount }) => {
//     const stripe = useStripe();
//     const elements = useElements();
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const [createOrder, { isLoading, error }] = usePayOrderMutation();

//     const handleSubmit = async (event) => {
//         event.preventDefault();

//         if (!stripe || !elements) {
//             return;
//         }

//         const { error, paymentMethod } = await stripe.createPaymentMethod({
//             type: 'card',
//             card: elements.getElement(CardElement),
//         });

//         if (error) {
//             console.error('Payment Error:', error);
//             return;
//         }

//         try {
//             const { id } = paymentMethod;
//             // Create Order and handle payment
//             const res = await createOrder({
//                 // Order details
//             }).unwrap();

//             const { order } = res;
//             const response = await fetch(`/api/orders/${order._id}/pay`, {
//                 method: 'PUT',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     id: id,
//                     status: 'success',
//                 }),
//             });

//             if (!response.ok) {
//                 throw new Error('Failed to update order');
//             }

//             dispatch(clearCartItems());
//             navigate(`/order/${order._id}`);
//         } catch (error) {
//             console.error('Error:', error);
//         }
//     };

//     return (
//         <form onSubmit={handleSubmit}>
//             <CardElement />
//             <button type="submit" disabled={!stripe}>
//                 Pay ${amount}
//             </button>
//             {error && <Messages variant="danger">{error.message}</Messages>}
//         </form>
//     );
// };

// export default CheckoutForm;
