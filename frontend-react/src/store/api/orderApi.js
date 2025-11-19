import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:8000/api/',
  prepareHeaders: async(headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    // Fetch CSRF token for POST/PATCH requests
    if (['POST', 'PATCH'].includes(headers.get('method'))) {
      try {
        const response = await fetch('http://localhost:8000/api/get-csrf-token/', {
          credentials: 'include',
        });
        const data = await response.json();
        if (data.csrfToken) {
          headers.set('X-CSRFToken', data.csrfToken);
        }
      } catch (err) {
        console.error('Failed to fetch CSRF token:', err);
      }
    }
    return headers;
  },
});

export const orderApi = createApi({
  reducerPath: 'orderApi',
  baseQuery,
  tagTypes: ['Orders'],
  endpoints: (builder) => ({
    addOrder: builder.mutation({
      query: (orderData) => ({
        url: 'orders/add/',
        method: 'POST',
        body: orderData,
      }),
      invalidatesTags: ['Orders'],
    }),
    payOrder: builder.mutation({
      query: (id, paymentResult) => ({
        url: `orders/payment/${id}/`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Orders'],
    }),
     deliveryOrder: builder.mutation({
      query: (id) => ({
        url: `orders/delivery/${id}/`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Orders'],
    }),
    getOrders: builder.query({
      query: () => 'orders/',
      providesTags: ['Orders'],
    }),
    getMyOrders: builder.query({
      query: (id) => `orders/myOrders/${id}`,
      providesTags: ['Orders'],
    }),
    getOrderById: builder.query({
      query: (id) => `orders/${id}/`,
      providesTags: ['Orders'],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useAddOrderMutation,
  usePayOrderMutation,
  useDeliveryOrderMutation,
  useGetMyOrdersQuery,
} = orderApi;