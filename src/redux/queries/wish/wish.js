import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const wishApi = createApi({
  reducerPath: "wishApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/wish",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["wish"],
  endpoints: (builder) => ({


    getWish: builder.query({
      query: () => "/get",
      providesTags: ["wish"],
    }),

    addWish: builder.mutation({
      query: (product) => ({
        url: "/add",
        method: "POST",
        body: product, 
      }),
      invalidatesTags: ["wish"],
    }),

    
    removeWish: builder.mutation({
      query: (productId) => ({
        url: `/remove/${productId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["wish"],
    }),

   
    clearWish: builder.mutation({
      query: () => ({
        url: "/clear",
        method: "DELETE",
      }),
      invalidatesTags: ["wish"],
    }),
  }),
});

export const {
  useGetWishQuery,
  useAddWishMutation,
  useRemoveWishMutation,
  useClearWishMutation,
} = wishApi;
