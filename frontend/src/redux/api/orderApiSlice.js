import { STRIPE_URL, ORDERS_URL } from "../features/constants"; // Adjust if STRIPE_URL is in a different file
import { apiSlice } from './apiSlice';

export const ordersApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        createOrder: builder.mutation({
            query: (order) => ({
                url: `${ORDERS_URL}`,
                method: 'POST',
                body: order,
            }),
        }),
        getOrderDetails: builder.query({
            query: (id) => ({
                url: `${ORDERS_URL}/${id}`,
            }),
        }),
        
        payOrder: builder.mutation({
            query: ({ orderId, details }) => ({
                url: `${ORDERS_URL}/${orderId}/pay`,
                method: "PUT",
                body: details,
            }),
        }),
        getStripePublicKey: builder.query({
            query: () => ({
                url: `${STRIPE_URL}`,
            }),
        }),
        getOrders: builder.query({
            query: () => ({
                url: `${ORDERS_URL}`,
            }),
        }),
        deliverOrders: builder.mutation({
            query: (orderId) => ({
                url: `${ORDERS_URL}/${orderId}`,
                method: "PUT",
            }),
        }),

    getMyOrders: builder.query({
        query: () => ({
          url: `${ORDERS_URL}/mine`,
        }),
        keepUnusedDataFor: 5,
      }),
  
        getTotalOrders: builder.query({
            query: () => ({
                url: `${ORDERS_URL}/total-orders`,
            }),
        }),
        getTotalSales: builder.query({
            query: () => `${ORDERS_URL}/total-sales`,
        }),
        getTotalSalesByDate: builder.query({
            query: () => `${ORDERS_URL}/total-sales-by-date`,
        }),
    }),
});

export const {
    useCreateOrderMutation,
    useDeliverOrdersMutation,
    useGetOrderDetailsQuery,
    useGetOrdersQuery,
    usePayOrderMutation,
    useGetTotalOrdersQuery,
    useGetMyOrdersQuery,
    useGetTotalSalesByDateQuery,
    useGetTotalSalesQuery,
    useGetStripePublicKeyQuery, // Include this
} = ordersApi;
