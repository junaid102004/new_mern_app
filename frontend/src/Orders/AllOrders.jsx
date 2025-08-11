import React, { useEffect } from 'react';
import { useGetOrdersQuery, useGetTotalOrdersQuery } from '../redux/api/orderApiSlice';
import Loader from '../components/Loader';
import Messages from '../components/Messages';

const AllOrders = () => {
    const { data: orders, isLoading, error } = useGetOrdersQuery();
    const { data: totalOrders, isLoading: isTotalOrdersLoading, error: totalOrdersError } = useGetTotalOrdersQuery();

    useEffect(() => {
        console.log(orders);
        if (orders && orders.length === 0) {
            // Display a message when there are no orders
            console.log('No orders found');
        }
    }, [orders]);

    if (isLoading || isTotalOrdersLoading) {
        return <Loader>Loading, please wait...</Loader>;
    }

    if (error || totalOrdersError) {
        return <Messages>Error loading your orders, please try again later.</Messages>;
    }

    if (!orders || orders.length === 0) {
        return <Messages>No orders found.</Messages>;
    }

    return (
        <div className='flex justify-center w-full'>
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
                    {orders.map((order, orderIndex) => (
                        order.orderItems.map((item, itemIndex) => (
                            <tr key={`${orderIndex}-${itemIndex}`}>
                                <td className="p-2">
                                    <img className="w-16 h-16 object-cover" src={item.image} alt={item.name} />
                                </td>
                                <td className="p-2">{item.name}</td>
                                <td className="p-2">{item.qty}</td>
                                <td className="p-2">
                                    ${item.price ? item.price : '0.00'}
                                </td>
                                <td className="p-2">
                                    ${item.price ? (item.price * item.qty) : '0.00'}
                                </td>
                            </tr>
                        ))
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AllOrders;
