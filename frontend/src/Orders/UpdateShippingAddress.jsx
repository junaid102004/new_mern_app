import React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import {
    saveShippingAddress,
    savePaymentMethod,
} from "../redux/features/cart/cartSlice.js";
import ProgressSteps from '../components/ProgressSteps.jsx';

const UpdateShippingAddress = () => {

    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    const [updatepaymentMethod, setUpdatepaymentMethod] = useState("PayPal");
    const [updateAddress, setUpdateAddress] = useState(shippingAddress.address || "");
    const [updateCity, setUpdatecity] = useState(shippingAddress.city || "");
    const [updatePostalCode, setUpdatepostalCode] = useState(
        shippingAddress.postalCode || ""
    );
    const [updateCountry, setUpdateCountry] = useState(shippingAddress.country || "");

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const submitHandler = () => {
        dispatch(saveShippingAddress({ updateAddress, updateCountry, updatePostalCode, updateCity }))
        dispatch(savePaymentMethod(setUpdatepaymentMethod));
        navigate("/placeorder");
    }
    useEffect(() => {
        if (!shippingAddress.updateAddress) {
            navigate("/shipping")
        }
    }, [navigate, shippingAddress]);

    return (
        <div className="container mx-auto mt-10">
            <ProgressSteps step1 />
            <div className='mt-[10rem] flex justify-around items-center flex-wrap'>
                <form action="" className='w-[40rem]'>
                    <h1 className='text-2xl font-semibold mb-4'>
                        Shipping
                    </h1>
                    <div className='mb-4'>
                        <label className='block text-white mb-2'>
                            Address
                        </label>
                        <input
                            className='w-full border rounded-lg p-2'
                            type='text'
                            placeholder='Enter your address'
                            value={updateAddress}
                            required
                            onChange={(e) => updateAddress(e.target.value)}
                        />
                    </div>
                    <div className='mb-4'>
                        <label className='block text-white mb-2'>
                            City
                        </label>
                        <input
                            className='w-full border rounded-lg p-2'
                            type='text'
                            placeholder='Enter your city'
                            value={updateCity}
                            required
                            onChange={(e) => setUpdatecity(e.target.value)}
                        />
                    </div>
                    <div className='mb-4'>
                        <label className='block text-white mb-2'>
                            Postal Code
                        </label>
                        <input
                            className='w-full border rounded-lg p-2'
                            type='text'
                            placeholder='Enter your postal code'
                            value={updatePostalCode}
                            required
                            onChange={(e) => setUpdatepostalCode(e.target.value)}
                        />
                    </div>
                    <div className='mb-4'>
                        <label className='block text-white mb-2'>
                            Country
                        </label>
                        <input
                            className='w-full border rounded-lg p-2'
                            type='text'
                            placeholder='Enter your country'
                            value={updateCountry}
                            required
                            onChange={(e) => setUpdateCountry(e.target.value)}
                        />
                        <div className="mt-2">
                            <label className="inline-flex items-center">
                                <input
                                    type="radio"
                                    className="form-radio text-pink-500"
                                    name="paymentMethod"
                                    value="PayPal"
                                    checked={updatepaymentMethod === "PayPal"}
                                    onChange={(e) => updatepaymentMethod(e.target.value)}
                                />

                                <span className="ml-2">PayPal or Credit Card</span>
                            </label>
                        </div>
                    </div>
                    <button className='bg-pink-500 py-2' onClick={submitHandler}>
                        update address
                    </button>
                </form>
            </div>
        </div>
    );
}

export default UpdateShippingAddress;
