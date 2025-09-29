import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const orderApi = createApi({
    reducerPath: "orderApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api/order",
        prepareHeaders: (headers, { getState }) => {
            const token = getState().auth?.token;
            if (token) headers.set("authorization", `Bearer ${token}`);
            return headers;
        },
    }),
    endpoints: (builder) => ({
        createOrder: builder.mutation({
            query: (orderData) => ({
                url: "/create",   
                method: "POST",
                body: orderData,
            }),
        }),
        getOrders: builder.query({
            query: () => "/orders", // GET /api/order/orders
        }),
    }),
});

export const { useCreateOrderMutation, useGetOrdersQuery } = orderApi;
