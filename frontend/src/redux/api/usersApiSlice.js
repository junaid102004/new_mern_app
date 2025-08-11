import { apiSlice } from './apiSlice';
import { USERS_URL } from "../features/constants"
export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/auth`, // Ensure the correct endpoint
        method: 'POST',
        body: data,
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: `${USERS_URL}/logout`,
        method: "POST"
      }),
    }),
    register: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/register`,
        method: "POST",
        body: data,
      }),
    }),
    updateProfile: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/profile`,
        method: "PUT",
        body: data,
      }),
    }),
    getUsers: builder.query({
      query: () => ({
        url: `${USERS_URL}`,
      }),
      providesTags: ['USER'],
      keepUnusedDataFor: 5,

    }),

    deleteUser: builder.mutation({
      query: user_id => ({
        url: `${USERS_URL}/${user_id}`,
        method: "DELETE",
      }),
    }),
    getUserDetails: builder.query({
      query: user_id => ({
        url: `${USERS_URL}/${user_id}`,
      }),
      keepUnusedDataFor: 5,

    }),
    updateUser: builder.mutation({
      query: ({ userId, username, email }) => ({
        url: `${USERS_URL}/${userId}`,
        method: 'PUT',
        body: { username, email },
      }),
      invalidatesTags: ['USER'],
    }),
    
  }),
});
export const { useLoginMutation, useLogoutMutation, useRegisterMutation, useUpdateProfileMutation, useGetUsersQuery, useGetUserDetailsQuery, useDeleteUserMutation, useUpdateUserMutation } = userApiSlice;
