import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000/api/products" }),
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => "/all", 
    }),
 getProductBySlug: builder.query({
  query: (slug) => `/${slug}`,
}),
  getProductsByCategory: builder.query({
      query: (slug) => `/category/${slug}`,
    }),


  }),
});

export const { useGetProductsQuery } = productApi;
export const { useGetProductBySlugQuery,useGetProductsByCategoryQuery } = productApi;