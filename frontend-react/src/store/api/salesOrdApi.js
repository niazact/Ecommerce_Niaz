import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = "http://localhost:8000/api/";

export const salesOrdApi = createApi({
  reducerPath: "salesOrdApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Customer", "Salesman", "SProduct", "SalesOrder"],
  endpoints: (builder) => ({
    // Customers
    getCustomers: builder.query({
      query: (search = "") => `/customers/${search ? `?search=${search}` : ""}`,
      providesTags: ["Customer"],
    }),
    createCustomer: builder.mutation({
      query: (customer) => ({
        url: "/customers/",
        method: "POST",
        body: customer,
      }),
      invalidatesTags: ["Customer"],
    }),
    updateCustomer: builder.mutation({
      query: ({ id, ...customer }) => ({
        url: `/customers/${id}/`,
        method: "PUT",
        body: customer,
      }),
      invalidatesTags: ["Customer"],
    }),
    deleteCustomer: builder.mutation({
      query: (id) => ({
        url: `/customers/${id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Customer"],
    }),

    // Salesmen
    getSalesmen: builder.query({
      query: () => "/salesmen/",
      providesTags: ["Salesman"],
    }),

    // Products
    getProducts: builder.query({
      query: (search = "") => `/sproducts/${search ? `?search=${search}` : ""}`,
      providesTags: ["SProduct"],
    }),
    searchProducts: builder.query({
      query: (query) => `/sproducts/search/?q=${query}`,
      providesTags: ["SProduct"],
    }),
    getProduct: builder.query({
      query: (id) => `/sproducts/${id}/`,
      providesTags: ["SProduct"],
    }),

    // Sales Orders
    getSalesOrders: builder.query({
      query: (filters = {}) => {
        const params = new URLSearchParams();
        Object.keys(filters).forEach((key) => {
          if (filters[key]) params.append(key, filters[key]);
        });
        return `/sales-orders/${
          params.toString() ? `?${params.toString()}` : ""
        }`;
      },
      providesTags: ["SalesOrder"],
    }),
    getSalesOrder: builder.query({
      query: (id) => `/sales-orders/${id}/`,
      providesTags: ["SalesOrder"],
    }),
    getSalesOrder2: builder.query({
      query: (id) => `/sales-orders/${id}/`,
      providesTags: (result, error, id) => [{ type: "SalesOrder", id }],
    }),
    createSalesOrder: builder.mutation({
      query: (order) => ({
        url: "/sales-orders/",
        method: "POST",
        body: order,
      }),
      invalidatesTags: ["SalesOrder"],
    }),
    updateSalesOrder: builder.mutation({
      query: ({ id, ...order }) => ({
        url: `/sales-orders/${id}/`,
        method: "PUT",
        body: order,
      }),
      invalidatesTags: ["SalesOrder"],
    }),
    deleteSalesOrder: builder.mutation({
      query: (id) => ({
        url: `/sales-orders/${id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["SalesOrder"],
    }),
  }),
});

export const {
  // Customers
  useGetCustomersQuery,
  useCreateCustomerMutation,
  useUpdateCustomerMutation,
  useDeleteCustomerMutation,

  // Salesmen
  useGetSalesmenQuery,

  // Products
  useGetProductsQuery,
  useSearchProductsQuery,
  useGetProductQuery,

  // Sales Orders
  useGetSalesOrdersQuery,
  useGetSalesOrderQuery,
  useCreateSalesOrderMutation,
  useUpdateSalesOrderMutation,
  useDeleteSalesOrderMutation,
} = salesOrdApi;
