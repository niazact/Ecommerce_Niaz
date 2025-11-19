import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
const API_BASE = 'http://localhost:8000/api';

export const productsApi = createApi({
   reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:8000/api/',
  }),
  tagTypes: ['Products'],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (filters) => {
        const params = new URLSearchParams();
        
        // Add all filter parameters
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== '' && value !== null && value !== undefined) {
            params.append(key, value);
          }
        });
        
        return `products?${params.toString()}`;
      },
      providesTags: ['Products'],
    }),
    // Individual product operations (for future use)
    getProduct: builder.query({
      query: (id) => `/products/${id}/`,
      providesTags: (result, error, id) => [{ type: 'Product', id }],
    }),

  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
} = productsApi;


/*
// store/api/productsApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:8000/api/',
  }),
  tagTypes: ['Products'],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (filters) => {
        const params = new URLSearchParams();
        
        // Add all filter parameters
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== '' && value !== null && value !== undefined) {
            params.append(key, value);
          }
        });
        
        return `products?${params.toString()}`;
      },
      providesTags: ['Products'],
    }),
    getCategories: builder.query({
      query: () => 'categories',
    }),
  }),
});

export const { useGetProductsQuery, useGetCategoriesQuery } = productsApi;

*/
