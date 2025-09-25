import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const cartApi = createApi({
  reducerPath: "cartApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/cart",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["cart"],
  endpoints: (builder) => ({
    getCart: builder.query({
      query: () => "/manage",
      providesTags: ["cart"],
    }),
    getCartById: builder.query({
      query: () => "/get",
      providesTags: ["cart"],
    }),
     manageCart: builder.mutation({
      query: (items) => ({
        url: "/manage",
        method: "POST",
        body: items, 
      }),
      invalidatesTags: ["cart"],
    }),
    updateCartQuantity: builder.mutation({
      query: ({ productId, action }) => ({
        url: `/update/${productId}`,
        method: "PUT",
        body: { action },
      }),
      invalidatesTags: ["cart"],
    }),
    removeCartItem: builder.mutation({
      query: (productId) => ({
        url: `/remove/${productId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["cart"],
    }),
  }),

});


export const {
  useGetCartQuery,
  useGetCartByIdQuery,
  useManageCartMutation,
  useUpdateCartQuantityMutation,
  useRemoveCartItemMutation,
} = cartApi;