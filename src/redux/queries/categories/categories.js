import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const categoryApi = createApi({
  reducerPath: "categoryApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000/api/categories" }),
  endpoints: (builder) => ({
    getCategories: builder.query({
     query: () => "/all",
    }),
     getCategoryBySlug: builder.query({
      query: (slug) => `/${slug}`,
    }),
  }),
});

export const { useGetCategoriesQuery,  useGetCategoryBySlugQuery  } = categoryApi;
