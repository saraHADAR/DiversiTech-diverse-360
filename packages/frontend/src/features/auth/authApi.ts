// src/features/auth/authApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { SignUpFormValues, User } from './authTypes';

export const authApi = createApi({
  reducerPath: 'authApi',
baseQuery: fetchBaseQuery({ baseUrl: 'https://my-backend-service.onrender.com/features/auth' }),
  endpoints: (builder) => ({
    register: builder.mutation<User, SignUpFormValues>({
      query: (data) => ({
        url: '/register',
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

export const { useRegisterMutation } = authApi;
