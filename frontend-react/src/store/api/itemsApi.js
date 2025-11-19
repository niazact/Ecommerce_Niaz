import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const itemsApi = createApi({
  reducerPath: 'itemsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:8000/api/',
    credentials: 'include',
    prepareHeaders: async (headers, { getState, endpoint, type }) => {
      console.log('Endpoint:', endpoint, 'Type:', type);
      const state = getState();
      const token = state.auth?.token;
      console.log('Redux state:', state);
      console.log('Auth token:', token);
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      } else {
        console.warn('No auth token found in Redux state');
      }
      // Force CSRF token for updateProduct endpoint or mutations
      const isMutation = type === 'mutation' || endpoint === 'pdateItemById';
      console.log('Is mutation:', isMutation, 'Endpoint:', endpoint);
      if (isMutation) {
        try {
          const response = await fetch('http://localhost:8000/api/get-csrf-token/', {
            method: 'GET',
            credentials: 'include',
            headers: {
              'Accept': 'application/json',
            },
          });
          if (!response.ok) {
            throw new Error(`CSRF fetch failed: ${response.status} ${response.statusText}`);
          }
          const data = await response.json();
          console.log('CSRF token response:', data);
          if (data.csrfToken) {
            headers.set('X-CSRFToken', data.csrfToken);
            document.cookie = `csrftoken=${data.csrfToken}; path=/; SameSite=Lax`;
          } else {
            console.error('No CSRF token in response:', data);
          }
        } catch (err) {
          console.error('Failed to fetch CSRF token:', err);
        }
      }
      const headersObj = Object.fromEntries(headers);
      console.log('Headers sent:', headersObj);
      return headers;
    },
  }),
  tagTypes: ['Items'],
  endpoints: (builder) => ({
    getItems: builder.query({
      query: () => 'products/',
      providesTags: ['Items'],
    }),
    getItemById: builder.query({
      query: (id) => `products/${id}/`,
      providesTags: ['Items'],
    }),

    createProduct: builder.mutation({
      query: (formData) => ({
        url: 'products/add/',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Items'],

    }),

    // DELETE ById
    deleteProductById: builder.mutation({
      query: (id) => ({
        url: `products/remove/${id}/`,
        method: 'DELETE',
        body: id,
      }),
      invalidatesTags: ['Items'],
    }),

    // UPDATE Byid
    updateItemById: builder.mutation({

      query: ({ formData, id }) => ({
        url: `products/update/${id}/`,
        method: 'PATCH',
        body: formData,
      }),
      invalidatesTags: ['Items'],

    }),

  }),
});

export const {
  useGetItemsQuery,
  useGetItemByIdQuery,
  useDeleteProductByIdMutation,
  useUpdateItemByIdMutation,
  useCreateProductMutation,
} = itemsApi;



/*

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

//#baseUrl: import.meta.env.VITE_APP_API_BASE_URL,

const baseQuery = fetchBaseQuery({


  baseUrl: 'http://localhost:8000/api/',
  credentials: 'include',
  prepareHeaders: async (headers, { getState }) => {
    const token = getState().auth.token;
    console.log('from itemsapi 1 TOKEN ',token)
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
        console.log('from itemsapi 2 HEADERS ',headers.Authorization)
    }
    const method = headers.get('method') || getState().api?.queries?.method || '';
    console.log('from itemsapi 3 method ',method)
    if (['POST', 'PATCH'].includes(method.toUpperCase())) {
      try {
        const response = await fetch('http://localhost:8000/api/get-csrf-token/', {
          method: 'GET',
          credentials: 'include',
        });
        const data = await response.json();
        console.log('from itemsapi 4 data ',data)
        if (data.csrfToken) {
          headers.set('X-CSRFToken', data.csrfToken);
          document.cookie = `csrftoken=${data.csrfToken}; path=/; SameSite=Lax`;
          console.log('from itemsapi 5 headers ',headers)
          console.log('from itemsapi 6 document.cookie ',document.cookie)
          
        } else {
          console.error('No CSRF token in response:', data);
        }
      } catch (err) {
        console.error('Failed to fetch CSRF token:', err);
      }
    }
    console.log('from itemsapi final lastline 9 ',headers)
    return headers ;
  },
});

const baseQuery1 = fetchBaseQuery({
  baseUrl: 'http://localhost:8000/api/',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    console.log('heaader :', headers)
    return headers;
  },
});


export const itemsApi = createApi({
  reducerPath: 'itemsApi',
  baseQuery,
  tagTypes: ['Items'],
  endpoints: (builder) => ({
    getItems: builder.query({
      query: () => 'products/',
      providesTags: ['Items'],
    }),
    getItemById: builder.query({
      query: (id) => `products/${id}/`,
      providesTags: ['Items'],
    }),

    createProduct: builder.mutation({
      query: (formData) => ({
        url: 'products/add/',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Items'],

    }),

    // DELETE ById
    deleteProductById: builder.mutation({
      query: (id) => ({
        url: `products/remove/${id}/`,
        method: 'DELETE',
        body: id,
      }),
      invalidatesTags: ['Items'],
    }),

    // UPDATE Byid
    updateItemById: builder.mutation({
      query: ({ formData, id }) => ({
        url: `products/update/${id}/`,
        method: 'PATCH',
        body: formData,
      }),
      invalidatesTags: ['Items'],

    }),

  }),
});

export const {
  useGetItemsQuery,
  useGetItemByIdQuery,
  useDeleteProductByIdMutation,
  useUpdateItemByIdMutation,
  useCreateProductMutation,
} = itemsApi;

*/
