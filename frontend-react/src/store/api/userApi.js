import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

/*
    path('users/', views.getUsers, name='users_list'),
    path('users/<str:id>/', views.getUserById, name='user_details'),
    path('users/update/<str:id>/', views.updateUserById, name='update_user'),
    path('users/change-password/<str:id>', views.changePasswordById, name='change_password_user'),
    path('users/delete/<str:id>', views.deleteUserById, name='delete_user'),
    **/



const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:8000/api/',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery,
  tagTypes: ['User'],
  endpoints: (builder) => ({
    // GET user profile
    getProfile: builder.query({
      query: () => 'users/profile/',
      providesTags: ['User'],
    }),

    // UPDATE user profile
    updateProfile: builder.mutation({
      query: (userData) => ({
        url: 'users/profile/update/',
        method: 'PATCH',
        body: userData,
      }),
      invalidatesTags: ['User'],
    }),

    // CHANGE password
    changePasswordProfile: builder.mutation({
      query: (passwordData) => ({
        url: 'users/profile/change-password/',
        method: 'PUT',
        body: passwordData,
      }),
    }),

    // DELETE userProfile account
    deleteProfile: builder.mutation({
      query: () => ({
        url: 'users/profile/delete/',
        method: 'DELETE',
      }),
    }),

    getUsers: builder.query({
      query: () => 'users/',
      providesTags: ['User'],
    }),

    getUserById: builder.query({
      query: (id) => `users/${id}/`,
      providesTags: ['UserID'],
    }),

    // DELETE userById
    deleteUserById: builder.mutation({
      query: (id) => ({
        url: `users/delete/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),

    // UPDATE userByid
    updateUserById: builder.mutation({
      query: (formData) => ({
        url: `users/update/${formData.id}/`,
        method: 'PATCH',
        body: formData,
        }),
      invalidatesTags: ['UserID'],

    }),

    changePasswordById: builder.mutation({
      query: (passwordData) => ({
        url: `users/password/${passwordData.id}/`,
        method: 'PUT',
        body: passwordData,
     }),
      invalidatesTags: ['User'],
    }),

  }),
});

export const {
  useGetProfileQuery,
  useGetUsersQuery,
  useUpdateProfileMutation,
  useChangePasswordProfileMutation,
  useDeleteProfileMutation,
  useGetUserByIdQuery,
  useDeleteUserByIdMutation,
  useUpdateUserByIdMutation,
  useChangePasswordByIdMutation,

} = userApi;